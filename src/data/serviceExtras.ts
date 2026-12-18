// Extra content for the service sub-pages (/services/:slug):
// a short H1, "what is included", "when do you need it", price and FAQ.

export interface ServiceExtras {
  h1: string
  lead: string
  includedTitle: string
  included: string[]
  whenTitle: string
  when: string[]
  priceTitle: string
  price: string
  faqTitle: string
  faq: { q: string; a: string }[]
}

export const serviceExtras: Record<string, ServiceExtras> = {
  bogfoering: {
    h1: 'Bogføring og bogholder',
    lead: 'Få en fast bogholder, der holder styr på bilag, moms og afstemninger, så I altid har tal, I kan stole på.',
    includedTitle: 'Hvad laver en bogholder?',
    included: [
      'Bogføring af fakturaer, kvitteringer og andre bilag',
      'Afstemning af bank, kunder og leverandører',
      'Momsindberetning til tiden',
      'Løbende rapporter, så I kan se, hvordan det går',
      'Grundlaget for årsregnskab og skat',
    ],
    whenTitle: 'Hvornår har I brug for en bogholder?',
    when: [
      'Bilag og indberetninger tager tid fra kunderne',
      'I er momsregistreret og skal huske fristerne',
      'I får ansatte og skal have styr på løn',
      'I vil have tal, I kan styre virksomheden efter',
    ],
    priceTitle: 'Hvad koster en bogholder?',
    price:
      'Prisen afhænger af antallet af bilag, ansatte og hvor meget I gerne vil have os til at klare. Efter en gratis samtale får I et konkret prisoverslag, så I ved, hvad det koster, før vi går i gang.',
    faqTitle: 'Ofte stillede spørgsmål om bogføring',
    faq: [
      { q: 'Må vi lave bogføringen selv?', a: 'Ja. Virksomheden har ansvaret for, at bogføringen følger bogføringsloven, uanset om I laver den selv eller får hjælp. Mange vælger hjælp for at undgå fejl og spare tid.' },
      { q: 'Skal vi skifte bogføringssystem?', a: 'Nej. Vi arbejder i e-conomic, Dinero, Billy, Uniconta og andre systemer, så I kan fortsætte, som I plejer.' },
      { q: 'Hvor længe skal vi gemme regnskabsmateriale?', a: 'Som hovedregel i 5 år fra udgangen af det regnskabsår, materialet hører til.' },
      { q: 'Hvordan sender vi bilag til jer?', a: 'Digitalt, fx ved at tage et billede med telefonen eller sende dem direkte til bogføringssystemet. Vi hjælper med at sætte det op.' },
    ],
  },
  regnskab: {
    h1: 'Årsregnskab og regnskab',
    lead: 'Vi udarbejder jeres årsregnskab korrekt og til tiden og indberetter det til Erhvervsstyrelsen, så I kan fokusere på driften.',
    includedTitle: 'Hvad indeholder et årsregnskab?',
    included: [
      'Resultatopgørelse og balance',
      'Noter og anvendt regnskabspraksis',
      'Ledelsespåtegning',
      'Indberetning til Erhvervsstyrelsen',
      'Grundlag for selskabets skatteopgørelse',
    ],
    whenTitle: 'Hvornår skal I have et årsregnskab?',
    when: [
      'I har et ApS eller A/S, som skal aflægge årsrapport',
      'I vil have overblik over året, der er gået',
      'Banken eller en investor beder om regnskabet',
      'I skal skifte fra én revisor til en anden',
    ],
    priceTitle: 'Hvad koster et årsregnskab?',
    price:
      'Prisen afhænger af virksomhedens størrelse, antal posteringer og hvor klar bogføringen er. Efter en gratis gennemgang får I et konkret prisoverslag.',
    faqTitle: 'Ofte stillede spørgsmål om regnskab',
    faq: [
      { q: 'Hvornår er fristen for årsrapporten?', a: 'For de fleste selskaber skal årsrapporten være modtaget hos Erhvervsstyrelsen senest 5 måneder efter regnskabsårets afslutning.' },
      { q: 'Hvad er forskellen på en bogholder og en revisor?', a: 'En bogholder står for den løbende bogføring og indberetninger. En revisor udarbejder og gennemgår årsrapporten og rådgiver om regnskab og skat. Hos Talio kan I få begge dele samlet ét sted.' },
      { q: 'Kan vi skifte revisor midt i året?', a: 'Ja. Vi hjælper med hele skiftet, også overdragelsen fra jeres nuværende revisor.' },
      { q: 'Skal vi bruge et bestemt system?', a: 'Nej. Vi arbejder i de mest udbredte bogføringssystemer, så I kan fortsætte med det, I allerede bruger.' },
    ],
  },
  raadgivning: {
    h1: 'Økonomisk rådgivning',
    lead: 'Få en sparringspartner, der kender jeres tal og hjælper jer med at træffe bedre beslutninger om økonomi, vækst og struktur.',
    includedTitle: 'Hvad kan vi rådgive om?',
    included: [
      'Budget, likviditet og økonomistyring',
      'Valg af selskabsform og struktur',
      'Investeringer og finansiering',
      'Prissætning og lønsomhed',
      'Opstart, vækst og generationsskifte',
    ],
    whenTitle: 'Hvornår giver rådgivning mening?',
    when: [
      'I står over for en større beslutning eller investering',
      'Likviditeten er presset, eller væksten går hurtigt',
      'I overvejer at skifte fra enkeltmandsvirksomhed til ApS',
      'I vil have mere ud af jeres tal end årsregnskabet',
    ],
    priceTitle: 'Hvad koster rådgivning?',
    price:
      'Rådgivning kan købes som en enkelt opgave eller som løbende sparring sammen med bogføring og regnskab. Første samtale er gratis, og I får en pris, før vi går i gang.',
    faqTitle: 'Ofte stillede spørgsmål om rådgivning',
    faq: [
      { q: 'Er første samtale gratis?', a: 'Ja. Den første samtale er gratis og uforpligtende, så vi kan forstå jeres situation og behov.' },
      { q: 'Skal vi være kunde hos jer i forvejen?', a: 'Nej. I kan sagtens købe rådgivning alene, men det giver ofte mest værdi, når vi også kender jeres bogføring og regnskab.' },
      { q: 'Kan I hjælpe med at skifte selskabsform?', a: 'Ja. Vi gennemgår fordele og ulemper ved fx enkeltmandsvirksomhed og ApS og hjælper med overgangen.' },
      { q: 'Hvordan foregår rådgivningen?', a: 'Online eller ved et møde, alt efter hvad der passer jer bedst.' },
    ],
  },
  lonadministration: {
    h1: 'Lønadministration',
    lead: 'Vi klarer lønkørsel, lønsedler og indberetninger, så jeres medarbejdere får den rigtige løn til tiden, hver gang.',
    includedTitle: 'Hvad indeholder lønadministration?',
    included: [
      'Lønberegning og lønsedler',
      'Indberetning til eIndkomst',
      'Feriepenge, pension og ATP',
      'Sygdom, barsel og refusioner',
      'Lønrapporter og afstemning',
    ],
    whenTitle: 'Hvornår har I brug for hjælp til løn?',
    when: [
      'I ansætter jeres første medarbejder',
      'Lønnen tager for meget tid hver måned',
      'Der er tvivl om regler, tillæg eller overenskomst',
      'I vil undgå fejl og efterreguleringer',
    ],
    priceTitle: 'Hvad koster lønadministration?',
    price:
      'Prisen afhænger især af antallet af medarbejdere og hvor ofte der køres løn. I får et konkret prisoverslag efter en gratis samtale.',
    faqTitle: 'Ofte stillede spørgsmål om løn',
    faq: [
      { q: 'Hvilke lønsystemer arbejder I med?', a: 'Vi arbejder med de gængse løn- og bogføringssystemer og finder en løsning, der passer ind i jeres arbejdsgange.' },
      { q: 'Kan I overtage lønnen midt i året?', a: 'Ja. Vi overtager data fra jeres nuværende løsning og sørger for en sikker overgang.' },
      { q: 'Hvad med feriepenge og pension?', a: 'Det er en del af lønadministrationen. Vi beregner og indberetter feriepenge, pension og ATP korrekt.' },
      { q: 'Hvem kontakter medarbejderne ved spørgsmål?', a: 'Det aftaler vi med jer. Mange vælger, at spørgsmål går gennem jer, mens vi hjælper med svarene.' },
    ],
  },
  skattesager: {
    h1: 'Hjælp til skattesager',
    lead: 'Vi hjælper jer gennem kontrolsager og dialog med Skattestyrelsen med klar struktur og korrekt dokumentation.',
    includedTitle: 'Hvad kan vi hjælpe med?',
    included: [
      'Gennemgang af sagen og jeres materiale',
      'Dialog og korrespondance med Skattestyrelsen',
      'Dokumentation og svar på kontrolsager',
      'Hjælp til klager og genoptagelse',
      'Rådgivning, så det ikke sker igen',
    ],
    whenTitle: 'Hvornår skal I have hjælp?',
    when: [
      'I har fået et brev eller en forespørgsel fra Skattestyrelsen',
      'Der er rejst en kontrolsag om moms eller skat',
      'I er uenige i en afgørelse',
      'Bogføringen er kommet bagud, og der mangler dokumentation',
    ],
    priceTitle: 'Hvad koster hjælp til en skattesag?',
    price:
      'Det afhænger af sagens omfang. Vi ser på sagen sammen med jer i en gratis samtale og giver et konkret bud, før vi går i gang.',
    faqTitle: 'Ofte stillede spørgsmål om skattesager',
    faq: [
      { q: 'Hvor hurtigt skal vi reagere?', a: 'Hurtigt. Brevet fra Skattestyrelsen indeholder typisk en svarfrist, og det er en fordel at få hjælp i god tid før den.' },
      { q: 'Kan I tale med Skattestyrelsen på vores vegne?', a: 'Ja, med jeres fuldmagt kan vi håndtere dialogen med Skattestyrelsen.' },
      { q: 'Hvad hvis bogføringen ikke er i orden?', a: 'Så starter vi med at skabe overblik og få dokumentationen på plads, så sagen kan besvares korrekt.' },
      { q: 'Er det fortroligt?', a: 'Ja. Alt materiale og alle oplysninger behandles fortroligt.' },
    ],
  },
}
