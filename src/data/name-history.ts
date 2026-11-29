import type { Citation, EvidenceStatus, HistDate } from './types';
import { P, cite } from './people';

/**
 * Navnet Bjeld. Familiens egne oplysninger har dokumentationsstatus som resten af arkivet.
 * Den historiske baggrund bygger på faglitteratur og beskriver forholdene generelt –
 * den dokumenterer ikke, hvorfor netop denne familie valgte navnet.
 */

export type NameEntryKind = 'familie' | 'baggrund';

export interface NameTimelineEntry {
  id: string;
  kind: NameEntryKind;
  date: HistDate;
  title: string;
  body: string;
  personIds: string[];
  /** Kun for familieoplysninger. */
  status?: EvidenceStatus;
  citations: Citation[];
}

const svendborgFoedsel = (locator: string, src: string) => cite(src, locator);
const pedersen = cite('pedersen-navnelov-2001');

export const nameTimeline: NameTimelineEntry[] = [
  {
    id: 'nt-aeldre-boern', kind: 'familie', date: { precision: 'between', year: 1878, toYear: 1882 },
    title: 'Jens Christian Alfred, Benny og tvillingerne Elna og Roma fødes som Hansen',
    body: 'De fire ældste dokumenterede børn er født med efternavnet Hansen. Der er ikke fundet dokumentation for, at nogen af dem senere fik navnet Bjeld. Elna døde som spæd i 1883, og Benny var i 1903 gift med en Hansen.',
    personIds: [P.jens, P.benny, P.elna, P.roma], status: 'kirkebog',
    citations: [svendborgFoedsel('side 30, nr. 80', 'ra-svendborg-vorfrue-1878'), svendborgFoedsel('side 196, nr. 3', 'ra-svendborg-vorfrue-1880'), svendborgFoedsel('side 226, nr. 80–81', 'ra-svendborg-vorfrue-1882')],
  },
  {
    id: 'nt-hilmar-1884', kind: 'familie', date: { precision: 'exact', year: 1884, month: 5, day: 1 },
    title: 'Hilmar fødes som Hilmar Hansen',
    body: 'Fødselsindførslen har fornavnene og faderens patronymiske efternavn Hansen – endnu ikke Bjeld.',
    personIds: [P.hilmar], status: 'kirkebog', citations: [svendborgFoedsel('side 82, nr. 23', 'ra-svendborg-vorfrue-1884')],
  },
  {
    id: 'nt-boern', kind: 'familie', date: { precision: 'between', year: 1885, toYear: 1890 },
    title: 'Emilie, Svend og Rikard fødes som Hansen',
    body: 'Alle tre er født med efternavnet Hansen. Bjeld er senere tilføjet i marginen ved deres fødselsindførsler.',
    personIds: [P.emilie, P.svend, P.rikard], status: 'kirkebog',
    citations: [
      svendborgFoedsel('side 257, nr. 71', 'ra-svendborg-vorfrue-1885'),
      svendborgFoedsel('side 283, nr. 28', 'ra-svendborg-vorfrue-1888'),
      svendborgFoedsel('side 143, nr. 24', 'ra-svendborg-vorfrue-1890'),
    ],
  },
  {
    id: 'nt-navnebog-1902', kind: 'baggrund', date: { precision: 'year', year: 1902 },
    title: 'En liste over godkendte nye efternavne trykkes',
    body: 'Efter opfordring fra justitsminister Goos i 1901 udarbejdede Steenstrup og Dahlerup en liste over navne, der kunne antages som nye slægtsnavne. Den blev trykt i 1902.',
    personIds: [], citations: [pedersen],
  },
  {
    id: 'nt-1903', kind: 'baggrund', date: { precision: 'year', year: 1903 },
    title: 'Ca. 16.700 navne frigives mod et gebyr på 4 kr.',
    body: 'Fra 1903 kunne man få et af de godkendte navne ved et navnebevis. Beviset blev udstedt af borgmestre samt by- og herredsfogeder – i København af overpræsidenten. Før da krævede et nyt efternavn en kongelig bevilling.',
    personIds: [], citations: [pedersen],
  },
  {
    id: 'nt-lov-1904', kind: 'baggrund', date: { precision: 'exact', year: 1904, month: 4, day: 22 },
    title: 'Lov om Navneforandring',
    body: 'Loven gav større frihed til at vælge et nyt efternavn, så længe navnet ikke var forbeholdt andre. Den var tænkt som en overgangsordning, der skulle få de mange -sen-navne “betydeligt decimeret”. Loven trådte i kraft 1. juli 1904, men det frie navnevalg kunne først bruges fra 1. juli 1906.',
    personIds: [], citations: [pedersen, cite('lex-personnavn')],
  },
  {
    id: 'nt-rikard-1905', kind: 'familie', date: { precision: 'exact', year: 1905, month: 5, day: 4 },
    title: 'Rikard: marginalnote om navnebevis (foreløbig aflæsning)',
    body: 'Datoen ser foreløbigt ud til at være 4. maj 1905 – to år før søskendenes. Den er ikke harmoniseret og kræver kontrol.',
    personIds: [P.rikard], status: 'uafklaret', citations: [svendborgFoedsel('side 143, nr. 24', 'ra-svendborg-vorfrue-1890')],
  },
  {
    id: 'nt-navnebevis-1907', kind: 'familie', date: { precision: 'exact', year: 1907, month: 5, day: 4 },
    title: 'Hilmar og Emilie får navnet Bjeld ved navnebevis',
    body: 'Marginalnoter i deres fødselsindførsler henviser til navnebevis fra Svendborg Byfogedkontor dateret 4. maj 1907.',
    personIds: [P.hilmar, P.emilie], status: 'kirkebog',
    citations: [svendborgFoedsel('side 82, nr. 23', 'ra-svendborg-vorfrue-1884'), svendborgFoedsel('side 257, nr. 71', 'ra-svendborg-vorfrue-1885')],
  },
  {
    id: 'nt-1907-tal', kind: 'baggrund', date: { precision: 'year', year: 1907 },
    title: 'Ca. 740 navnebeviser i hele landet',
    body: 'Interessen var ifølge litteraturen “meget begrænset”: i de første ti år blev der udstedt omkring 6.000 navnebeviser til ca. 20.000 personer.',
    personIds: [], citations: [pedersen],
  },
  {
    id: 'nt-emil-1917', kind: 'familie', date: { precision: 'exact', year: 1917, month: 2, day: 22 },
    title: 'Faderen dør som Hans Peter Emil Hansen',
    body: 'Fotografen selv beholdt navnet Hansen – ligesom hans bror, fotograf Preben Jens Andreas Hansen, og dennes børn i Nyborg. Navneskiftet omfattede altså børnene, ikke – så vidt det er dokumenteret – faderen.',
    personIds: [P.emil], status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1917', 'side 81, nederste indførsel')],
  },
  {
    id: 'nt-sigurd-1918', kind: 'familie', date: { precision: 'exact', year: 1918, month: 6, day: 21 },
    title: 'Sigurd fødes som Sigurd Bjeld',
    body: 'Den næste generation bærer navnet fra fødslen.',
    personIds: [P.sigurd], status: 'kirkebog', citations: [cite('ra-kristkirken-1918', 'side 33')],
  },
];

export interface NameBearer {
  personId: string;
  bjeld: string;
  status: EvidenceStatus;
  citations: Citation[];
}

/** Hvem i kandidatgrenen er dokumenteret med navnet Bjeld? */
export const nameBearers: NameBearer[] = [
  { personId: P.emil, bjeld: 'Nej – døde som Hansen 1917', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1917', 'side 81')] },
  { personId: P.jens, bjeld: 'Ikke dokumenteret', status: 'uafklaret', citations: [cite('ra-svendborg-vorfrue-1878', 'side 30, nr. 80'), cite('svendborg-register-1893', 'trykt side 163, PDF-side 8')] },
  { personId: P.benny, bjeld: 'Ikke dokumenteret', status: 'uafklaret', citations: [cite('ra-svendborg-vorfrue-1880', 'side 196, nr. 3'), cite('svendborg-register-1903', 'PDF-side 16')] },
  { personId: P.elna, bjeld: 'Nej – døde som Hansen 1883', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1883-doede', 'side 103, nr. 5')] },
  { personId: P.roma, bjeld: 'Ikke dokumenteret', status: 'uafklaret', citations: [cite('ra-svendborg-vorfrue-1882', 'side 226, nr. 81'), cite('svendborg-register-1893', 'trykt side 163, PDF-side 8')] },
  { personId: P.hilmar, bjeld: 'Ja – navnebevis 4. maj 1907', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1884', 'side 82, nr. 23')] },
  { personId: P.emilie, bjeld: 'Ja – navnebevis 4. maj 1907', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1885', 'side 257, nr. 71')] },
  { personId: P.svend, bjeld: 'Ja – senere tilføjet; dato kræver kontrol', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1888', 'side 283, nr. 28')] },
  { personId: P.rikard, bjeld: 'Ja – foreløbig aflæst 4. maj 1905', status: 'uafklaret', citations: [cite('ra-svendborg-vorfrue-1890', 'side 143, nr. 24')] },
  { personId: P.sigurd, bjeld: 'Ja – fra fødslen 1918', status: 'kirkebog', citations: [cite('ra-kristkirken-1918', 'side 33')] },
];

export interface MeaningNote {
  id: string;
  title: string;
  body: string;
  citations: Citation[];
}

/** Hvad betyder navnet? Kun forbehold og spor – ingen dokumenteret forklaring. */
export const meaningNotes: MeaningNote[] = [
  {
    id: 'mn-ukendt',
    title: 'Betydningen er ikke kendt',
    body: 'Hverken undersøgelsen eller de opslag, der er gjort til denne side, har fundet en dokumenteret forklaring på, hvad “Bjeld” betyder, eller hvor ordet kommer fra. Navneguiden angiver, at betydningen er ukendt, og beskriver navnet som sjældent.',
    citations: [cite('navneguiden-bjeld')],
  },
  {
    id: 'mn-bjelde',
    title: 'Forslag til det beslægtede navn Bjelde – ikke dokumenteret',
    body: 'Kommercielle slægtssider foreslår gammelnordiske forklaringer på navnet Bjelde (fx et ord for “brøle/buldre” eller for “klokke”). Forslagene har ingen kildehenvisninger og handler ikke nødvendigvis om Bjeld. De er derfor ikke brugt som forklaring her.',
    citations: [cite('ancestry-bjelde'), cite('myheritage-bjelde')],
  },
  {
    id: 'mn-stednavn',
    title: 'Intet stednavn “Bjeld” fundet ved en hurtig søgning',
    body: 'En søgning efter et dansk sted, en gård eller en bakke med navnet Bjeld gav intet resultat. Det er et negativt søgeresultat – ikke bevis for, at et sådant sted ikke findes. Danmarks Stednavne og Trap Danmark er ikke gennemgået systematisk.',
    citations: [],
  },
  {
    id: 'mn-liste',
    title: 'Kom navnet fra den godkendte navneliste?',
    body: 'Hvis Rikards dato 1905 holder, ligger navnevalget før 1. juli 1906, hvor lovens frie navnevalg blev taget i brug. På det tidspunkt kunne man få et navnebevis på navne fra den godkendte liste fra 1902. Om Bjeld står på listen, er ikke undersøgt – det er et spor, ikke en konklusion.',
    citations: [pedersen],
  },
];

export const nameOpenQuestions: string[] = [
  'Hvorfor valgte familien netop navnet Bjeld? Ingen kilde forklarer valget.',
  'Svendborg Byfogeds navneforandringsmateriale er katalogiseret, men var ikke digitalt tilgængeligt. Det kan indeholde selve ansøgningen og navnebeviset.',
  'Står “Bjeld” på listen over godkendte navne fra 1902? Listen er ikke gennemgået.',
  'Er Rikards marginalnote 4. maj 1905 aflæst rigtigt, og hvorfor afviger den fra søskendenes 1907?',
  'Hvornår fik Svend navnet? Marginalnotens dato kræver kontrol.',
  'Tog Jens Christian Alfred, Benny og Roma også navnet Bjeld? Det er ikke dokumenteret.',
];
