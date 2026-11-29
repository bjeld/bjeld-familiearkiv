import type { Citation, HistDate } from './types';
import { P, cite } from './people';

export interface OpenQuestion {
  id: string;
  question: string;
  context: string;
  personIds: string[];
  citations: Citation[];
}

export const openQuestions: OpenQuestion[] = [
  { id: 'q1', question: 'Er Sigurd fra Viby den samme som bibliotekaren født 1918?', context: 'Ingen dokumenteret Viby-forbindelse for bibliotekaren. 27 Viby-adressebøger 1920–1959 gav ingen Bjeld-post, men gennemgangen har huller (1933–34, 1935–36 og dele af 1949–58). Familiens egne papirer (breve og kalenderblade 1969–70) nævner en Sigurd, der får omtale i Biblioteksbladet – et spor, ikke et bevis for identiteten.', personIds: [P.sigurdViby, P.sigurd], citations: [cite('arkiv-2719910')] },
  { id: 'q2', question: 'Hvem er bibliotekarens eventuelle børn og øvrige efterkommere?', context: 'Ingen børn af Sigurd og Vibeke er verificeret. Der er ikke oprettet børn ud fra navnelighed.', personIds: [P.sigurd, P.vibeke], citations: [] },
  { id: 'q3', question: 'Hvem var Hans Peter Emil Hansens forældre?', context: 'Dødsindførslen 1917 nævner faderen som snedker Jens Hansen; fødselsindførslen 1853 har ikke fået en sikker transskription af forældrenes fulde navne.', personIds: [P.emil], citations: [cite('ra-svendborg-vorfrue-1853', 'side 43, nr. 29'), cite('ra-svendborg-vorfrue-1917', 'side 81')] },
  { id: 'q4', question: 'Hvem var Petrine Frederikke Christiansens forældre?', context: 'Fødslen 30. maj 1854 i Tebstrup kendes kun fra et kommunalt register.', personIds: [P.petrine], citations: [cite('svendborg-register-1903')] },
  { id: 'q5', question: 'Hvornår døde Petrine, og hvornår fandt Emils to vielser sted?', context: 'Petrine var død før 22. februar 1917. Ingen af vielsesdatoerne er fundet.', personIds: [P.petrine, P.emil, P.annaSofie], citations: [cite('ra-svendborg-vorfrue-1917', 'side 81')] },
  { id: 'q6', question: 'Hvem var Anna Sofie Christiansen?', context: 'Kun kendt som efterlevende hustru i 1917.', personIds: [P.annaSofie], citations: [cite('ra-svendborg-vorfrue-1917', 'side 81')] },
  { id: 'q7', question: 'Hvem var Jens Kristen Alfreds mor?', context: 'Registeret 1893 angiver kun faderen H. P. E. Hansen.', personIds: [P.jens], citations: [cite('svendborg-register-1893')] },
  { id: 'q8', question: 'Kan Roma og Jens verificeres i fødselskirkebøger?', context: 'Begge kendes kun fra indbyggerregisteret 1893.', personIds: [P.roma, P.jens], citations: [cite('svendborg-register-1893')] },
  { id: 'q9', question: 'Hvad er navnebevisernes præcise datoer, og hvorfor valgte familien navnet Bjeld?', context: 'Hilmar og Emilie: 4. maj 1907. Rikard: foreløbigt 4. maj 1905. Svend: kræver kontrol. Svendborg Byfogeds navneforandringsmateriale er katalogiseret, men var ikke digitalt tilgængeligt – sporet er ikke fuldt undersøgt.', personIds: [P.hilmar, P.emilie, P.svend, P.rikard], citations: [cite('ra-svendborg-vorfrue-1884', 'side 82, nr. 23')] },
  { id: 'q10', question: 'Hvilken lærer Neisig var gift med Emilie?', context: 'Asger I. Neisig er kun en kandidat.', personIds: [P.emilie, P.neisig], citations: [cite('seminariebiografi', 'side 162')] },
  { id: 'q11', question: 'Hvem var Christian Jessen Juhl og Helene Kamilla Knudsens aner og øvrige børn?', context: 'Spor: “C. Juhl, murersvend” (Kolding Vejviser 1887) og “Christian Jensen Juhl” (handelsregister 1891). Jessen/Jensen er ikke normaliseret.', personIds: [P.christianJuhl, P.helene], citations: [cite('kolding-vejviser-1887'), cite('handelsregister-1891')] },
  { id: 'q12', question: 'Hvilke yderligere Ingwersen- og Hald-relationer kan kirkebogsverificeres?', context: 'Kun forældreparret til Vibeke er kirkebogsdokumenteret; resten bygger på trykte slægtshistorier.', personIds: [P.peter1887, P.johanneHald, P.vilhelm1861, P.andreasHald], citations: [cite('lorenzen-1942'), cite('glud')] },
  { id: 'q13', question: 'Hvem skrev brevene og kalenderbladene 1969–70 i familiens egne papirer?', context: 'Brevene er underskrevet “Far”; kalenderbladet er skrevet af en forælder til en Sigurd. Det kan være Hilmar eller Inger. Håndskrifterne er ikke sammenlignet, og aflæsningen bygger på ét foto.', personIds: [P.hilmar, P.inger, P.sigurd], citations: [cite('privat-breve-1969-70')] },
];

/** Personer i den afviste Juhl/Birch-gren. De indgår ikke i stamtræets graf. */
export interface RejectedPerson {
  id: string;
  name: string;
  birth?: HistDate;
  death?: HistDate;
  role: string;
}

export interface RejectedConfusion {
  id: string;
  title: string;
  summary: string;
  whyRejected: string[];
  relatedPersonId: string;
  people: RejectedPerson[];
  citations: Citation[];
  caveat: string;
}

const d = (year: number, month: number, day: number): HistDate => ({ precision: 'exact', year, month, day });

export const rejectedConfusions: RejectedConfusion[] = [
  {
    id: 'rej-inger-1883',
    title: 'Navnefællen Inger Kristine Juhl, født 5. juli 1883',
    summary:
      'Borgerligt viet i Kolding 9. juli 1925 med Jens Peter Larsen, født 16. maj 1880. Bruden står som ugift i den originale indførsel. Hun er en anden person end Hilmars hustru, der er født 19. oktober 1890 og gift 1915.',
    whyRejected: [
      'Forskellig fødselsdato: 5. juli 1883 mod 19. oktober 1890 (original kirkebog).',
      'Står som ugift ved vielsen i 1925 – Hilmars hustru blev gift i Holmens Kirke i 1915.',
      'Forskellige forældre: Hilmars hustru er datter af murer Christian Jessen Juhl og Helene Kamilla Knudsen.',
    ],
    relatedPersonId: P.inger,
    people: [
      { id: 'afvist-inger-kristine-juhl-1883', name: 'Inger Kristine Juhl', birth: d(1883, 7, 5), role: 'Navnefællen (person-ID I87973 i det private træ)' },
      { id: 'afvist-jens-peter-larsen-1880', name: 'Jens Peter Larsen', birth: d(1880, 5, 16), role: 'Navnefællens ægtefælle, viet 9. juli 1925' },
      { id: 'afvist-andreas-pedersen-juhl-1844', name: 'Andreas Pedersen Juhl', birth: d(1844, 1, 29), role: 'Far ifølge privat træ' },
      { id: 'afvist-lise-karentine-birch-1847', name: 'Lise/Llise Karentine Birch', birth: d(1847, 6, 11), death: d(1903, 10, 21), role: 'Mor ifølge privat træ' },
      { id: 'afvist-johan-christian-birch', name: 'Johan Christian Birch', role: 'Birchs far ifølge privat træ' },
      { id: 'afvist-ane-marie-jensen', name: 'Ane Marie Jensen', role: 'Birchs mor ifølge privat træ' },
      { id: 'afvist-johannes-christensen-juhl-1800', name: 'Johannes Christensen Juhl', birth: d(1800, 6, 2), death: d(1866, 12, 5), role: 'Andreas’ far ifølge privat træ; viet 7. december 1837 i Haderslev Vor Frue' },
      { id: 'afvist-anna-sophia-petersen-1808', name: 'Anna Sophia Petersen', birth: d(1808, 9, 24), death: d(1849, 12, 10), role: 'Andreas’ mor ifølge privat træ' },
      { id: 'afvist-niss-christensen-juhl-1765', name: 'Niss Christensen Juhl', birth: d(1765, 11, 30), death: d(1835, 4, 19), role: 'Johannes’ far ifølge privat træ; viet 29. marts 1799 i Hjerndrup' },
      { id: 'afvist-inger-kirstine-petersen-1777', name: 'Inger Kirstine Petersen', birth: d(1777, 1, 17), death: d(1845, 4, 30), role: 'Johannes’ mor ifølge privat træ' },
      { id: 'afvist-johanne-sophie-juhl-1875', name: 'Johanne Sophie', birth: d(1875, 4, 20), role: 'Søskende ifølge privat træ' },
      { id: 'afvist-johannes-severin-juhl-1876', name: 'Johannes Severin', birth: d(1876, 10, 21), role: 'Søskende ifølge privat træ' },
      { id: 'afvist-andreas-juhl-1877', name: 'Andreas', birth: d(1877, 12, 28), role: 'Søskende ifølge privat træ' },
      { id: 'afvist-sophus-soeren-juhl-1880', name: 'Sophus Søren', birth: d(1880, 6, 29), role: 'Søskende ifølge privat træ' },
      { id: 'afvist-nis-georg-juhl-1881', name: 'Nis Georg', birth: d(1881, 6, 10), role: 'Søskende ifølge privat træ' },
      { id: 'afvist-hans-valdemar-juhl-1882', name: 'Hans Valdemar', birth: d(1882, 6, 19), role: 'Søskende ifølge privat træ' },
      { id: 'afvist-olga-sigismunda-juhl-1884', name: 'Olga Sigismunda', birth: d(1884, 8, 1), role: 'Søskende ifølge privat træ' },
      { id: 'afvist-otto-sigismund-juhl-1887', name: 'Otto Sigismund', birth: d(1887, 4, 5), role: 'Søskende ifølge privat træ' },
      { id: 'afvist-ebba-constance-juhl-1889', name: 'Ebba Constance', birth: d(1889, 6, 15), role: 'Søskende ifølge privat træ' },
      { id: 'afvist-elise-sophie-juhl', name: 'Elise Sophie', birth: { precision: 'unknown' }, role: 'Søskende ifølge privat træ' },
    ],
    citations: [
      cite('ra-kolding-aegteskabsbog-1925', 'side 14'),
      cite('olhus-I87965'),
      cite('olhus-I84567'),
      cite('olhus-I80334'),
      cite('krarup-1946', undefined, 'Omtaler navnefællen, Larsen og sønnen Børge, født 23. juli 1925. Supplerende kontrolmateriale.'),
    ],
    caveat:
      'Ane- og søskendeoplysningerne stammer fra private slægtstræer og er ikke kirkebogsverificeret i undersøgelsen. Grenen må ikke optræde som bibliotekarens aner.',
  },
];

export interface Correction {
  id: string;
  personId: string;
  wrong: string;
  right: string;
  basis: string;
  citations: Citation[];
}

/** Rettelser til tidligere aflæsninger, som skal bevares. */
export const corrections: Correction[] = [
  { id: 'cor-inger-dato', personId: P.inger, wrong: '7. oktober 1890', right: '19. oktober 1890', basis: 'Fejlaflæsning af fødselsdatoen rettet efter den originale fødselsindførsel.', citations: [cite('ra-kolding-nikolaj-1890', 'side 203, nr. 130')] },
  { id: 'cor-inger-mor', personId: P.helene, wrong: 'Mette Kamilla', right: 'Helene Kamilla', basis: 'Tidligere arbejdsaflæsning af moderens fornavn rettet efter den originale fødselsindførsel.', citations: [cite('ra-kolding-nikolaj-1890', 'side 203, nr. 130')] },
  { id: 'cor-emilie-aar', personId: P.emilie, wrong: '1886 (kommunalt register)', right: '22. december 1885', basis: 'Den originale kirkebog har forrang; dåben fandt sted 24. marts 1886.', citations: [cite('ra-svendborg-vorfrue-1885', 'side 257, nr. 71')] },
  { id: 'cor-solbakkevej', personId: P.sigurd, wrong: 'Solbakkevej 3', right: 'Solbakkevej 53', basis: 'OCR-fejlaflæsning rettet.', citations: [cite('ssa-1953-1954'), cite('ssa-1954-1955')] },
];

export type LeadKind = 'arkivspor' | 'negativt fund' | 'adgangsproblem' | 'misvisende fund' | 'trukket tilbage';

export interface ResearchLead {
  id: string;
  kind: LeadKind;
  title: string;
  body: string[];
  personIds: string[];
  citations: Citation[];
}

export const researchLeads: ResearchLead[] = [
  {
    id: 'lead-kristian',
    kind: 'arkivspor',
    title: 'Kristian Bjeld – Fredericia Stadsarkiv A1932',
    body: [
      'Samlingen indeholder skitser, fotoalbums og løse fotos. Sigurd nævnes i katalogets emneord.',
      'Der er ikke dokumenteret noget familieforhold mellem Kristian og Sigurd. Kristian er derfor ikke indsat som barn, bror eller anden slægtning.',
    ],
    personIds: [P.sigurd],
    citations: [cite('arkiv-1352292')],
  },
  {
    id: 'lead-a334',
    kind: 'arkivspor',
    title: 'Sigurds personarkiv – Fredericia A334',
    body: ['Kataloget nævner blandt andet tekst om jul i biblioteksgården og lejlighedssange.', 'Kun kataloget er læst, ikke selve arkivmaterialet.'],
    personIds: [P.sigurd],
    citations: [cite('arkiv-1350779')],
  },
  {
    id: 'lead-interview',
    kind: 'arkivspor',
    title: 'Interview om tegnearbejde – Silkeborg Avis 3. marts 1956',
    body: ['Arkivhenvisning U3691. Selve artiklen er endnu ikke læst.'],
    personIds: [P.sigurd],
    citations: [cite('arkiv-4328971')],
  },
  {
    id: 'lead-portraet-b27854',
    kind: 'arkivspor',
    title: 'Yderligere Sigurd-portræt – Silkeborg Arkiv B27854',
    body: ['Endnu et portræt fra 1956. Ikke gengivet her.'],
    personIds: [P.sigurd],
    citations: [cite('arkiv-6720533')],
  },
  {
    id: 'lead-laegdsrulle',
    kind: 'arkivspor',
    title: 'Lægdsrullespor – København 1939 L',
    body: [
      'Registerpost “Sigurd Bjeld”, nummer L-5-1536.',
      'Den tilhørende landrulle er identificeret som pakke 837, 1939 L, 5. lægd, nr. 1–1957, men materialet var kun tilbudt til læsesalsbestilling.',
      'Registerposten alene dokumenterer ikke fødselsdato eller Viby-tilknytning.',
    ],
    personIds: [P.sigurd, P.sigurdViby],
    citations: [cite('laegdsrulle-1939', 'L-5-1536')],
  },
  {
    id: 'lead-roeddinggade-1921',
    kind: 'negativt fund',
    title: 'Røddinggade 9 i folketællingen 1921',
    body: [
      'Ejendommens folketælling er gennemgået uden Bjeld-husstand.',
      'Det dokumenterer ikke i sig selv, hvor familien flyttede hen. Ingers tjenestekilde giver derimod et konkret Fredericia-spor fra 1. februar 1921.',
    ],
    personIds: [P.hilmar, P.inger, P.sigurd],
    citations: [cite('ft-1921-roeddinggade-1'), cite('ft-1921-roeddinggade-2'), cite('ft-1921-roeddinggade-3'), cite('pt-aarbog-1958')],
  },
  {
    id: 'lead-viby-adressebøger',
    kind: 'negativt fund',
    title: 'Viby-adressebøger 1920–1959: ingen Bjeld-post',
    body: [
      '27 fuldtekstsøgte årgange gav ingen Bjeld-post: 1920–21, 1921–22, 1922–23, 1923–24, 1924–25, 1925–26, 1926–27, 1927–28, 1928–29, 1929–30, 1930–31, 1931–32, 1932–33, 1934–35, 1936–37, 1937–38, 1938–39, 1939–40, 1940–41, 1941–42, 1942–43, 1943–44, 1944–45, 1946–47, 1947–48, 1948–49 og 1958–59.',
      'Negative OCR-søgninger er ikke bevis for, at en person aldrig boede i området.',
      'Resterende væsentlige huller: 1933–34, 1935–36 og dele af 1949–58.',
    ],
    personIds: [P.sigurdViby],
    citations: [
      cite('viby-vejviser-940150'), cite('viby-vejviser-940151'), cite('viby-vejviser-940126'), cite('viby-vejviser-954986'),
      cite('viby-vejviser-954987'), cite('viby-vejviser-954988'), cite('viby-vejviser-940155'), cite('arkiv-2719910'),
    ],
  },
  {
    id: 'lead-telefon-1961',
    kind: 'trukket tilbage',
    title: 'Telefonhåndbog 1961 (Viby)',
    body: ['Et tidligere spor om en særskilt telefonhåndbog fra 1961 er trukket tilbage som udokumenteret.'],
    personIds: [P.sigurdViby],
    citations: [],
  },
  {
    id: 'lead-oestjydsk',
    kind: 'misvisende fund',
    title: 'Østjydsk Hjemstavn 1959 – et misvisende Viby-søgeresultat',
    body: [
      'Bindet indeholder både en artikel om Viby af Jens Juul og en separat tegning af Linå Kirke af Sigurd Bjeld (side 107).',
      'At bidragene står i samme bind, dokumenterer ingen personlig Viby-forbindelse.',
    ],
    personIds: [P.sigurd, P.sigurdViby],
    citations: [cite('oestjydsk-hjemstavn-1959', 'side 107')],
  },
  {
    id: 'lead-juhl-1894',
    kind: 'negativt fund',
    title: 'Kolding Vejviser 1894 – ingen sikker registrering af Christian Jessen Juhl',
    body: ['Et negativt adressebogsfund – ikke bevis for flytning eller død.'],
    personIds: [P.christianJuhl],
    citations: [cite('kolding-vejviser-1894')],
  },
  {
    id: 'lead-adgang',
    kind: 'adgangsproblem',
    title: 'Danish Family Search og Københavns registerblade',
    body: [
      'Danish Family Search gav fejl, og Københavns registerblade gav adgangsfejl ved nogle forsøg.',
      'Registreret som adgangsproblemer – ikke som “ingen fund”.',
    ],
    personIds: [P.sigurd, P.hilmar, P.inger],
    citations: [],
  },
  {
    id: 'lead-byfoged',
    kind: 'adgangsproblem',
    title: 'Svendborg Byfogeds navneforandringsmateriale',
    body: ['Materialet er katalogiseret, men var ikke digitalt tilgængeligt. Sporet er ikke fuldt undersøgt.'],
    personIds: [P.hilmar, P.emilie, P.svend, P.rikard],
    citations: [],
  },
];
