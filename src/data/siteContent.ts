export const MARQUEE_ROW_ONE = [
  'Eerder stoppen doorgerekend',
  'Deeltijdpensioen vs. fulltime',
  'RVU-regeling uitgelegd',
  'Geen verkooppraatjes',
  'Euro’s vs. vitale tijd',
  'Hoog-laag pensioen',
  'Box 3 helder in beeld',
  'Marginale belastingdruk',
];

export const MARQUEE_ROW_TWO = [
  'Jeroen Rekent serie',
  '100% lokaal rekenen',
  'Geen account nodig',
  'NL vs. Europa vergeleken',
  'Jaarruimte zonder valkuil',
  'AOW-gat overbruggen',
  'Geld als brandstof',
  'Tijd als bestemming',
];

export const PILLARS = [
  {
    id: 'eerder-stoppen',
    eyebrow: 'Pijler 01',
    title: 'Eerder stoppen',
    description:
      'Wat kost 2, 4 of 6 jaar eerder stoppen nu echt per maand? We rekenen de brug naar je AOW nuchter door — inclusief hoog-laag pensioen en het effect van uitstel.',
    metric: 'Tot AOW-brug',
    accent: 'navy' as const,
  },
  {
    id: 'deeltijdpensioen',
    eyebrow: 'Pijler 02',
    title: 'Deeltijdpensioen',
    description:
      'Je pensioen is geen aan-uit knop. Zie hoeveel extra vrije dagen per week je nu al kunt terugkopen, zonder je toekomstige inkomen onnodig uit te hollen.',
    metric: 'Geleidelijke afbouw',
    accent: 'vital' as const,
  },
  {
    id: 'rvu',
    eyebrow: 'Pijler 03',
    title: 'RVU & Belasting',
    description:
      'Waarom langer doorwerken door marginale belastingdruk soms nauwelijks iets oplevert. Inzicht in RVU-ruimte, Box 3 en de jaarruimte-valkuil na je 58e.',
    metric: 'Netto-realiteit',
    accent: 'gold' as const,
  },
  {
    id: 'jeroen-rekent',
    eyebrow: 'Pijler 04',
    title: 'Jeroen Rekent',
    description:
      'Geen abstracte macro-praatjes, maar herkenbare voorbeeldsommen: van een buffer opbouwen tot €100K en het pensioengat op je 50e tot een beurscrash.',
    metric: 'Echte scenario’s',
    accent: 'signal' as const,
  },
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Breng je uitgangspunt in kaart',
    description:
      'Vul je huidige leeftijd, gewenste stopdatum, scenario en beschikbare overbruggingsbuffer in. Alles blijft direct in jouw eigen browser.',
  },
  {
    step: '02',
    title: 'Weeg euro’s tegen vitale tijd',
    description:
      'Zie in één oogopslag de verhouding tussen werk, overbrugging en vrijheid — en hoeveel gezonde dagen en uren je vóór je 75e terugwint.',
  },
  {
    step: '03',
    title: 'Verdiep met de juiste video',
    description:
      'Kies een onderwerp dat bij jouw vraag past — zoals hoog-laag pensioen, marginale belastingdruk of Box 3 — en kijk direct door via YouTube.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Geeft Pensioen Logica persoonlijk financieel of fiscaal advies?',
    answer:
      'Nee. Alle video’s en het scenario-rekenmodel op deze website zijn algemene, educatieve beschouwingen om inzicht te geven in de wisselwerking tussen tijd en geld. Voor keuzes over jouw exacte pensioenregeling, fiscale situatie of beleggingen raden we aan een erkend financieel adviseur of je eigen pensioenfonds te raadplegen.',
  },
  {
    question: 'Waarom focus op “gezonde, vitale tijd” in plaats van het hoogste pensioenbedrag?',
    answer:
      'Op papier lijkt doorwerken tot je maximale AOW-leeftijd bijna altijd de meest rationele optie. Maar een spreadsheet rekent niet met energie, gezondheid en de kwaliteit van je vrije jaren. Pensioen Logica legt daarom naast het financiële plaatje ook altijd de tijdkosten op tafel.',
  },
  {
    question: 'Hoe werkt het indicatieve rekenmodel op deze pagina?',
    answer:
      'De calculator rekent 100% lokaal in je browser met vereenvoudigde aannames (zoals een indicatieve AOW-leeftijd, gewenst netto maandbudget, eventueel parttime inkomen en een optionele RVU-tegemoetkoming). Zo zie je snel de ordegrootte van een overbruggingskloof én hoeveel extra vrije dagen je wint vóór je 75e.',
  },
  {
    question: 'Worden mijn ingevulde gegevens opgeslagen of verstuurd?',
    answer:
      'Nee. Er is geen account nodig en niets van wat je invult in de calculator wordt verstuurd naar een server, database of advertentienetwerk. Alles draait volledig lokaal op jouw eigen apparaat.',
  },
];
