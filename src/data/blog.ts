// Blog articles. Each article is a list of simple blocks, so new articles can
// be added here without touching the page components.

export type Block =
  | { t: 'p'; text: string }
  | { t: 'h2'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'tip'; title: string; text: string }

export interface Article {
  slug: string
  title: string
  description: string
  category: 'Bogføring' | 'Moms & skat' | 'Selskaber' | 'Økonomistyring'
  date: string // ISO
  readMinutes: number
  related?: string // service slug for the CTA
  body: Block[]
}

export const articles: Article[] = [
  {
    slug: 'digital-bogfoering-2026',
    title: 'Digital bogføring 2026: Er din virksomhed omfattet?',
    description:
      'Fra 2026 skal også mange enkeltmandsvirksomheder bogføre digitalt. Se om du er omfattet, og hvad du skal gøre nu.',
    category: 'Bogføring',
    date: '2026-12-19',
    readMinutes: 5,
    related: 'bogfoering',
    body: [
      { t: 'p', text: 'Bogføringsloven fra 2022 er rullet ud i etaper. Selskaber, der indsender årsrapport, har allerede skullet bogføre digitalt i et stykke tid. Nu er turen kommet til den store gruppe af personligt ejede virksomheder – og det er her, mange selvstændige bliver overraskede.' },
      { t: 'h2', text: 'Hvem er omfattet?' },
      { t: 'p', text: 'Fra 1. januar 2026 gælder kravet om digital bogføring også for virksomheder, der ikke skal indsende årsrapport, hvis deres nettoomsætning har været over 300.000 kr. i to år i træk. Det gælder blandt andet:' },
      { t: 'ul', items: ['Enkeltmandsvirksomheder og personligt ejede mindre virksomheder (PMV)', 'Interessentskaber (I/S)', 'Foreninger med erhvervsmæssig omsætning over grænsen'] },
      { t: 'p', text: 'Selskaber som ApS og A/S har i forvejen pligt til at bruge et digitalt bogføringssystem.' },
      { t: 'h2', text: 'Hvad betyder det i praksis?' },
      { t: 'ul', items: ['Alle transaktioner skal registreres i et digitalt bogføringssystem', 'Bilag skal gemmes digitalt – en skotøjsæske med kvitteringer er ikke længere nok', 'Materialet skal opbevares i mindst fem år', 'Systemet skal enten være registreret hos Erhvervsstyrelsen eller selv leve op til lovens krav'] },
      { t: 'tip', title: 'Det nemmeste valg', text: 'Vælg et system fra Erhvervsstyrelsens liste over registrerede bogføringssystemer, fx e-conomic, Dinero, Billy eller Uniconta. Så er de tekniske krav allerede opfyldt.' },
      { t: 'h2', text: 'Sådan kommer du godt i gang' },
      { t: 'ol', items: ['Tjek din omsætning for de seneste to år.', 'Vælg et registreret bogføringssystem, der passer til din virksomhed.', 'Få bank og betalingsløsninger koblet på, så posteringer kommer automatisk.', 'Lav en fast rutine for bilag: tag et billede med det samme, så de ikke forsvinder.', 'Få en bogholder til at sætte det rigtigt op fra start – det sparer tid og fejl senere.'] },
      { t: 'h2', text: 'Hvad hvis du ikke er omfattet endnu?' },
      { t: 'p', text: 'Selvom du ligger under grænsen, er det en god idé at skifte til digital bogføring nu. Du får bedre overblik, lettere momsindberetning og er klar, den dag virksomheden vokser.' },
    ],
  },
  {
    slug: 'find-den-rette-bogholder',
    title: 'Sådan finder du den rette bogholder – 7 spørgsmål du bør stille',
    description:
      'Pris er ikke det eneste, der betyder noget. Her er de spørgsmål, der afslører, om en bogholder passer til din virksomhed.',
    category: 'Bogføring',
    date: '2026-12-19',
    readMinutes: 4,
    related: 'bogfoering',
    body: [
      { t: 'p', text: 'En god bogholder er meget mere end en, der taster bilag. Det er en person, der kender dine tal, holder øje med fristerne og siger til, før problemerne bliver dyre. Når du skal vælge, kan disse syv spørgsmål hjælpe dig.' },
      { t: 'h2', text: '1. Får jeg en fast kontaktperson?' },
      { t: 'p', text: 'Hvis du skal forklare din virksomhed forfra hver gang, går der tid og kvalitet tabt. Spørg, om du får én fast person, og hvor hurtigt du kan forvente svar.' },
      { t: 'h2', text: '2. Hvilke systemer arbejder I i?' },
      { t: 'p', text: 'Din bogholder bør kunne arbejde i det system, du allerede bruger. Et skift af system bør være dit valg – ikke en betingelse.' },
      { t: 'h2', text: '3. Hvad er med i prisen?' },
      { t: 'p', text: 'Spørg konkret til moms, afstemninger, løn og årsafslutning. Få prisen på skrift, så du ved, hvad der er inkluderet, og hvad der koster ekstra.' },
      { t: 'h2', text: '4. Har I erfaring med min branche?' },
      { t: 'p', text: 'En håndværker har andre udfordringer end en webshop eller en konsulent. Erfaring med din branche betyder færre spørgsmål og bedre råd.' },
      { t: 'h2', text: '5. Hvordan sender jeg bilag?' },
      { t: 'p', text: 'Det bør være nemt: et billede fra telefonen eller en mail direkte til bogføringssystemet. Jo nemmere det er, jo mere opdateret er dine tal.' },
      { t: 'h2', text: '6. Hvordan får jeg overblik over mine tal?' },
      { t: 'p', text: 'Spørg, om du får løbende rapporter, og om nogen gennemgår dem med dig. Tal, som ingen forklarer, er ikke meget værd.' },
      { t: 'h2', text: '7. Kan I hjælpe med mere end bogføring?' },
      { t: 'p', text: 'Når virksomheden vokser, får du brug for årsregnskab, løn og rådgivning. Det er en fordel at have det samlet ét sted, hvor man kender dine tal.' },
      { t: 'tip', title: 'Tegn på en dårlig match', text: 'Lange svartider, uklare priser og en bogholder, der kun dukker op, når momsen skal indberettes.' },
    ],
  },
  {
    slug: 'faa-dine-penge-hurtigere',
    title: 'Få dine penge hurtigere: 8 råd til bedre fakturering',
    description:
      'Sene betalinger er en af de største trusler mod likviditeten. Her er otte konkrete råd, der får kunderne til at betale til tiden.',
    category: 'Økonomistyring',
    date: '2026-12-19',
    readMinutes: 4,
    related: 'raadgivning',
    body: [
      { t: 'p', text: 'Mange små virksomheder har penge til gode, men ikke på kontoen. Det skyldes sjældent dårlige kunder – oftere en langsom eller uklar fakturering. Med få ændringer kan du korte ventetiden betydeligt.' },
      { t: 'ol', items: [
        'Fakturér med det samme. Hver dag du venter med at sende fakturaen, er en dag længere, før pengene kommer.',
        'Gør betalingsfristen kort og tydelig. Aftal den før opgaven starter, og skriv den klart på fakturaen.',
        'Skriv præcist, hvad der er leveret. Uklare linjer giver spørgsmål – og spørgsmål giver forsinkelser.',
        'Gør det nemt at betale. Vis kontonummer, betalingslink eller MobilePay tydeligt.',
        'Tag forudbetaling eller aconto på større opgaver, så du ikke selv finansierer kundens projekt.',
        'Send automatiske påmindelser. De fleste bogføringssystemer kan rykke for dig.',
        'Følg op personligt, når en faktura er forfalden. Et venligt opkald virker ofte bedre end en rykker.',
        'Hold øje med debitorlisten hver uge, så du opdager problemer, mens de er små.',
      ] },
      { t: 'h2', text: 'Husk de formelle krav' },
      { t: 'p', text: 'En faktura skal blandt andet have fakturanummer, dato, dit CVR-nummer, kundens oplysninger, hvad der er leveret, og momsbeløbet. Mangler noget, kan kunden få problemer med sit momsfradrag – og så venter de med at betale.' },
      { t: 'tip', title: 'Lille ændring, stor effekt', text: 'Sæt fakturering i kalenderen som en fast opgave, fx hver fredag. Det alene får pengene ind hurtigere.' },
    ],
  },
  {
    slug: 'aps-eller-enkeltmandsvirksomhed',
    title: 'ApS eller enkeltmandsvirksomhed? Sådan vælger du',
    description:
      'Valget af virksomhedsform påvirker din hæftelse, skat og administration. Her er forskellene forklaret enkelt.',
    category: 'Selskaber',
    date: '2026-12-19',
    readMinutes: 5,
    related: 'raadgivning',
    body: [
      { t: 'p', text: 'Når du starter virksomhed, er et af de første valg, om du vil drive den i dit eget navn eller som et selskab. Der er ikke ét rigtigt svar – det afhænger af risiko, indtjening og planer.' },
      { t: 'h2', text: 'Enkeltmandsvirksomhed' },
      { t: 'ul', items: ['Hurtig og billig at starte – der er intet kapitalkrav', 'Du hæfter personligt for hele virksomhedens gæld', 'Virksomhedens overskud beskattes som din personlige indkomst', 'Mindre administration – der skal ikke indsendes årsrapport'] },
      { t: 'h2', text: 'Anpartsselskab (ApS)' },
      { t: 'ul', items: ['Kræver en selskabskapital på mindst 20.000 kr.', 'Du hæfter som udgangspunkt kun med det, du har skudt ind', 'Selskabet betaler selskabsskat, og du beskattes, når du trækker penge ud som løn eller udbytte', 'Der skal udarbejdes og indsendes årsrapport hvert år'] },
      { t: 'p', text: 'Et aktieselskab (A/S) kræver mindst 400.000 kr. i selskabskapital og en bestyrelse. Det er typisk kun relevant for større virksomheder.' },
      { t: 'h2', text: 'Hvornår giver et ApS mening?' },
      { t: 'ul', items: ['Når der er risiko i virksomheden, fx store ordrer, ansatte eller lejemål', 'Når overskuddet bliver så stort, at det kan betale sig at lade penge blive i selskabet', 'Når du vil have partnere eller investorer med'] },
      { t: 'tip', title: 'Du kan skifte senere', text: 'Mange starter som enkeltmandsvirksomhed og omdanner til ApS, når virksomheden vokser. Overgangen skal planlægges, så skatten håndteres korrekt.' },
      { t: 'h2', text: 'Få det rigtige råd fra start' },
      { t: 'p', text: 'Valget afhænger af din konkrete situation. En kort snak med en revisor kan spare dig for både skat og bøvl senere.' },
    ],
  },
  {
    slug: 'momsfrister-og-typiske-momsfejl',
    title: 'Momsfrister og de 5 mest almindelige momsfejl',
    description:
      'Hvornår skal momsen indberettes, og hvilke fejl ser vi oftest? En kort guide til at undgå afgifter og ekstra arbejde.',
    category: 'Moms & skat',
    date: '2026-12-19',
    readMinutes: 4,
    related: 'bogfoering',
    body: [
      { t: 'p', text: 'Moms er en af de opgaver, der fylder mest for små virksomheder – og hvor fejl hurtigt bliver dyre. Her er det vigtigste at vide om fristerne og de fejl, vi oftest retter.' },
      { t: 'h2', text: 'Hvornår skal du indberette moms?' },
      { t: 'ul', items: ['Halvårligt, hvis den momspligtige omsætning er under 5 mio. kr. om året', 'Kvartalsvis, hvis virksomheden er nystartet, eller omsætningen er mellem 5 og 50 mio. kr.', 'Månedligt for de største virksomheder'] },
      { t: 'p', text: 'For halvårs- og kvartalsmoms er fristen som udgangspunkt den 1. i den tredje måned efter perioden. Momsen for 2. halvår 2026 skal fx være indberettet og betalt senest 1. marts 2027.' },
      { t: 'tip', title: 'Husk også de tomme perioder', text: 'Du skal indberette, selvom der ikke har været aktivitet. Manglende indberetning kan udløse en afgift, og Skattestyrelsen kan fastsætte momsen skønsmæssigt.' },
      { t: 'h2', text: 'De 5 mest almindelige momsfejl' },
      { t: 'ol', items: [
        'Fradrag for moms på udgifter, der ikke er fradragsberettigede, fx visse repræsentationsudgifter eller private indkøb.',
        'Manglende eller ugyldige bilag – uden en korrekt faktura er der ikke fradrag.',
        'Forkert moms ved handel med udlandet, hvor reglerne for EU og lande uden for EU er forskellige.',
        'Glemte indberetninger, fordi fristen ikke stod i kalenderen.',
        'Bogføring, der er bagud, så momsen må gættes i sidste øjeblik.',
      ] },
      { t: 'h2', text: 'Sådan undgår du fejlene' },
      { t: 'p', text: 'Bogfør løbende, gem bilag digitalt med det samme, og få nogen til at gennemgå momsen før indberetning. Det tager langt mindre tid end at rette fejl bagefter.' },
    ],
  },
  {
    slug: 'adskil-privatoekonomi-og-virksomhed',
    title: 'Hold privatøkonomi og virksomhed adskilt – sådan gør du',
    description:
      'Blandede penge giver fejl i bogføringen og ubehagelige overraskelser i skatten. Her er de enkle greb, der skaber orden.',
    category: 'Økonomistyring',
    date: '2026-12-19',
    readMinutes: 3,
    related: 'raadgivning',
    body: [
      { t: 'p', text: 'Det er fristende at bruge det samme kort til alt, når man er selvstændig. Men når private og erhvervsmæssige udgifter blandes, bliver bogføringen sværere, momsen forkert og overblikket væk.' },
      { t: 'h2', text: 'Fem enkle greb' },
      { t: 'ol', items: [
        'Få en separat erhvervskonto og et erhvervskort – og brug dem kun til virksomheden.',
        'Overfør en fast løn eller et fast beløb til dig selv hver måned i stedet for at hæve løbende.',
        'Læg penge til side til skat og moms på en særskilt konto, så de ikke bliver brugt.',
        'Har du købt noget privat med firmakortet, så bogfør det som privat hævning med det samme.',
        'Lav et simpelt budget for både virksomheden og dig selv, så du ved, hvad du kan trække ud.',
      ] },
      { t: 'tip', title: 'Særligt for ApS-ejere', text: 'I et selskab er pengene selskabets – ikke dine. Private udgifter betalt af selskabet kan blive beskattet hårdt. Træk pengene ud som løn eller udbytte.' },
      { t: 'p', text: 'Med en klar adskillelse bliver bogføringen hurtigere, fejlene færre, og du kan altid se, hvordan virksomheden faktisk klarer sig.' },
    ],
  },
]

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug)
