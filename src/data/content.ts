// ---------------------------------------------------------------------------
// All hardcoded Danish site copy lives here. Sourced verbatim from talio.dk.
// ---------------------------------------------------------------------------

export const siteName = 'Talio'

export const contact = {
  email: 'kontakt@talio.dk',
  phone: '+45 31 71 12 16',
  address: 'Fjeldhammervej 15, 2610 Rødovre',
  cvr: '46372867',
  legalName: 'Talio ApS',
}

export const phoneHref = `tel:${contact.phone.replace(/\s+/g, '')}`

/** Primary conversion target for every "Book gratis samtale" CTA. */
export const bookingPath = '/book-samtale'

export const nav = {
  home: 'Forside',
  services: 'Services',
  about: 'Om os',
  blog: 'Blog',
  contact: 'Kontakt',
  cta: 'Book gratis samtale',
}

export const topBar = {
  message: 'Vi tager imod nye kunder – svar inden for 24 timer',
  location: 'Rødovre · København',
}

export const hero = {
  eyebrow: 'Regnskab & rådgivning · København',
  headingLine1: 'Vi skaber overblik',
  headingLine2: '– I skaber vækst.',
  heading: 'Vi skaber overblik – I skaber vækst.',
  sub: 'Hos Talio handler det ikke kun om tal, men om at skabe værdi. Vi giver jer overblik, styring og rådgivning, så I kan træffe bedre beslutninger og vækste jeres forretning.',
  cta1: 'Book en gratis samtale',
  cta2: 'Se vores services',
  trustTitle: '15+ års samlet revisionserfaring',
  trustBody: 'Fast kontaktperson – ingen callcenter, ingen ventetid.',
  image:
    'https://cdn.sanity.io/images/mofuirr6/production/c3cda3f5dedb906ca4aac8b39e94729e28648ed3-1086x1448.png',
  imageAlt: 'Ali Ul-Hassan og Michelle Lauridsen fra Talio arbejder sammen ved en bærbar computer',
  imageCaptionName: 'Ali & Michelle',
  imageCaptionBody: 'Jeres faste team hos Talio',
  imageCaptionRole: 'Indehaver & Revisor',
}

/** Key figures – each one is backed by existing site content. */
export const keyFigures = [
  { value: '24t', label: 'Maks. svartid på alle henvendelser' },
  { value: '100%', label: 'Digitalt – bilag, rapporter og møder' },
  { value: '6', label: 'Ydelser samlet ét sted' },
  { value: '15+', label: 'Års samlet revisionserfaring i teamet' },
]

export const systems = {
  heading: 'Vi arbejder direkte i de systemer, I allerede bruger',
  items: ['e-conomic', 'Dinero', 'Billy', 'Uniconta'],
  note: '– og andre systemer. I behøver ikke skifte.',
}

export const servicesTeaser = {
  eyebrow: 'Vores services',
  heading: 'Services skræddersyet til vækst',
  subheading:
    'Vi kombinerer traditionelle revisionsdyder med moderne teknologisk indsigt – og samler alt det økonomiske ét sted.',
  readMoreLabel: 'Læs mere',
}

export const industries = {
  eyebrow: 'Hvem vi hjælper',
  heading: 'En partner, der forstår jeres branche',
  body: 'Uanset om I lige er startet, har ansatte på værkstedet eller ejer flere selskaber, tilpasser vi samarbejdet til jeres virkelighed.',
  items: [
    {
      title: 'Håndværkere & entreprenører',
      heading: 'Styr på bilag, moms og løn – også når I er ude på pladsen.',
      body: 'Vi tager os af bogføring, bilag, moms, løn og regnskab for tømrere, murere, elektrikere, malere og VVS’ere, så I kan passe værkstedet.',
      points: ['Bogføring & bilag', 'Moms & indberetning', 'Lønadministration', 'Årsregnskab'],
      link: '/services/bogholder-til-haandvaerkere',
      linkLabel: 'Læs mere om bogholder til håndværkere',
      image:
        'https://cdn.sanity.io/images/mofuirr6/production/147cdc2f924f3a3271e04330c15c6b70d9a797db-2752x1536.png',
    },
    {
      title: 'Iværksættere & nye ApS’er',
      heading: 'Et solidt økonomisk fundament fra første dag.',
      body: 'Vi hjælper jer med at sætte bogføringen rigtigt op fra start, så I har overblik over økonomien og styr på fristerne, mens virksomheden vokser.',
      points: ['Opsætning af bogføring', 'Styr på frister', 'Løbende overblik', 'Sparring'],
      link: '/services/bogfoering',
      linkLabel: 'Læs mere om bogføring',
      image:
        'https://cdn.sanity.io/images/mofuirr6/production/ebda522fdeabf26a677ed325c41d2ee55abf97e3-1448x1086.png',
    },
    {
      title: 'Etablerede SMV’er',
      heading: 'Struktur, rapportering og et klart beslutningsgrundlag.',
      body: 'Vi giver jer løbende indsigt i økonomien, så I kan følge udviklingen og træffe beslutninger på et klart grundlag – med en fast rådgiver, der kender forretningen.',
      points: ['Regnskab', 'Lønadministration', 'Rapportering', 'Rådgivning'],
      link: '/services/regnskab',
      linkLabel: 'Læs mere om regnskab',
      image:
        'https://cdn.sanity.io/images/mofuirr6/production/d5ae2b4441fe887f43a8a98a1c705b0eb3df7de5-1448x1086.png',
    },
    {
      title: 'Holding & ejerledere',
      heading: 'Det samlede overblik over jeres selskaber.',
      body: 'Skræddersyet rådgivning, der styrker jeres økonomiske position – med proaktiv indsigt og sparring om skat, struktur og de store beslutninger.',
      points: ['Rådgivning', 'Skattesager', 'Regnskab', 'Personlig sparring'],
      link: '/services/raadgivning',
      linkLabel: 'Læs mere om rådgivning',
      image:
        'https://cdn.sanity.io/images/mofuirr6/production/078e933edd3d8ab0d319c34e77b8b2916f635a8a-1536x1024.png',
    },
  ],
}

export const whyTalio = {
  eyebrow: 'Om Talio',
  heading: 'Økonomisk styring med en vision',
  body: 'Talio er skabt med ambitionen om at gøre økonomi til et aktiv – ikke blot en funktion. Vi arbejder tæt sammen med jer som en aktiv sparringspartner og omsætter tal til handling.',
  image:
    'https://cdn.sanity.io/images/mofuirr6/production/078e933edd3d8ab0d319c34e77b8b2916f635a8a-1536x1024.png',
  imageAlt: 'Ali Ul-Hassan fra Talio præsenterer en økonomirapport på et kundemøde',
  points: [
    { icon: 'user', title: 'Fast kontaktperson', body: 'Samme rådgiver hver gang, som kender jeres forretning.' },
    { icon: 'zap', title: 'Svar inden for 24 timer', body: 'Hurtige, klare svar – også når det haster.' },
    { icon: 'tag', title: 'Ingen skjulte gebyrer', body: 'I ved, hvad I betaler for – uden overraskelser.' },
    { icon: 'cloud', title: '100% digitalt', body: 'Bilag, rapporter og møder – hvor og når det passer jer.' },
  ],
  link: '/om-os',
  linkLabel: 'Læs mere om Talio',
}

export const teamTeaser = {
  eyebrow: 'Mød holdet',
  heading: 'Menneskerne bag jeres tal',
  body: 'Hos Talio får I ikke et sagsnummer. I får to erfarne revisorer, der kender jeres forretning og er tilgængelige, når det betyder noget.',
}

/** Shown on the booking funnel: what the free call gives the customer. */
export const consultationValue = [
  {
    title: 'Gennemgang af jeres økonomi',
    body: 'Vi gennemgår jeres nuværende processer – bogføring, regnskab, løn og systemer.',
  },
  {
    title: 'Konkrete forbedringer',
    body: 'Vi identificerer optimeringsmuligheder, og hvor I kan spare tid og undgå fejl.',
  },
  {
    title: 'Klar plan – uden forpligtelse',
    body: 'I får et klart bud på, hvordan et samarbejde kan se ud. Samtalen er gratis og uforpligtende.',
  },
]

export const funnel = {
  eyebrow: 'Gratis & uforpligtende samtale',
  heading: 'Få overblik over jeres økonomi – før I beslutter noget.',
  sub: 'Book en gratis samtale med en af Talios revisorer. Vi gennemgår jeres nuværende processer og viser, hvor I kan få mere overblik, mindre administration og et bedre beslutningsgrundlag.',
  cta: 'Book gratis samtale',
  microcopy: ['Gratis', 'Uforpligtende', 'Fast kontaktperson'],
  vslEyebrow: 'Se før I booker',
  vslHeading: 'Sådan arbejder Talio',
  bookingEyebrow: 'Book jeres samtale',
  bookingHeading: 'Vælg et tidspunkt, der passer jer',
  bookingBody: 'Samtalen er gratis og uforpligtende. Vælg dato og tid – så modtager I en bekræftelse med det samme.',
  fitHeading: 'Passer Talio til jer?',
  fit: [
    'Virksomheder, der vil have styr på bogføring, regnskab og løn',
    'Ejere, der ønsker en fast rådgiver frem for et callcenter',
    'Virksomheder, der vil bruge tallene til at træffe bedre beslutninger',
    'Håndværkere, iværksættere, SMV’er og holdingselskaber',
  ],
  notFitHeading: 'Ikke det rette match',
  notFit: [
    'Hvis I kun leder efter den billigste løsning',
    'Hvis I ikke ønsker et tæt samarbejde',
    'Hvis I ikke er klar til at få styr på økonomien',
  ],
  faqHeading: 'Spørgsmål & svar',
  faq: [
    {
      q: 'Er samtalen virkelig gratis?',
      a: 'Ja. Den første samtale er gratis og uforpligtende. Vi gennemgår jeres nuværende processer og identificerer optimeringsmuligheder – I beslutter selv, om I vil gå videre.',
    },
    {
      q: 'Hvem taler vi med?',
      a: 'I taler med en af Talios revisorer – Ali Ul-Hassan (indehaver & revisor) eller Michelle Lauridsen (revisor). Det er også dem, I samarbejder med bagefter.',
    },
    {
      q: 'Skal vi skifte bogføringssystem?',
      a: 'Nej. Vi arbejder med udbredte systemer som e-conomic, Dinero, Billy og Uniconta. I behøver ikke skifte system for at samarbejde med os.',
    },
    {
      q: 'Hvad koster et samarbejde?',
      a: 'Prisen afhænger af antallet af bilag, medarbejdere, systemer og hvilke opgaver Talio skal overtage. Derfor starter vi med en samtale, så I får et konkret og gennemskueligt bud – uden skjulte gebyrer.',
    },
    {
      q: 'Kan samtalen foregå online?',
      a: 'Ja. I vælger selv, om samtalen skal foregå over telefon, som online møde eller på vores kontor.',
    },
  ],
}

export const leadForm = {
  step1Label: 'Hvad kan vi hjælpe jer med?',
  step2Label: 'Om jeres virksomhed',
  step3Label: 'Hvordan kontakter vi jer?',
  services: ['Bogføring', 'Regnskab', 'Rådgivning', 'Lønadministration', 'Skattesag', 'Skift af revisor'],
  companyTypeLabel: 'Hvilken type virksomhed?',
  companyTypes: ['Enkeltmandsvirksomhed', 'ApS / A/S', 'Holdingselskab', 'Under opstart'],
  companySizeLabel: 'Antal ansatte',
  companySizes: ['0', '1–5', '6–20', '20+'],
  currentSetupLabel: 'Hvordan håndteres økonomien i dag?',
  currentSetups: ['Vi gør det selv', 'Har bogholder/revisor', 'Ingen løsning endnu'],
  meetingTypes: ['Telefon', 'Online møde', 'Møde på kontoret'],
  messageLabel: 'Andet vi bør vide? (valgfrit)',
  next: 'Næste',
  back: 'Tilbage',
  submit: 'Book gratis samtale',
  submitting: 'Sender…',
  microcopy: 'Uforpligtende · Vi behandler jeres oplysninger fortroligt',
  successHeading: 'Tak – vi har modtaget jeres henvendelse',
  successBody:
    'En af vores revisorer kontakter jer inden for 24 timer for at aftale tidspunktet for jeres gratis samtale.',
  mailtoHeading: 'Næsten færdig – send mailen',
  mailtoBody:
    'Vi har åbnet jeres mailprogram med en udfyldt besked til kontakt@talio.dk. Henvendelsen er først sendt, når I trykker “Send” i mailen. Alternativt kan I ringe til os.',
  errorBody: 'Noget gik galt, og henvendelsen blev ikke sendt. Prøv igen, eller ring til os på',
}

export const midCta = {
  heading: 'Skal vi tage en snak?',
  body: 'Find ud af hvordan vi kan hjælpe din virksomhed med at nå næste niveau.',
  button: 'Kontakt os nu',
}

export const aboutTeaser = {
  eyebrow: 'OM TALIO',
  heading: 'Økonomisk styring med en vision',
  body: 'Talio er skabt med ambitionen om at gøre økonomi til et aktiv - ikke blot en funktion. Vi tror på, at stærk økonomistyring er fundamentet for vækst og bedre beslutninger, ikke bare en opgave der skal løses. Vi arbejder tæt sammen med jer som en aktiv sparringspartner og skaber overblik, struktur og indsigt i jeres forretning. Med en kombination af faglig tyngde og forretningsforståelse omsætter vi tal til handling – så I altid har et klart beslutningsgrundlag. Hos Talio får I ikke blot rådgivning, men en økonomisk partner, der er engageret i jeres udvikling og langsigtede succes.',
  teamLinkLabel: 'Mød holdet',
  teamLinkSubtitle: 'Se hvem der passer på din økonomi',
  image: 'https://cdn.sanity.io/images/mofuirr6/production/c442c2b6fd7737ad722c1a8f4ae305bcecc1c23e-1086x1448.png?w=1000&q=85&auto=format',
}

export const finalCta = {
  eyebrow: 'Kontakt',
  heading: 'Klar til en uforpligtende samtale?',
  body: 'Vi tilbyder en gratis konsultation, hvor vi gennemgår jeres nuværende processer og identificerer optimeringsmuligheder.',
  button: 'Book gratis konsultation',
}

export const aboutPage = {
  eyebrow: 'HISTORIEN OM TALIO',
  heading: 'Økonomisk overblik med strategisk retning.',
  body: 'Talio blev skabt med én ambition: at give virksomheder et stærkere økonomisk fundament gennem indsigt, struktur og strategisk rådgivning. Vi kombinerer faglig tyngde med forretningsforståelse og arbejder tæt sammen med vores kunder for at skabe klarhed i økonomien og et solidt grundlag for vækst og bedre beslutninger.',
  heroImage: 'https://cdn.sanity.io/images/mofuirr6/production/c3cda3f5dedb906ca4aac8b39e94729e28648ed3-1086x1448.png?w=1200&q=85&auto=format',
  heroImageAlt: 'Working together',
  teamEyebrow: 'TEAMET BAG TALIO',
  teamHeading: 'Mød rådgiverne bag din økonomi',
  closingHeading: 'Klar til at skabe bedre overblik?',
  closingBody: 'Tag første skridt mod en stærkere økonomi. Vi hjælper dig med at skabe klarhed, struktur og retning i din virksomheds økonomi.',
  closingButton: 'Book en gratis samtale',
}

export const contactPage = {
  eyebrow: 'KONTAKT OS',
  heading: 'Lad os tage en snak.',
  body: 'Har du spørgsmål til revision, bogføring eller rådgivning? Vi står klar til at hjælpe din virksomhed mod næste milepæl.',
  responseBadge: 'Hurtige svartider — Vi svarer indenfor 24 timer',
  formNameLabel: 'Navn',
  formEmailLabel: 'E-mail',
  formMessageLabel: 'Besked',
  formSubmitLabel: 'Send besked',
  officeHeading: 'Vores Kontor',
  images: [
    'https://cdn.sanity.io/images/mofuirr6/production/ebda522fdeabf26a677ed325c41d2ee55abf97e3-1448x1086.png?w=1200&q=85&auto=format',
    'https://cdn.sanity.io/images/mofuirr6/production/ed79d861a9a142ea29a2c3d4b5d73fd0daa45e3b-1574x1538.png?w=1200&q=85&auto=format',
  ],
}

export const blogPage = {
  eyebrow: 'INDSIGT',
  heading: 'Viden om økonomi, regnskab og rådgivning',
  body: 'Få indsigt i bogføring, regnskab, skat og økonomistyring. Vi deler praktisk viden og perspektiver, der hjælper danske virksomheder med at træffe bedre beslutninger.',
  emptyState: 'Der er endnu ingen artikler.',
  newsletterHeading: 'Få ny indsigt direkte i indbakken',
  newsletterBody: 'Tilmeld dig Talios nyhedsbrev og få praktiske råd om økonomi, regnskab og virksomhedsdrift.',
  newsletterButton: 'Tilmeld dig',
  newsletterMailto: 'mailto:kontakt@talio.dk?subject=Nyhedsbrev%20tilmelding',
}

export const footer = {
  tagline:
    'Professionel revision og rådgivning med base i hjertet af København. Vi skaber værdi gennem indsigt og integritet.',
  quickLinks: 'Hurtige Links',
  legal: 'Legal',
  followUs: 'Følg os',
  copyright: '© 2026 TALIO. ALLE RETTIGHEDER FORBEHOLDES.',
  privacy: 'Privatlivspolitik',
  terms: 'Handelsbetingelser',
  cookies: 'Cookiepolitik',
  home: 'Forside',
  services: 'Services',
  about: 'Om Os',
  blog: 'Blog',
  contact: 'Kontakt',
}

export const socialLinks = [
  { platform: 'linkedin', url: 'https://linkedin.com/talio' },
  { platform: 'instagram', url: 'https://instagram.com' },
  { platform: 'facebook', url: 'https://facebook.com' },
]

export const notFound = {
  heading: 'Siden blev ikke fundet',
  body: 'Det ser ud til, at siden du leder efter, er flyttet eller slettet. Lad os hjælpe dig tilbage på rette spor.',
  goHome: 'Gå til forsiden',
  viewServices: 'Se vores services',
  contactUs: 'Kontakt os',
}

export const cookieConsent = {
  heading: 'Vi bruger cookies',
  body: 'Vi bruger kun nødvendige cookies til at få hjemmesiden til at fungere.',
  bodyMarketing:
    'Vi bruger nødvendige cookies til at få hjemmesiden til at fungere. Accepterer du, bruger vi også Meta Pixel til at måle og forbedre vores annoncer. Afviser du, sendes intet til Meta.',
  acceptLabel: 'Accepter',
  rejectLabel: 'Afvis',
}
