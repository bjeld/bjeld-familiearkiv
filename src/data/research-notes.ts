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
  { id: 'q1', question: 'Er Sigurd fra Viby den samme som bibliotekaren født 1918?', context: 'Ingen dokumenteret Viby-forbindelse for bibliotekaren. 27 Viby-adressebøger 1920–1959 gav ingen Bjeld-post, men gennemgangen har huller (1933–34, 1935–36 og dele af 1949–58). Viby-telefonbøger 1959–1976 og lokale vejvisere 1978–1996 er også negative, og Sigurds skoleårsskrifter 1929–1938 placerer familien i Fredericia Kommune. Bibliotekarens bopæle 1940–1964 er nu afgrænset til Fredericia, Nyborg, Svendborg, Silkeborg og igen Fredericia uden et kendt Viby-ophold. Familiens egne papirer (breve og kalenderblade 1969–70) nævner en Sigurd, der får omtale i Biblioteksbladet – et spor, ikke et bevis for identiteten.', personIds: [P.sigurdViby, P.sigurd], citations: [cite('arkiv-2719910'), cite('viby-telefonboeger-1959-1976'), cite('viby-vejvisere-1978-1996'), cite('bibliotekarbiografi-1963', 'side 31'), cite('kraks-1964-fredericia')] },
  { id: 'q2', question: 'Hvem er bibliotekarens efterkommere?', context: 'Efterkommere af Sigurd og Vibeke vises bevidst ikke, fordi de kan være nulevende. Der er ikke oprettet nogen ud fra navnelighed eller erhvervsregistre.', personIds: [P.sigurd, P.vibeke], citations: [] },
  { id: 'q3', question: 'Hvad ved vi om Emils forældre, Jens Peter Hansen og Andrine Hansine Knudsen?', context: 'Navnene er nu læst i Emils fødselsindførsel 1853 og bekræftet af broderen Prebens fødsel 1868 og vielse 1893. Deres egne fødsler, vielse og dødsfald er ikke fundet. Andrine er født omkring 1832; en registerkandidat med datoen 5. februar 1832 er ikke bekræftet. Jens Peter var i live 26. april 1893.', personIds: [P.jensPeter, P.andrine, P.emil], citations: [cite('ra-svendborg-vorfrue-1853', 'side 43, nr. 29'), cite('ra-svendborg-vorfrue-1868', 'side 32, nr. 57'), cite('ra-svendborg-nikolaj-1893', 'side 175, nr. 5')] },
  { id: 'q4', question: 'Kan Petrines forældre bekræftes yderligere?', context: 'Petrines fødsel 30. maj 1854 er fundet i Ovsted med forældrene gårdbruger Christen Christensen og Karen Kirstine Hansen i Tebstrup. Identifikationen med fotografens hustru bygger på et præcist match med indbyggerregisteret 1903; vielsen med Emil vil kunne bekræfte den. Forældrenes egen vielse er ikke fundet i Ovsted 1846–1857.', personIds: [P.petrine, P.christenC, P.karenKirstine], citations: [cite('ra-ovsted-1854', 'side 72, nr. 14'), cite('svendborg-register-1903')] },
  { id: 'q5', question: 'Hvornår døde Petrine, og hvornår fandt Emils to vielser sted?', context: 'Petrine var død før 22. februar 1917. Ingen af vielsesdatoerne er fundet.', personIds: [P.petrine, P.emil, P.annaSofie], citations: [cite('ra-svendborg-vorfrue-1917', 'side 81')] },
  { id: 'q6', question: 'Hvem var Anna Sofie Christiansen?', context: 'Kun kendt som efterlevende hustru i 1917.', personIds: [P.annaSofie], citations: [cite('ra-svendborg-vorfrue-1917', 'side 81')] },
  { id: 'q7', question: 'Hvad blev der af Jens Christian Alfred, Benny og Roma?', context: 'Alle tre er kirkebogsdokumenteret ved fødslen og kendes fra indbyggerregisteret 1893. Benny var gift med Johannes Emil Hansen i 1903, men vielsen er ikke fundet. De øvriges videre liv, eventuelle ægteskaber og død er ikke undersøgt.', personIds: [P.jens, P.benny, P.roma], citations: [cite('svendborg-register-1893', 'trykt side 163, PDF-side 8'), cite('svendborg-register-1903', 'PDF-side 16')] },
  { id: 'q8', question: 'Er børneflokken komplet?', context: 'Otte børn er dokumenteret i originale fødselsindførsler fra 1878 til 1890: Jens Christian Alfred, Benny, tvillingerne Elna og Roma, Hilmar, Emilie, Svend og Rikard. Elnas fund viser, at indbyggerregistre alene ikke giver en komplet børneflok. Listen er ikke erklæret udtømmende.', personIds: [P.emil, P.petrine], citations: [cite('ra-svendborg-vorfrue-1878', 'side 30, nr. 80'), cite('ra-svendborg-vorfrue-1880', 'side 196, nr. 3'), cite('ra-svendborg-vorfrue-1882', 'side 226, nr. 80–81')] },
  { id: 'q9', question: 'Hvad er navnebevisernes præcise datoer, og hvorfor valgte familien navnet Bjeld?', context: 'Hilmar og Emilie: 4. maj 1907. Rikard: foreløbigt 4. maj 1905. Svend: kræver kontrol. Svendborg Byfogeds navneforandringsmateriale er katalogiseret, men var ikke digitalt tilgængeligt – sporet er ikke fuldt undersøgt.', personIds: [P.hilmar, P.emilie, P.svend, P.rikard], citations: [cite('ra-svendborg-vorfrue-1884', 'side 82, nr. 23')] },
  { id: 'q10', question: 'Kan det bekræftes, at Emilies lærer Neisig var Asger I. Neisig?', context: 'Silkeborg Seminariums dimittendfortegnelse fører både Asger I. Neisig fra Brønderslev, bosat i Nakskov, og Emilie som gift med “lærer Neisig, Nakskov”. Asgers biografi (født 31. maj 1892, læreruddannet 1915, i Nakskov fra 1919) og vejviseren 1923–24 passer. Han er derfor meget sandsynlig ægtefælle, men en original vielse eller samtidig bekendtgørelse med begge fulde navne mangler.', personIds: [P.emilie, P.neisig], citations: [cite('seminariebiografi', 'side 161–162'), cite('danske-byer-maribo', 'side 129'), cite('lf-vejviser-1923', 'Nakskov, side 88')] },
  { id: 'q11', question: 'Hvem var Christian Jensen Juhls forfædre?', context: 'Christians fødsel 1862 på Nagbøl Mark og vielsen i Føns 1886 er nu originalbekræftet. Faderen Jens Clausen Juhl blev født uden for ægteskab i Sønder Stenderup 1821 af Gunder Christensdatter med Claus Juhl som udlagt far – herfra kommer navnet Juhl. Inger Magdalene Benjaminsdatters fødsel og forældre er ikke fundet, og en privat vielsesdato 1845 er ikke bekræftet. Eline Camillas mors efternavn er endnu ikke tydet.', personIds: [P.christianJuhl, P.jensClausen, P.ingerMagdalene, P.gunder, P.marenMargrethe], citations: [cite('ra-skanderup-1862', 'nr. 5'), cite('ra-soender-stenderup-1821', 'nr. 16'), cite('ra-foens-viede-1886', 'side 158, nr. 4')] },
  { id: 'q12', question: 'Hvilke yderligere Ingwersen- og Hald-relationer kan kirkebogsverificeres?', context: 'Kun forældreparret til Vibeke er kirkebogsdokumenteret; resten bygger på trykte slægtshistorier.', personIds: [P.peter1887, P.johanneHald, P.vilhelm1861, P.andreasHald], citations: [cite('lorenzen-1942'), cite('glud')] },
  { id: 'q13', question: 'Hvem skrev brevene og kalenderbladene 1969–70 i familiens egne papirer?', context: 'Brevene er underskrevet “Far”; kalenderbladet er skrevet af en forælder til en Sigurd. Det kan være Hilmar eller Inger. Håndskrifterne er ikke sammenlignet, og aflæsningen bygger på ét foto.', personIds: [P.hilmar, P.inger, P.sigurd], citations: [cite('privat-breve-1969-70')] },
  { id: 'q14', question: 'Hvordan gik det Prebens børn videre?', context: 'Ebba, Ejnar, Holger og Ester er originalkontrolleret ved fødslen i Nyborg, Ejnars vielse 1922 og Holgers vielse 1923 med Honoria Johanne Vedele Møller er fundet. Deres senere historiske liv er ikke undersøgt. Senere eller muligvis nulevende generationer medtages ikke.', personIds: [P.preben, P.ejnar, P.holger, P.ester], citations: [cite('gedcom-preben'), cite('ra-randers-morten-1923', 'side 70, nr. 54')] },
  { id: 'q15', question: 'Hvornår blev Jørgen Christian Juhl og Elvira gift, og hvem var hun?', context: 'Elvira er belagt på Ryegnen i 1937 og som efterlevende hustru i 1958. Pigenavnet ser ud til at være Hansen, men læsningen er usikker. Vielsesdato, hendes fødsel og forældre samt parrets bopæl før 1937 er åbne. Sidegrenen giver ingen dokumenteret forbindelse til Viby ved Aarhus.', personIds: [P.jorgenJuhl, P.elvira], citations: [cite('ra-dover-1958', 'side 227, nr. 17'), cite('ry-lokalarkiv-b1644')] },
  { id: 'q16', question: 'Hvad blev der af Mariane Magdalene Inger Juhl?', context: 'Hendes fødsel 1887 og plads i forældrenes husstand 1901 er originalbelagt. Senere liv, eventuel ægtefælle og børn er ikke fulgt.', personIds: [P.mariane], citations: [cite('ra-kolding-nikolaj-1887', 'side 254, nr. 44'), cite('ft-1901-kolding')] },
  { id: 'q17', question: 'Var Agnete Marie Hansen gift med cigarmager Peter Nielsen Koppel?', context: 'Agnete er originalbelagt som Jens Peter og Andrines datter (født 16. november 1856) og ses hjemme i afskrifterne 1860–1880. En Marie Agnete/Agnete Marie Nielsen Koppel, født Hansen i Svendborg, står med mand og fire børn i 1890, 1893 og 1903, men 1903-registeret har fødselsdagen 17. november. Vielsen eller et barns fødselsindførsel skal bekræfte sammenkoblingen.', personIds: [P.agnete], citations: [cite('ra-svendborg-vorfrue-1856', 'side 203, nr. 54'), cite('svendborg-register-1893-bind3', 'trykt side 482'), cite('svendborg-register-1903-bind2', 'PDF-side 149')] },
  { id: 'q18', question: 'Hvornår blev Rikard og Karen viet, hvad var Karens pigenavn, og hvem var Leonid og Oleg Bernatovicz?', context: 'Dødsfaldsfortegnelsen for 1949 dokumenterer Karen som Rikards hustru, men vielsen og hendes pigenavn er ikke fundet. Hendes spor efter 1978 (flytning, dødsannonce eller skifte) mangler, og adresseføringen 1968–69 er uafklaret. Folketællingen 1921 på Aarhus Plads 2 er det mest målrettede næste opslag for husstanden; arkivpakken er lokaliseret.', personIds: [P.rikard, P.karenBjeld], citations: [cite('friis-doedsfald-1949', 'side 6'), cite('kraks-husregistre-1968-1981'), cite('dodsregisteret')] },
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
  { id: 'cor-jens-foedsel', personId: P.jens, wrong: 'ca. 1870’erne; hovednavn Jens Kristen Alfred', right: '13. november 1878; hovednavn Jens Christian Alfred', basis: 'Den originale fødselsindførsel har forrang. Kristen bevares som kildebelagt variant fra registeret 1893.', citations: [cite('ra-svendborg-vorfrue-1878', 'side 30, nr. 80')] },
  { id: 'cor-roma-foedsel', personId: P.roma, wrong: 'ca. 1883 (udledt af alder 10 år i 1893)', right: '8. november 1882', basis: 'Fundet i den originale fødselsindførsel sammen med tvillingesøsteren Elna.', citations: [cite('ra-svendborg-vorfrue-1882', 'side 226, nr. 81')] },
  { id: 'cor-emil-foraeldre', personId: P.emil, wrong: 'Forældre ikke sikkert transskriberet (kun “snedker Jens Hansen”)', right: 'Snedkersvend Jens Peter Hansen og Andrine Hansine Knudsen', basis: 'Fødselsindførslen 1853 er genlæst, og navneparret genfindes i broderen Prebens fødsel 1868 og vielse 1893.', citations: [cite('ra-svendborg-vorfrue-1853', 'side 43, nr. 29'), cite('ra-svendborg-vorfrue-1868', 'side 32, nr. 57')] },
  { id: 'cor-petrine-foedsel', personId: P.petrine, wrong: 'Fødsel kun kendt fra kommunalt register; forældre uden registreret kilde', right: 'Fødselsindførsel i Ovsted 1854 med forældrene Christen Christensen og Karen Kirstine Hansen', basis: 'Original kirkebog fundet. Identifikationen bygger på præcist navne-, dato- og stedmatch.', citations: [cite('ra-ovsted-1854', 'side 72, nr. 14')] },
  { id: 'cor-ester-daab', personId: P.ester, wrong: 'Dåb 23. januar 1902 (privat slægtstræ)', right: 'Dåb 23. februar 1902', basis: 'Den originale dåbskolonne. Fødselsdatoen er uændret.', citations: [cite('ra-nyborg-1902', 'side 154, nr. 5')] },
  { id: 'cor-inger-daab', personId: P.inger, wrong: 'Hjemmedøbt 23. november 1890', right: 'Døbt i kirken 23. november 1890', basis: 'Dåbskolonnen siger udtrykkeligt “I Kirken”. Fødselsdato og forældre er uændrede.', citations: [cite('ra-kolding-nikolaj-1890', 'side 203, nr. 130')] },
  { id: 'cor-helene-foedsel', personId: P.helene, wrong: 'Kun omtrentligt fødselsår (ca. 1860)', right: '16. september 1860 i Føns', basis: 'Fødselsindførslen er fundet via folketællingen 1901, som har 6. september. Den samtidige kirkebog vægtes højest.', citations: [cite('ra-foens-1860', 'kvindekøn nr. 6'), cite('ft-1901-kolding')] },
  { id: 'cor-solbakkevej', personId: P.sigurd, wrong: 'Solbakkevej 3', right: 'Solbakkevej 53', basis: 'OCR-fejlaflæsning rettet.', citations: [cite('ssa-1953-1954'), cite('ssa-1954-1955')] },
];

export type LeadKind = 'arkivspor' | 'registerspor' | 'negativt fund' | 'adgangsproblem' | 'misvisende fund' | 'trukket tilbage';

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
    kind: 'registerspor',
    title: '“Sigurd Bjeld” i landrulleregister 1939 L',
    body: [
      'En registerpost med navnet Sigurd Bjeld står i 1. Udskrivningskreds, Landrulle, Register til tilgangslister, 1. lægd, 1939 L. Henvisning L-5-1536, side 22, højre side øverst (billedserie 28997, opslag 23).',
      'Posten har ingen fødselsdato, forældre eller Viby-adresse. Den knyttes derfor hverken til bibliotekaren (født 1918) eller til Sigurd fra Viby.',
      'Selve tilgangsindførslen bag henvisningen er ikke læst. De undersøgte offentlige billedoversigter for tilgangslister stopper i 1921, selv om arkivseriernes samlede dateringer rækker længere frem.',
      'Nummerets enkelte dele er endnu ikke sikkert fortolket. En tidligere notering knyttede henvisningen til København, 5. lægd (pakke 837, nr. 1–1957, kun til læsesalsbestilling); registeret selv angiver 1. lægd. Uoverensstemmelsen er ikke afklaret.',
      'Lægdsruller er almindeligvis først tilgængelige efter 90 år. Nummeret må ikke i sig selv omsættes til en Viby-adresse, en fødselsdato eller et sikkert Frederiksberg-ophold.',
    ],
    personIds: [],
    citations: [cite('laegdsrulle-1939-original', 'side 22, højre side øverst'), cite('laegdsrulle-1939', 'L-5-1536'), cite('ra-laegdsruller-oversigt')],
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
      'Ni Viby-telefonhåndbøger 1959–60 til 1975–76, Vejviseren 1978 (“Viby og omegn”) og ti lokale Viby-, Kongsvang- og Langenæs-vejvisere 1981–1996 samt Mostrup 1990 er også fuldtekstsøgt uden en Bjeld-post. Nye huller: 1962–64, 1965–66, 1967–68, 1970–71 og 1972–75.',
    ],
    personIds: [P.sigurdViby],
    citations: [
      cite('viby-telefonboeger-1959-1976'), cite('viby-vejvisere-1978-1996'),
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
      'Bidragene er separate. At de står i samme bind, dokumenterer ingen personlig Viby-forbindelse.',
      'Allerede i 1958 bragte årsskriftet to tegninger af Bjeld under titlen “Strejftog i Silkeborgegnen”, og Viby Kommune gav begge år tilskud til foreningen sammen med andre østjyske kommuner. Samarbejdet var altså reelt og mindst toårigt, men et kommunalt tilskud skaber ingen personlig relation. Det er den nærmeste samtidige berøring mellem navnet og Viby-miljøet – bibliografisk og indirekte, ikke et bopælsbevis.',
    ],
    personIds: [P.sigurd, P.sigurdViby],
    citations: [cite('oestjydsk-hjemstavn-1959', 'side 90–97, 107 og 126–128'), cite('oestjydsk-hjemstavn-1958', 'side 84, 104 og 126–127')],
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
  {
    id: 'lead-vielse-emil-petrine',
    kind: 'negativt fund',
    title: 'Emil og Petrines vielse – stadig ikke fundet',
    body: [
      'Gennemgået uden sikker identifikation: Svendborg Vor Frue side 44–50 (1877–78) samt stikprøver i 1874 og 1879; Svendborg Sankt Nikolaj, nye farvescanninger, slutningen af 1874 til begyndelsen af 1879; Ovsted 1877–79 (opslag 10–12).',
      'Der er læserisiko ved svag skrift. Negative navnegennemgange er ikke bevis for, at parret ikke blev viet dér.',
      'Det første dokumenterede barn er født 13. november 1878. Næste skridt er vielser før 1875 og folketællings- eller flytteoplysninger.',
      'Ochsners fotografleksikon angiver “gift ca. 1876” og Petrines fødested Tebstrup. Ovsted 1875–1877, alle vielser i Svendborg Vor Frue 1875–1877 og i Sankt Nikolaj og Sankt Jørgen 1876 er nu gennemgået uden parret. Ochsners årstal er derfor klart omtrentligt.',
    ],
    personIds: [P.emil, P.petrine],
    citations: [cite('ochsner-1986', 'side 339'), cite('ra-svendborg-viede-1875'), cite('ra-svendborg-vorfrue-viede-1877', 'side 44–45'), cite('ra-svendborg-nikolaj-viede-1876', 'opslag 1–7'), cite('ra-svendborg-nikolaj-viede-1862', 'opslag 27–30'), cite('ra-ovsted-viede-1877', 'side 316–321')],
  },
  {
    id: 'lead-petrines-foraeldre',
    kind: 'negativt fund',
    title: 'Vielsen mellem Christen Christensen og Karen Kirstine Hansen',
    body: [
      'Ikke identificeret i Ovsted, viede 1846–1857, opslag 3–13. Flere Christen-/Christensen-navne forekommer, men ingen er automatisk lagt sammen med Petrines far.',
      'Forholdet til Petrine bygger på hendes fødselsindførsel 1854. Næste skridt er tiden før 1846, andre sogne og folketællinger.',
    ],
    personIds: [P.petrine, P.christenC, P.karenKirstine],
    citations: [cite('ra-ovsted-viede-1846', 'side 143–153')],
  },
  {
    id: 'lead-holme-tranbjerg-1953',
    kind: 'negativt fund',
    title: 'Holme-Tranbjergs adressebog 1953 – ingen Bjeld',
    body: [
      'Fuldtekstsøgning gav ingen Bjeld-træffere. Manglende OCR-træf beviser ikke fravær.',
      'Adressebogen vedrører ikke Viby og tælles ikke som en undersøgt Viby-årgang.',
    ],
    personIds: [],
    citations: [cite('holme-tranbjerg-1953')],
  },
  {
    id: 'lead-finna-olsoni',
    kind: 'arkivspor',
    title: 'Tre breve fra “Bjeld, Sigurd” til Emerik Olsoni – Finlands Nationalbibliotek',
    body: [
      'Katalogposten “Bjeld, Sigurd (1956–1965)” har signaturen HBa:Coll-164-75. Kun katalogbeskrivelsen er læst; brevene er ikke vist digitalt.',
      'Navn og periode gør bibliotekaren til en relevant kandidat, men posten har ingen fødselsdato eller Viby-henvisning og bruges ikke som slægts- eller identitetsbevis.',
      'Olsoni var selv biblioteksmand ved Helsingfors bybibliotek og universitetsbiblioteket, så faglig bibliotekskorrespondance er en nærliggende forklaring. Brevenes emne er ikke katalogiseret.',
    ],
    personIds: [P.sigurd],
    citations: [cite('finna-olsoni')],
  },
  {
    id: 'lead-andrine-1832',
    kind: 'registerspor',
    title: 'Andrine Hansine Hansen i indbyggerregistrene 1893 og 1903',
    body: [
      '1893: Andrine Hansine Hansen, 62 år, gift med Jens Peder Hansen, Grubbemøllestræde 8. 1903: Andrine Hansine Hansen, født 5. februar 1832 i Svendborg, enke, Grubbemøllevej 10.',
      'Måske Emil og Prebens mor, Andrine Hansine Knudsen – familien boede på Grubbemøllestræde i 1868. Men identifikationen og datoen er ikke bekræftet ved hendes egen fødsel eller vielse, og alderen i 1893 passer ikke præcist med 1832.',
      'Enkestanden bruges ikke til at datere Jens Peter Hansens død, og ingen forældre er føjet til Andrine.',
      'Ægtefællens post i 1893 er nu læst: Jens Peder Hansen, 67 år, snedker hos L. Lange & Co., samme adresse. Det styrker sporet. Datoen 5. februar 1832 er derimod ikke fundet i Svendborg Vor Frue eller Sankt Nikolaj omkring begyndelsen af 1832 og 1831 – en afgrænset navnegennemgang med læserisiko.',
    ],
    personIds: [P.andrine, P.jensPeter],
    citations: [cite('svendborg-register-1893-del1', 'trykt side 133, PDF-side 159'), cite('svendborg-register-1893', 'del 2, trykt side 164, PDF-side 9'), cite('svendborg-register-1903', 'PDF-side 10'), cite('ra-svendborg-vorfrue-1832', 'side 124–125 og 129–130'), cite('ra-svendborg-nikolaj-1832', 'side 70–71 og 73–74')],
  },
  {
    id: 'lead-gedcom-hpe-1875',
    kind: 'misvisende fund',
    title: 'Navnefællen Hans Peter Emil Hansen, født 1875',
    body: ['En person med præcis samme navneform i et privat slægtstræ er født 15. december 1875 og har andre forældre. Han er afvist som fotografen. Navneidentitet er ikke personidentitet.'],
    personIds: [P.emil],
    citations: [cite('gedcom-hpe-1875')],
  },
  {
    id: 'lead-preben-gedcom',
    kind: 'arkivspor',
    title: 'Prebens børn – privat slægtstræ fulgt til Nyborgs kirkebøger',
    body: [
      'Et privat slægtstræ angav fire børn af Preben og Cecilie. Alle fire fødsler og Ebbas død er nu kontrolleret i Nyborgs originale kirkebøger, og Ejnars vielse er fundet i Krogstrup.',
      'Træets årsspænd for bøgerne passer ikke altid med Rigsarkivets nuværende opdeling (billedserie 180298: 1892–1896, 180301: 1897–1900, 180302: 1901–1904). De konkrete opslag og indførselsnumre er derfor de vigtigste genfindingshenvisninger.',
      'Træets dåbsdato for Ester (23. januar 1902) er rettet til 23. februar efter originalen.',
    ],
    personIds: [P.preben, P.ebba, P.ejnar, P.holger, P.ester],
    citations: [cite('gedcom-preben')],
  },
  {
    id: 'lead-juhl-vielse',
    kind: 'negativt fund',
    title: 'Christian Juhl og Helene Kamilla Knudsens vielse – først søgt i Kolding og Sønder Stenderup',
    body: [
      'Løst: vielsen er fundet i brudens hjemsogn Føns, 10. juni 1886. De negative gennemgange nedenfor bevares som forskningshistorik.',
      'Kolding Sankt Nikolaj, viede, er gennemgået i navnefelterne fra slutningen af 1882 til begyndelsen af 1888 (opslag 11–50). Sønder Stenderup er gennemgået for slutningen af 1884 til 1887. Intet sikkert par fundet.',
      'Vielsesåret 1886 stammer kun fra folketællingen 1901. Det er afgrænsede negative gennemgange med læserisiko – ikke bevis for, at vielsen fandt sted andetsteds.',
    ],
    personIds: [P.christianJuhl, P.helene],
    citations: [cite('ra-kolding-nikolaj-viede-1882', 'opslag 11–50, trykt side 8–47'), cite('ra-soender-stenderup-viede-1883', 'trykt side 168–170'), cite('ft-1901-kolding')],
  },
  {
    id: 'lead-christian-skanderup',
    kind: 'trukket tilbage',
    title: 'Christian Jensen Juhls fødsel – det negative Skanderup-fund er trukket tilbage',
    body: [
      'Et tidligere opslag fandt ikke Christian i Skanderup omkring 7. juli 1862. Det skyldtes opslag i den forkerte del af billedserien.',
      'Den korrekte mandkønsside viser ham født 7. juli 1862 på Nagbøl Mark, søn af Jens Clausen Juhl og Inger Magdalene Benjaminsdatter.',
    ],
    personIds: [P.christianJuhl],
    citations: [cite('ra-skanderup-1862', 'nr. 5'), cite('ft-1901-kolding')],
  },
  {
    id: 'lead-ft-1901-afskrift',
    kind: 'arkivspor',
    title: 'Folketællingen 1901 – fra afskriftsspor til original',
    body: [
      'Husstanden blev først fundet som afskrift i Rigsarkivets Søg i Samlingerne. Den tidligere billedreference var forkert koblet; den rigtige original er billede 2755010 i billedserie 24006, og den er nu læst.',
      'Søgningen gav også navnefæller (Christian Jessen Juhl med fødeår 1826 og Kristian Jessen Juhl med fødeår 1891), som ikke er Ingers far. En privat Juhl-navneliste gav heller ingen matchende forældre/datter-konstellation.',
    ],
    personIds: [P.christianJuhl, P.helene, P.inger],
    citations: [cite('ra-soeg-juhl'), cite('ft-1901-kolding'), cite('juhl-navneliste')],
  },
  {
    id: 'lead-adgang-2026',
    kind: 'adgangsproblem',
    title: 'Københavns Stadsarkiv, Link-Lives og ufuldstændige søgesvar',
    body: [
      'Københavns Stadsarkivs personsøgning returnerede 403, og Link-Lives returnerede 502. Rigsarkivets afskriftssøgning svarede, men med en intern fejlstatus, og kun de første 100 af 231 resultater for “Christian Juhl” blev hentet.',
      'Hverken nulresultater eller antallet af viste resultater regnes derfor som udtømmende.',
    ],
    personIds: [P.christianJuhl, P.inger],
    citations: [cite('ra-soeg-juhl')],
  },
  {
    id: 'lead-ry-1930',
    kind: 'negativt fund',
    title: 'Jørgen og Elvira Juhl – ikke i Ry 1930, ikke indehaver af Flora 1940',
    body: [
      'Alle personskemaer for Ry og Ry Stationsby i folketællingen 1930 er gennemgået uden en Juhl-husstand. Det udelukker ikke andre dele af Dover Sogn eller et ophold andetsteds. En tidligere formulering om Ry allerede i 1920’erne er rettet.',
      'Kraks fagregister 1940 har “Gartneriet Flora, H. Hansen” under Ry. Jørgen står ikke som indehaver; fortegnelsen kan ikke afgøre, om han var ansat eller bosat på egnen.',
    ],
    personIds: [P.jorgenJuhl, P.elvira],
    citations: [cite('ft-1930-dover', 'billeder 16148989–16149022'), cite('kraks-1940-gartnere', 'side VII-3324')],
  },
  {
    id: 'lead-ejner-juhl-larsen',
    kind: 'registerspor',
    title: 'Ejner/Ejnar Juhl Larsen – kaldt Jørgens bror, ikke indsat',
    body: [
      'Ry Lokalarkiv kalder bagermester Ejner Juhl Larsen i Silkeborg for Jørgens bror og oplyser, at han emigrerede til USA i 1955. Silkeborgs adressebog 1955–56 bekræfter bagermesteren på Aarhusvej 21, men ikke slægtskabet.',
      'Efternavnet Larsen afviger fra den kendte Juhl-husstand, og han står ikke i husstanden 1901. Han indsættes ikke som søskende, før en original familie- eller fødselskilde forklarer relationen.',
    ],
    personIds: [P.jorgenJuhl],
    citations: [cite('ry-lokalarkiv-b286'), cite('silkeborg-adressebog-1955')],
  },
  {
    id: 'lead-honoria-foraeldre',
    kind: 'negativt fund',
    title: 'Honorias forældres vielse – Randers-henvisningen ikke bekræftet',
    body: [
      'Honorias fødselsindførsel har en kort Randers-note, foreløbigt læst som 4. juli 1899. Det er kun en henvisning, ikke en fundet vielse, og månedstallet skal kontrolleres.',
      'Randers Sankt Morten er læst for januar–februar og slutningen af juni–begyndelsen af juli 1899 uden en sikker indførsel. Andre Randers-sogne og borgerlige vielser er ikke undersøgt. De private personsider for forældrene giver ingen selvstændige livsdatoer.',
    ],
    personIds: [P.honoria],
    citations: [cite('ra-aarhus-vorfrue-1902', 'side 280, nr. 47'), cite('ra-randers-morten-viede-1899', 'side 25 og 43'), cite('gedcom-honoria')],
  },
  {
    id: 'lead-vielse-benny',
    kind: 'negativt fund',
    title: 'Benny og Johannes Emil Hansens vielse – ikke fundet i de læste opslag',
    body: [
      'Svendborg Vor Frue er gennemgået i dele af 1899–1903 (billedserie 181437 og 181440) uden en sikker vielse. Tidligere år, dele af 1900–1901, senere 1903 og Sankt Nikolaj mangler.',
      'De to gensidige registerposter i 1903 bevares som belæg for ægteskabet. Der er ikke opfundet en vielsesdato.',
    ],
    personIds: [P.benny, P.johannesEmil],
    citations: [cite('svendborg-register-1903', 'PDF-side 16 og 44')],
  },
  {
    id: 'lead-handelsregister-juhl',
    kind: 'misvisende fund',
    title: '“Christian Jensen Juhl” i handelsregistrene 1891 – en anden Juhl',
    body: ['Personregistret henviser “Christian Jensen Juhl, Kolding” til side 35, men selve anmeldelsen handler om Hans Christensen Juhl og firmaet Juhl & Friis. Sporet er afvist som belæg for Ingers far.'],
    personIds: [P.christianJuhl],
    citations: [cite('handelsregister-1891', 'side 35')],
  },
  {
    id: 'lead-inger-magdalene',
    kind: 'negativt fund',
    title: 'Inger Magdalene Benjaminsdatter – privat fødsel og vielse ikke bekræftet',
    body: [
      'Et privat slægtstræ angiver født 28. marts 1822 på Dollerup Mark som datter af Benjamin Petersen Orlof og Cathrine Nisdatter Dahl og vielse 26. april 1845.',
      'Skanderups fødte kvinder 1822 er gennemgået i to uafhængige scanninger, og vielsesrækken 1844–1846 er gennemgået, uden fund. Forældrene og vielsesdatoen er derfor ikke indsat.',
    ],
    personIds: [P.ingerMagdalene, P.jensClausen],
    citations: [cite('gedcom-inger-magdalene'), cite('ra-skanderup-1822', 'trykte sider 54–55'), cite('ra-skanderup-viede-1844')],
  },
  {
    id: 'lead-jenspeter-vielse',
    kind: 'negativt fund',
    title: 'Jens Peter Hansen og Andrine Hansine Knudsens vielse – ikke i Svendborg 1850–1853',
    body: [
      'De komplette vielsesrækker for Svendborg Vor Frue og Sankt Nikolaj 1850–1853 er gennemgået uden parret.',
      'Folketællingen 1850 (afskrift) er søgt landsdækkende og for Svendborg Amt uden en sikker person. Den eneste nærliggende Andrine i Svendborg købstad er udelukket ved husstanden. En vielse uden for købstadssognene er mere sandsynlig.',
    ],
    personIds: [P.jensPeter, P.andrine],
    citations: [cite('ra-svendborg-viede-1850')],
  },
  {
    id: 'lead-agnete-koppel',
    kind: 'registerspor',
    title: 'Agnete Marie Hansen – konfirmation ikke fundet, men sandsynligvis gift Nielsen Koppel',
    body: [
      'Alle pigekonfirmationer i Svendborg Vor Frue 1871–1873 er gennemgået uden hende. Da hun står hjemme i 1870 og 1880, er død eller varig udflytning udelukket; en konfirmation i et andet sogn er mulig.',
      'Folketællingen 1890 har Marie Agnete Koppel, født Hansen i Svendborg, 33 år, gift med cigarmagersvend Peter Nielsen Koppel fra Kolding. Registrene 1893 og 1903 følger samme familie med fire børn. 1903-registeret giver fødselsdagen 17. november 1856 mod kirkebogens 16. november.',
      'Næste kontrol er vielsen i Svendborg Vor Frue 1879–1891 (en privat afskrift er lokaliseret) og mindst ét barns fødselsindførsel. Indtil da er hverken ægtefælle eller børn oprettet.',
    ],
    personIds: [P.agnete],
    citations: [cite('ra-svendborg-vorfrue-konf-1871'), cite('ddd-ft-1890'), cite('svendborg-register-1893-bind3', 'trykt side 482'), cite('svendborg-register-1903-bind2', 'PDF-side 149')],
  },
  {
    id: 'lead-bernatovicz',
    kind: 'registerspor',
    title: 'Leonid og Oleg Bernatovicz – knyttet til Rikard og Karen, ikke oprettet',
    body: [
      'Søllerød-vejviseren 1947 har “L. Bjeld, gartner” på Rikards adresse. Indfødsretsmaterialet 1969–70 har gartner Leonid Bernatovicz Bjeld, født 1923 i København af russisk far og dansk mor. Kilden udelukker, at han var Rikards biologiske søn. Om moderen var Karen, og hvordan han fik navnet Bjeld, er ikke belagt.',
      'Sorø Akademis Skole 1931–32 har “Ole Bernatovicz”, født 23. februar 1920, med “Trafikassistent Bjeld, København” som forælder eller værge. Et lægdsrulleregister har ham som Oleg Bernatovicz; selve rullen er ikke læst.',
      'Ingen af dem oprettes som personer, før en husstands-, fødsels- eller navneændringskilde forklarer relationen.',
    ],
    personIds: [P.rikard, P.karenBjeld],
    citations: [cite('soelleroed-1947', 'side 137'), cite('folketingstidende-1969', 'side 14'), cite('soroe-1931'), cite('laegdsrulle-oleg', 'nr. 19b-87')],
  },
  {
    id: 'lead-emil-doedsattest',
    kind: 'negativt fund',
    title: 'Emils dødsattest – ikke fundet i Svendborg Lægedistrikt februar–juli 1917',
    body: [
      '258 billeder af dødsattesterne for Svendborg Lægedistrikt 1917–1918 er gennemgået uden en attest for Emil. En attest for navnefællen Emil Ludvig Hansen, 23 år, er frasorteret.',
      'Arkivfølgen kan afvige fra dødsdatoen, eller attesten kan ligge andetsteds. Dødsindførslen i Vor Frues kirkebog 1917 og mindeordet i Dansk Fotografisk Tidsskrift 1917, s. 21–22, er de direkte spor.',
    ],
    personIds: [P.emil],
    citations: [cite('dodsattester-svendborg-1917'), cite('ochsner-1986', 'side 339')],
  },
];
