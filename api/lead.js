// Vercel Serverless Function: POST /api/lead
//
// Receives a lead from the website forms and forwards it as an e-mail via
// the Resend HTTP API (no extra npm dependency).
//
// Required environment variables (Vercel → Settings → Environment Variables):
//   RESEND_API_KEY    API key from resend.com (keep secret – server only)
//   LEAD_FROM_EMAIL   Verified sender, e.g. "Talio Website <leads@talio.dk>"
// Optional:
//   LEAD_TO_EMAIL     Recipient, defaults to kontakt@talio.dk
//
// When the variables are missing the endpoint answers 503 and the browser
// falls back to opening the visitor's mail client (mailto), so no lead is
// silently lost and no fake success is shown.

const MAX = { name: 120, phone: 40, email: 160, company: 160, text: 2000, item: 80 }

function str(v, max) {
  return typeof v === 'string' ? v.trim().slice(0, max) : ''
}

function list(v) {
  return Array.isArray(v) ? v.map((x) => str(x, MAX.item)).filter(Boolean).slice(0, 12) : []
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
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
  if (str(body.website, 200)) return res.status(200).json({ ok: true })

  const lead = {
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
  const to = process.env.LEAD_TO_EMAIL || 'kontakt@talio.dk'
  if (!apiKey || !from) {
    return res.status(503).json({ ok: false, error: 'not_configured' })
  }

  const rows = [
    ['Kilde', lead.source],
    ['Ydelser', lead.services.join(', ') || '–'],
    ['Virksomhedstype', lead.companyType || '–'],
    ['Størrelse', lead.companySize || '–'],
    ['Nuværende løsning', lead.currentSetup || '–'],
    ['Navn', lead.name],
    ['Virksomhed', lead.company || '–'],
    ['Telefon', lead.phone],
    ['E-mail', lead.email],
    ['Foretrukken samtale', lead.meetingType || '–'],
    ['Besked', lead.message || '–'],
    ['Side', lead.page || '–'],
    ...Object.entries(lead.attribution).map(([k, v]) => [k, v]),
  ]

  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n')
  const html = `<h2>Ny henvendelse fra talio.dk</h2><table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="color:#555;vertical-align:top"><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(String(v)).replace(/\n/g, '<br>')}</td></tr>`,
    )
    .join('')}</table>`

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: lead.email,
        subject: `Ny henvendelse: ${lead.name}${lead.company ? ` (${lead.company})` : ''} – ${lead.services.join(', ') || 'gratis samtale'}`,
        text,
        html,
      }),
    })
    if (!r.ok) {
      console.error('Resend error', r.status, await r.text().catch(() => ''))
      return res.status(502).json({ ok: false, error: 'delivery_failed' })
    }
    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Lead delivery failed', err)
    return res.status(502).json({ ok: false, error: 'delivery_failed' })
  }
}
