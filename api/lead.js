// Vercel Serverless Function: POST /api/lead
//
// Receives a lead from the website forms and
//   1. e-mails a structured notification to info@talio.dk (Resend),
//   2. e-mails a short confirmation to the person who filled in the form,
//   3. sends a server-side "Lead" event to Meta's Conversions API with the
//      same event_id as the browser pixel (de-duplication) – only when the
//      visitor accepted marketing cookies.
//
// Environment variables (Vercel → Project → Settings → Environment Variables)
//   RESEND_API_KEY           required  API key from resend.com (server only)
//   LEAD_FROM_EMAIL          required  Verified sender, e.g. "Talio Website <leads@talio.dk>"
//   LEAD_TO_EMAIL            optional  Recipient of notifications, default info@talio.dk
//   LEAD_CONFIRM_FROM        optional  Sender of the confirmation, default "Talio <info@talio.dk>"
//   LEAD_CONFIRM_DISABLED    optional  "true" turns the confirmation mail off
//   META_PIXEL_ID            optional  Same ID as VITE_META_PIXEL_ID
//   META_CAPI_ACCESS_TOKEN   optional  Conversions API token from Events Manager
//   META_CAPI_TEST_EVENT_CODE optional Only while testing in Events Manager → Test events
//   META_GRAPH_VERSION       optional  Default v26.0
//
// When RESEND_API_KEY / LEAD_FROM_EMAIL are missing the endpoint answers 503
// and the browser falls back to opening the visitor's mail client (mailto),
// so no lead is silently lost and no fake success is shown.

import { createHash } from 'node:crypto'

const SITE_URL = 'https://www.talio.dk'
const MAX = { name: 120, phone: 40, email: 160, company: 160, text: 2000, item: 80 }

function str(v, max) {
  return typeof v === 'string' ? v.trim().slice(0, max) : ''
}

function list(v) {
  return Array.isArray(v) ? v.map((x) => str(x, MAX.item)).filter(Boolean).slice(0, 12) : []
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
}

function sha256(v) {
  return createHash('sha256').update(v).digest('hex')
}

function nowCopenhagen() {
  return new Intl.DateTimeFormat('da-DK', {
    timeZone: 'Europe/Copenhagen',
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(new Date())
}

/** Danish numbers without country code get 45 – Meta expects digits incl. country code. */
function normalizePhone(phone) {
  let d = phone.replace(/[^\d]/g, '')
  if (d.startsWith('00')) d = d.slice(2)
  if (d.length === 8) d = `45${d}`
  return d
}

/** Names with links or e-mail addresses are not echoed in the confirmation (anti-abuse). */
function safeFirstName(name) {
  if (/https?:|www\.|@|\.[a-z]{2,}\b/i.test(name)) return ''
  return name.split(/\s+/)[0].slice(0, 40)
}

async function sendEmail(apiKey, payload) {
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8000),
  })
  if (!r.ok) throw new Error(`Resend ${r.status}: ${await r.text().catch(() => '')}`)
}

function notificationHtml(title, rows) {
  // Used for follow-ups: simple two-column table.
  return `<!doctype html><html><body style="margin:0;background:#f6f7f9;font-family:Arial,Helvetica,sans-serif;color:#0b1f3a">
<div style="max-width:640px;margin:0 auto;padding:24px">
<h2 style="margin:0 0 16px;font-size:20px">${escapeHtml(title)}</h2>
<table cellpadding="8" style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #e0e3e5;font-size:14px">
${rows
  .map(
    ([k, v], i) =>
      `<tr style="background:${i % 2 ? '#fafbfc' : '#fff'}"><td style="width:38%;color:#43474f;vertical-align:top;border-bottom:1px solid #eceef0"><strong>${escapeHtml(k)}</strong></td><td style="border-bottom:1px solid #eceef0">${escapeHtml(v).replace(/\n/g, '<br>')}</td></tr>`,
  )
  .join('\n')}
</table>
</div></body></html>`
}

/** Lead card for info@talio.dk: who, how to reach them, what they need – tracking last. */
function leadHtml(lead, time, deadline, trackingRows) {
  const tel = `tel:+${normalizePhone(lead.phone)}`
  const chip = (t) =>
    `<span style="display:inline-block;margin:0 6px 6px 0;padding:6px 12px;border-radius:999px;background:#e8eef7;color:#0b1f3a;font-size:14px;font-weight:bold">${escapeHtml(t)}</span>`
  const fact = (k, v) =>
    v
      ? `<tr><td style="padding:6px 0;color:#6b7280;font-size:14px;width:42%">${escapeHtml(k)}</td><td style="padding:6px 0;font-size:14px;font-weight:bold">${escapeHtml(v)}</td></tr>`
      : ''
  return `<!doctype html><html><body style="margin:0;background:#eef1f5;font-family:Arial,Helvetica,sans-serif;color:#0b1f3a">
<div style="max-width:600px;margin:0 auto;padding:24px 14px">
<div style="background:#0b1f3a;color:#fff;border-radius:12px 12px 0 0;padding:20px 24px">
<div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#9fb3d1">Nyt lead fra talio.dk</div>
<div style="font-size:24px;font-weight:bold;margin-top:6px">${escapeHtml(lead.name)}${lead.company ? ` <span style="font-weight:normal;color:#c9d6ea">· ${escapeHtml(lead.company)}</span>` : ''}</div>
<div style="font-size:14px;color:#c9d6ea;margin-top:6px">Modtaget ${escapeHtml(time)} · Ring senest <strong style="color:#fff">${escapeHtml(deadline)}</strong></div>
</div>
<div style="background:#fff;border:1px solid #dde3ea;border-top:0;border-radius:0 0 12px 12px;padding:22px 24px">
<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%"><tr>
<td style="padding-right:6px"><a href="${tel}" style="display:block;text-align:center;background:#16a34a;color:#fff;text-decoration:none;font-weight:bold;font-size:16px;padding:14px;border-radius:8px">📞 Ring ${escapeHtml(lead.phone)}</a></td>
<td style="padding-left:6px"><a href="mailto:${escapeHtml(lead.email)}" style="display:block;text-align:center;background:#0b1f3a;color:#fff;text-decoration:none;font-weight:bold;font-size:16px;padding:14px;border-radius:8px">✉️ Skriv til kunden</a></td>
</tr></table>

<h3 style="font-size:13px;letter-spacing:1px;text-transform:uppercase;color:#6b7280;margin:24px 0 8px">Har brug for hjælp til</h3>
<div>${lead.services.length ? lead.services.map(chip).join('') : chip('Gratis samtale')}</div>

<h3 style="font-size:13px;letter-spacing:1px;text-transform:uppercase;color:#6b7280;margin:18px 0 4px">Om virksomheden</h3>
<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%">
${fact('Virksomhed / CVR', lead.company)}${fact('Virksomhedstype', lead.companyType)}${fact('Antal ansatte', lead.companySize)}${fact('Økonomien i dag', lead.currentSetup)}${fact('Foretrukken samtale', lead.meetingType)}
${fact('Telefon', lead.phone)}${fact('E-mail', lead.email)}
</table>
${
  lead.message
    ? `<h3 style="font-size:13px;letter-spacing:1px;text-transform:uppercase;color:#6b7280;margin:18px 0 6px">Besked fra kunden</h3><div style="background:#f6f7f9;border-left:4px solid #0b1f3a;padding:12px 14px;font-size:15px;line-height:1.5">${escapeHtml(lead.message).replace(/\n/g, '<br>')}</div>`
    : ''
}
<h3 style="font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#9ca3af;margin:26px 0 4px">Kilde &amp; tracking</h3>
<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;font-size:12px;color:#6b7280">
${trackingRows.map(([k, v]) => `<tr><td style="padding:2px 0;width:42%">${escapeHtml(k)}</td><td style="padding:2px 0">${escapeHtml(v)}</td></tr>`).join('')}
</table>
<p style="font-size:12px;color:#9ca3af;margin:18px 0 0">Tip: tryk "Svar" for at skrive direkte til kunden.</p>
</div></div></body></html>`
}

function confirmationHtml(firstName) {
  const hello = firstName ? `Hej ${escapeHtml(firstName)},` : 'Hej,'
  return `<!doctype html><html><body style="margin:0;background:#f6f7f9;font-family:Arial,Helvetica,sans-serif;color:#0b1f3a">
<div style="max-width:560px;margin:0 auto;padding:28px 20px">
<div style="background:#0b1f3a;color:#fff;border-radius:10px 10px 0 0;padding:22px 26px;font-size:20px;font-weight:bold">Talio</div>
<div style="background:#fff;border:1px solid #e0e3e5;border-top:0;border-radius:0 0 10px 10px;padding:26px;font-size:15px;line-height:1.6">
<p style="margin-top:0">${hello}</p>
<p>Tak for din henvendelse. Vi har modtaget den, og en af vores revisorer kontakter dig <strong>inden for 24 timer</strong> for at aftale den gratis, uforpligtende samtale.</p>
<p>Har du travlt, er du velkommen til at ringe direkte på <a href="tel:+4531711216" style="color:#0b1f3a;font-weight:bold">+45 31 71 12 16</a>.</p>
<p style="margin-bottom:0">Venlig hilsen<br>Ali Ul-Hassan &amp; Michelle Lauridsen<br>Talio ApS</p>
</div>
<p style="font-size:12px;color:#6b7280;margin-top:16px;text-align:center">Talio ApS · CVR 46372867 · Fjeldhammervej 15, 2610 Rødovre · info@talio.dk<br>Du modtager denne mail, fordi du har udfyldt en formular på talio.dk.</p>
</div></body></html>`
}

async function sendMetaLead(lead, req) {
  const pixelId = process.env.META_PIXEL_ID
  const token = process.env.META_CAPI_ACCESS_TOKEN
  if (!pixelId || !token || !lead.consent || !lead.eventId) return 'skipped'

  const [fn, ...rest] = lead.name.toLowerCase().split(/\s+/)
  const ln = rest.length ? rest[rest.length - 1] : ''
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()
  const user_data = {
    em: [sha256(lead.email.toLowerCase())],
    ph: [sha256(normalizePhone(lead.phone))],
    fn: fn ? [sha256(fn)] : undefined,
    ln: ln ? [sha256(ln)] : undefined,
    country: [sha256('dk')],
    client_ip_address: ip || undefined,
    client_user_agent: str(req.headers['user-agent'], 400) || undefined,
    fbp: lead.fbp || undefined,
    fbc: lead.fbc || undefined,
  }
  const body = {
    data: [
      {
        event_name: 'Lead',
        event_time: Math.floor(Date.now() / 1000),
        event_id: lead.eventId,
        action_source: 'website',
        event_source_url: `${SITE_URL}${lead.page.split('?')[0] || '/'}`,
        user_data,
        custom_data: { content_name: lead.source, content_category: lead.services.join('|') || undefined },
      },
    ],
    ...(process.env.META_CAPI_TEST_EVENT_CODE ? { test_event_code: process.env.META_CAPI_TEST_EVENT_CODE } : {}),
  }
  const version = process.env.META_GRAPH_VERSION || 'v26.0'
  const r = await fetch(`https://graph.facebook.com/${version}/${encodeURIComponent(pixelId)}/events?access_token=${encodeURIComponent(token)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(4000),
  })
  if (!r.ok) throw new Error(`Meta CAPI ${r.status}: ${await r.text().catch(() => '')}`)
  return 'sent'
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'method_not_allowed' })
  }

  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      return res.status(400).json({ ok: false, error: 'invalid_json' })
    }
  }
  body = body || {}

  // Honeypot: real users never fill this hidden field.
  // Mobile autofill can occasionally fill it too, so a hit with otherwise
  // valid contact details is still delivered, flagged as possible spam.
  const honeypotHit = Boolean(str(body.website, 200))
  if (honeypotHit) console.warn('lead honeypot filled', { source: str(body.source, 60) })

  const lead = {
    followUp: body.followUp === true,
    leadId: str(body.leadId, 120),
    source: str(body.source, 60) || 'website',
    services: list(body.services),
    companyType: str(body.companyType, MAX.item),
    companySize: str(body.companySize, MAX.item),
    currentSetup: str(body.currentSetup, MAX.item),
    name: str(body.name, MAX.name),
    company: str(body.company, MAX.company),
    phone: str(body.phone, MAX.phone),
    email: str(body.email, MAX.email),
    meetingType: str(body.meetingType, MAX.item),
    message: str(body.message, MAX.text),
    page: str(body.page, 200),
    eventId: str(body.eventId, 120),
    consent: body.consent === true,
    fbp: str(body.fbp, 200),
    fbc: str(body.fbc, 400),
    attribution:
      body.attribution && typeof body.attribution === 'object'
        ? Object.fromEntries(
            Object.entries(body.attribution)
              .slice(0, 10)
              .map(([k, v]) => [str(k, 40), str(v, 200)]),
          )
        : {},
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)
  const phoneOk = lead.phone.replace(/[^\d]/g, '').length >= 8
  if (!lead.name || !emailOk || !phoneOk) {
    return res.status(422).json({ ok: false, error: 'validation_failed' })
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.LEAD_FROM_EMAIL
  const to = process.env.LEAD_TO_EMAIL || 'revisor@talio.dk'
  if (!apiKey || !from) {
    return res.status(503).json({ ok: false, error: 'not_configured' })
  }

  const time = nowCopenhagen()

  // --- Follow-up from /tak (meeting type + message for an existing lead) ---
  if (lead.followUp) {
    const rows = [
      ['Navn', lead.name],
      ['Telefon', lead.phone],
      ['E-mail', lead.email],
      ['Ydelse', lead.services.join(', ') || '–'],
      ['Foretrukken mødeform', lead.meetingType || '–'],
      ['Besked', lead.message || '–'],
      ['Lead-ID', lead.leadId || '–'],
      ['Tidspunkt', time],
    ]
    try {
      await sendEmail(apiKey, {
        from,
        to: [to],
        reply_to: lead.email,
        subject: `➕ Ekstra info fra lead: ${lead.name}`,
        text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
        html: notificationHtml('Supplerende oplysninger til henvendelse', rows),
      })
      return res.status(200).json({ ok: true })
    } catch (err) {
      console.error('Follow-up delivery failed', err)
      return res.status(502).json({ ok: false, error: 'delivery_failed' })
    }
  }

  // --- New lead ------------------------------------------------------------
  const a = lead.attribution
  const deadline = new Intl.DateTimeFormat('da-DK', {
    timeZone: 'Europe/Copenhagen',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(Date.now() + 24 * 3600 * 1000))
  const SOURCES = {
    home_hero: 'Forsiden (hero)',
    home_contact: 'Forsiden (bund)',
    contact_page: 'Kontaktsiden',
    funnel_booking: 'Book samtale-siden',
    craftsmen_landing: 'Håndværkersiden',
  }
  const trackingRows = [
    ['Formular', SOURCES[lead.source] || lead.source],
    ['Side', lead.page || '–'],
    ...(a.landing_page ? [['Landingsside', a.landing_page]] : []),
    ...['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid']
      .filter((k) => a[k])
      .map((k) => [k, a[k]]),
    ['Kom fra annonce', a.fbclid ? 'Ja – Meta (Facebook/Instagram)' : a.gclid ? 'Ja – Google Ads' : a.utm_source ? `Ja – ${a.utm_source}` : 'Nej / direkte'],
    ['Cookie-samtykke', lead.consent ? 'Ja' : 'Nej'],
    ['Lead-ID', lead.eventId || '–'],
  ]
  const rows = [
    ['Navn', lead.name],
    ['Telefon', lead.phone],
    ['E-mail', lead.email],
    ['Virksomhed', lead.company || '–'],
    ['Ydelse', lead.services.join(', ') || '–'],
    ['Virksomhedstype', lead.companyType || '–'],
    ['Antal ansatte', lead.companySize || '–'],
    ...(lead.currentSetup ? [['Økonomien i dag', lead.currentSetup]] : []),
    ...(lead.meetingType ? [['Foretrukken samtale', lead.meetingType]] : []),
    ...(lead.message ? [['Besked', lead.message]] : []),
    ['Modtaget', time],
    ['Ring senest', deadline],
    ...trackingRows,
  ]
  const who = [lead.companyType, lead.companySize ? `${lead.companySize} ansatte` : ''].filter(Boolean).join(', ')
  const subject = `${honeypotHit ? '⚠️ Mulig spam – ' : ''}🔔 Nyt lead: ${lead.services.join(' + ') || 'Gratis samtale'} – ${lead.name}${who ? ` (${who})` : ''}`

  try {
    await sendEmail(apiKey, {
      from,
      to: [to],
      reply_to: lead.email,
      subject,
      text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
      html: leadHtml(lead, time, deadline, trackingRows),
    })
  } catch (err) {
    console.error('Lead delivery failed', err)
    return res.status(502).json({ ok: false, error: 'delivery_failed' })
  }

  // The lead is safely delivered. Confirmation + Meta run in parallel and
  // never turn a delivered lead into an error for the visitor.
  const tasks = []
  if (process.env.LEAD_CONFIRM_DISABLED !== 'true' && !honeypotHit) {
    const firstName = safeFirstName(lead.name)
    tasks.push(
      sendEmail(apiKey, {
        from: process.env.LEAD_CONFIRM_FROM || 'Talio <info@talio.dk>',
        to: [lead.email],
        reply_to: to,
        subject: 'Tak for din henvendelse – vi kontakter dig inden for 24 timer',
        text: `${firstName ? `Hej ${firstName},` : 'Hej,'}\n\nTak for din henvendelse. En af vores revisorer kontakter dig inden for 24 timer for at aftale den gratis, uforpligtende samtale.\n\nHar du travlt, så ring på +45 31 71 12 16.\n\nVenlig hilsen\nAli Ul-Hassan & Michelle Lauridsen\nTalio ApS · CVR 46372867 · Fjeldhammervej 15, 2610 Rødovre`,
        html: confirmationHtml(firstName),
      }),
    )
  }
  if (!honeypotHit) tasks.push(sendMetaLead(lead, req))
  const results = await Promise.allSettled(tasks)
  results.forEach((r) => r.status === 'rejected' && console.error('Post-lead task failed', r.reason))

  return res.status(200).json({ ok: true })
}
