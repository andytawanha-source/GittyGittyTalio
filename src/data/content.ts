// ---------------------------------------------------------------------------
// All hardcoded Danish site copy lives here. Sourced verbatim from talio.dk.
// ---------------------------------------------------------------------------

export const siteName = 'Talio'

export const contact = {
  email: 'info@talio.dk',
  phone: '+45 31 71 12 16',
  address: 'Fjeldhammervej 15, 2610 Rødovre',
  cvr: '46372867',
  legalName: 'Talio ApS',
}

export const phoneHref = `tel:${contact.phone.replace(/\s+/g, '')}`

/**
 * Primary conversion target for every CTA: the 3-step form in the home
 * hero. /book-samtale and /kontakt stay live for direct ad links.
 */
export const bookingPath = '/#lead'

export const nav = {
  home: 'Forside',
  services: 'Services',
  about: 'Om os',
  blog: 'Blog',
  contact: 'Kontakt',
  cta: 'Få gratis samtale',
}

export const topBar = {
  message: 'Vi tager imod nye kunder – svar inden for 24 timer',
  location: 'Rødovre · København',
}

export const hero = {
  eyebrow: 'Revisor & bogholder · Rødovre / København',
  heading: 'Få styr på bogføring, regnskab og løn – med din egen faste revisor',
  sub: 'Gratis, uforpligtende samtale. Svar inden for 24 timer.',
  trustPoints: [
    'Fast kontaktperson',
    'Ingen skjulte gebyrer',
    'Arbejder i e-conomic, Dinero, Billy og Uniconta',
    '15+ års samlet revisionserfaring',
  ],
  // Fallback background while no hero video is configured.
  image:
    'https://cdn.sanity.io/images/mofuirr6/production/078e933edd3d8ab0d319c34e77b8b2916f635a8a-1536x1024.png',
  imageAlt: 'Ali Ul-Hassan fra Talio præsenterer en økonomirapport på et kundemøde',
  // Used on /book-samtale.
  trustTitle: '15+ års samlet revisionserfaring',
  trustBody: 'Fast kontaktperson – ingen callcenter, ingen ventetid.',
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

/** Home: "Before / with Talio" contrast. */
export const beforeAfter = {
  eyebrow: 'Hvorfor skifte',
  heading: 'Fra bilagsbunker til fast overblik',
  beforeTitle: 'Uden fast revisor',
  before: [
    'Bilag i skuffer, mails og bilen',
    'Moms og frister, der kommer bag på jer',
    'Ingen løbende tal – kun et årsregnskab bagefter',
    'Ny kontaktperson hver gang I ringer',
  ],
  afterTitle: 'Med Talio',
  after: [
    'Fast, digital arbejdsgang for bilag',
    'Vi holder styr på moms, løn og frister',
    'Løbende tal, I kan træffe beslutninger på',
    'Én fast revisor, der kender jeres forretning',
  ],
}

/** Home: how to get started. */
export const gettingStarted = {
  eyebrow: 'Sådan kommer I i gang',
  heading: 'Tre trin – og vi klarer det tunge',
  steps: [
    { title: 'Udfyld på 30 sek.', body: 'Fortæl kort, hvad I har brug for. Ingen binding, ingen betaling.' },
    { title: 'Gratis samtale og konkret forslag', body: 'Vi gennemgår jeres situation og giver et klart, gennemskueligt bud.' },
    { title: 'Vi klarer skiftet', body: 'Vi henter data fra jeres nuværende revisor eller system, så I ikke skal.' },
  ],
  cta: 'Start med trin 1',
}

/**
 * Home: social proof. Add REAL reviews only (copied from Google with the
 * customer's name as shown there). While the list is empty, a neutral
 * "we are taking new clients" block is shown instead.
 */
export const reviews: { quote: string; name: string; company?: string; source: 'Google' | 'Kunde' }[] = []

export const socialProofFallback = {
  heading: 'Vi tager imod nye kunder',
  body: 'Talio er et ungt revisionsfirma med erfarne folk. Det betyder kort ventetid, personlig betjening og en revisor, der har tid til jer.',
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
  heading: 'I taler direkte med den revisor, I samarbejder med',
  body: 'Hos Talio får I ikke et sagsnummer eller et callcenter. I får to erfarne revisorer, der kender jeres forretning og er tilgængelige, når det betyder noget.',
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
  step1Label: 'Hvad skal vi hjælpe med?',
  step2Label: 'Fortæl kort om virksomheden',
  step3Label: 'Hvor kan vi fange dig?',
  companyTypeLabel: 'Virksomhedstype',
  companyTypes: ['Enkeltmandsvirksomhed', 'ApS / A/S', 'Holdingselskab', 'Under opstart'],
  companySizeLabel: 'Antal ansatte',
  companySizes: ['0', '1–5', '6–20', '20+'],
  meetingTypes: ['Telefon', 'Online møde', 'Møde på kontoret'],
  messageLabel: 'Andet vi bør vide? (valgfrit)',
  back: 'Tilbage',
  submit: 'Få min gratis samtale',
  submitting: 'Sender…',
  microcopy: 'Uforpligtende · Svar inden for 24 timer',
  privacy: 'Vi bruger kun oplysningerne til at kontakte dig om din henvendelse.',
  mailtoHeading: 'Næsten færdig – send mailen',
  mailtoBody:
    'Vi har åbnet dit mailprogram med en udfyldt besked til info@talio.dk. Henvendelsen er først sendt, når du trykker “Send” i mailen. Du kan også ringe til os.',
  errorBody: 'Noget gik galt, og henvendelsen blev ikke sendt. Prøv igen, eller ring til os på',
}

/** Thank-you page shown after a successful submission (/tak). */
export const thankYou = {
  heading: 'Tak – vi kontakter dig inden for 24 timer',
  body: 'vi har modtaget din henvendelse og sendt en bekræftelse til din e-mail. En af vores revisorer ringer dig op for at aftale den gratis samtale.',
  callNow: 'Har du travlt? Ring direkte:',
  detailsHeading: 'Vil du gøre samtalen endnu mere konkret?',
  detailsBody: 'Valgfrit – fortæl hvordan du helst vil mødes, og om der er noget, vi bør kigge på inden.',
  detailsSubmit: 'Send ekstra oplysninger',
  detailsSent: 'Tak – vi har tilføjet oplysningerne til din henvendelse.',
  calHeading: 'Eller book selv et tidspunkt',
  calBody: 'Vælg et tidspunkt, der passer dig – så er samtalen på plads med det samme.',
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
  body: 'Vi tilbyder en gratis samtale, hvor vi gennemgår jeres nuværende processer og giver et konkret forslag.',
  button: 'Få gratis samtale',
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
  newsletterMailto: 'mailto:info@talio.dk?subject=Nyhedsbrev%20tilmelding',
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

/**
 * Add the real profile URLs here (e.g. https://www.facebook.com/<side>).
 * The previous entries pointed to placeholder URLs and have been removed;
 * with an empty list the footer shows no social icons.
 */
export const socialLinks: { platform: 'linkedin' | 'instagram' | 'facebook'; url: string }[] = []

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
  bodyMarketing: 'Må vi bruge Meta Pixel til at måle vores annoncer? Afviser du, sendes intet til Meta.',
  acceptLabel: 'Accepter',
  rejectLabel: 'Afvis',
}
