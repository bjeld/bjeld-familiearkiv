import type { IdentityHypothesis, ParentChild, Union } from './types';
import { P, cite, glud, lorenzen78 } from './people';

const lorenzen35 = cite('lorenzen-1942', 'side 35');
const lorenzen78to80 = cite('lorenzen-1942', 'side 78–80');
const viuf = cite('ra-viuf-1944', 'side 209, nr. 3');
const holmens = cite('ra-holmens-1915', 'side 198, nr. 87');
const emilDoed = cite('ra-svendborg-vorfrue-1917', 'side 81, nederste indførsel');
const ingerFoedsel = cite('ra-kolding-nikolaj-1890', 'side 203, nr. 130');
const emilFoedsel = cite('ra-svendborg-vorfrue-1853', 'side 43, nr. 29');
const prebenFoedsel = cite('ra-svendborg-vorfrue-1868', 'side 32, nr. 57');
const prebenVielse = cite('ra-svendborg-nikolaj-1893', 'side 175, nr. 5');
const petrineFoedsel = cite('ra-ovsted-1854', 'side 72, nr. 14');
const ejnarVielse = cite('ra-krogstrup-1922', 'side 134, nr. 4');
const holgerVielse = cite('ra-randers-morten-1923', 'side 70, nr. 54');
const marianeFoedsel = cite('ra-kolding-nikolaj-1887', 'side 254, nr. 44');
const jorgenFoedsel = cite('ra-kolding-nikolaj-1895', 'side 99, nr. 104');
const jorgenDoed = cite('ra-dover-1958', 'side 227, nr. 17');
const eline = cite('ra-foens-1860', 'kvindekøn nr. 6');
const ft1901 = cite('ft-1901-kolding');
const nyborg = {
  ebba: cite('ra-nyborg-1894-foedte', 'side 174, nr. 44'),
  ejnar: cite('ra-nyborg-1896', 'side 109, nr. 64'),
  holger: cite('ra-nyborg-1898', 'side 38, nr. 59'),
  ester: cite('ra-nyborg-1902', 'side 154, nr. 5'),
};

/** Hvert ægteskab/forældrepar er en særskilt familieenhed. */
export const unions: Union[] = [
  { id: 'u-sigurd-vibeke', partners: [P.sigurd, P.vibeke], kind: 'ægteskab', status: 'kirkebog', citations: [viuf], marriageEventId: 'ev-sigurd-vibeke-vielse' },
  { id: 'u-hilmar-inger', partners: [P.hilmar, P.inger], kind: 'ægteskab', status: 'kirkebog', citations: [holmens], marriageEventId: 'ev-hilmar-inger-vielse' },
  {
    id: 'u-emil-petrine', partners: [P.emil, P.petrine], kind: 'ægteskab', order: 1, orderFor: P.emil, status: 'kirkebog',
    citations: [emilDoed, cite('ra-svendborg-vorfrue-1878', 'side 30, nr. 80'), cite('ra-svendborg-vorfrue-1884', 'side 82, nr. 23')],
    note: 'Første ægteskab. Begge nævnt som forældre i mindst otte børns fødselsindførsler fra 1878 til 1890; Petrine omtales som afdød første hustru i 1917. Vielsesdatoen er ikke fundet.',
  },
  {
    id: 'u-emil-annasofie', partners: [P.emil, P.annaSofie], kind: 'ægteskab', order: 2, orderFor: P.emil, status: 'kirkebog',
    citations: [emilDoed],
    note: 'Andet ægteskab. Anna Sofie omtales som efterlevende hustru i 1917. Vielsesdatoen er ikke fundet. Ingen børn er knyttet til dette ægteskab.',
  },
  {
    id: 'u-emilie-neisig', partners: [P.emilie, P.neisig], kind: 'ægteskab', status: 'fagbiografi',
    citations: [cite('seminariebiografi', 'side 162')],
    note: 'Gift med lærer Neisig i Nakskov. Ægtefællens fornavn er ikke bevist; Asger I. Neisig er kun en kandidat.',
  },
  {
    id: 'u-benny-johannes', partners: [P.benny, P.johannesEmil], kind: 'ægteskab', status: 'kommunalt',
    citations: [cite('svendborg-register-1903', 'PDF-side 16')],
    note: 'Kun registerbelagt: Benny står som gift med Johannes Emil Hansen i indbyggerregisteret 1903. Vielsesindførslen er ikke fundet.',
  },
  {
    id: 'u-jenspeter-andrine', partners: [P.jensPeter, P.andrine], kind: 'forældrepar', status: 'kirkebog',
    citations: [emilFoedsel, prebenFoedsel],
    note: 'Nævnt som forældre i sønnernes fødselsindførsler 1853 og 1868 og i Prebens vielse 1893. Vielsen er ikke fundet.',
  },
  {
    id: 'u-christen-karen', partners: [P.christenC, P.karenKirstine], kind: 'forældrepar', status: 'kirkebog',
    citations: [petrineFoedsel],
    note: 'Nævnt som forældre i Petrines fødselsindførsel 1854. Vielsen er ikke identificeret i Ovsted 1846–1857.',
  },
  {
    id: 'u-preben-cecilie', partners: [P.preben, P.cecilie], kind: 'ægteskab', status: 'kirkebog',
    citations: [prebenVielse], marriageEventId: 'ev-preben-cecilie-vielse',
    note: 'Viet 26. april 1893 i Svendborg Sankt Nikolaj. Vielsesdatoen gentages i alle fire børns fødselsindførsler i Nyborg.',
  },
  {
    id: 'u-ejnar-marie', partners: [P.ejnar, P.marie], kind: 'ægteskab', status: 'kirkebog',
    citations: [ejnarVielse], marriageEventId: 'ev-ejnar-marie-vielse',
    note: 'Viet 31. december 1922 i Krogstrup Kirke. Ingen efterfølgende generation er medtaget.',
  },
  {
    id: 'u-holger-honoria', partners: [P.holger, P.honoria], kind: 'ægteskab', status: 'kirkebog',
    citations: [holgerVielse], marriageEventId: 'ev-holger-honoria-vielse',
    note: 'Viet 26. august 1923 i Randers Sankt Mortens Kirke. Ingen efterfølgende generation er medtaget.',
  },
  {
    id: 'u-christian-helene', partners: [P.christianJuhl, P.helene], kind: 'forældrepar', status: 'kirkebog',
    citations: [ingerFoedsel, marianeFoedsel, jorgenFoedsel, ft1901],
    note: 'Nævnt som forældre i alle tre børns fødselsindførsler 1887, 1890 og 1895 og som ægtepar i folketællingen 1901. Gift 1886 ifølge folketællingen, men vielsen er ikke fundet i Kolding Sankt Nikolaj 1882–1888 eller Sønder Stenderup 1884–1887.',
  },
  {
    id: 'u-jorgenK-maren', partners: [P.jorgenKnudsen, P.marenMargrethe], kind: 'forældrepar', status: 'kirkebog',
    citations: [eline],
    note: 'Nævnt som forældre i Eline Camilla Knudsens fødselsindførsel i Føns 1860. Vielsen er ikke undersøgt.',
  },
  {
    id: 'u-jorgen-elvira', partners: [P.jorgenJuhl, P.elvira], kind: 'ægteskab', status: 'kirkebog',
    citations: [jorgenDoed, cite('ry-lokalarkiv-b286')],
    note: 'Elvira står som efterlevende hustru i Jørgens dødsindførsel 1958. Vielsesdatoen er ikke fundet.',
  },
  {
    id: 'u-peter-johanne', partners: [P.peter1887, P.johanneHald], kind: 'ægteskab', status: 'kirkebog',
    citations: [viuf, lorenzen78], marriageEventId: 'ev-peter-johanne-vielse',
    note: 'Forældreparret er dokumenteret gennem Vibekes originale vielse. Vielsesdatoen 5. oktober 1913 bygger på trykt slægtshistorie.',
  },
  { id: 'u-vilhelm-johanne', partners: [P.vilhelm1861, P.johanneLorenzen], kind: 'ægteskab', status: 'trykt', citations: [lorenzen35, lorenzen78], marriageEventId: 'ev-vilhelm-johanne-vielse' },
  { id: 'u-peteraeldre-alvilda', partners: [P.peterAeldre, P.alvilda], kind: 'partner/ægtefælle', status: 'trykt', citations: [lorenzen35], note: 'Partner/ægtefælle ifølge den trykte slægtshistorie.' },
  { id: 'u-andreas-anne', partners: [P.andreasHald, P.anneMalene], kind: 'forældrepar', status: 'trykt', citations: [lorenzen78, cite('glud', 'side 38')] },
];

const pc = (
  id: string, parentId: string, childId: string, role: 'far' | 'mor',
  status: ParentChild['status'], citations: ParentChild['citations'], unionId?: string, note?: string,
): ParentChild => ({ id, parentId, childId, role, status, citations, unionId, note });

const sibs = [P.charlotte, P.germine, P.heinrich, P.christianI, P.carlJohan, P.anna, P.carlaJohanne, P.johannes];

/** Hvert forælder–barn-forhold for sig. */
export const parentChild: ParentChild[] = [
  // Sigurd
  pc('pc-hilmar-sigurd', P.hilmar, P.sigurd, 'far', 'kirkebog', [cite('ra-kristkirken-1918', 'side 33')], 'u-hilmar-inger'),
  pc('pc-inger-sigurd', P.inger, P.sigurd, 'mor', 'kirkebog', [cite('ra-kristkirken-1918', 'side 33')], 'u-hilmar-inger'),
  // Vibeke
  pc('pc-peter-vibeke', P.peter1887, P.vibeke, 'far', 'kirkebog', [viuf], 'u-peter-johanne'),
  pc('pc-johanne-vibeke', P.johanneHald, P.vibeke, 'mor', 'kirkebog', [viuf], 'u-peter-johanne'),
  // Vibekes søskende – trykt slægtshistorie
  ...[P.wilhelm1914, P.bodil, P.kirsten].flatMap((c) => [
    pc(`pc-peter-${c}`, P.peter1887, c, 'far', 'trykt', [glud], 'u-peter-johanne'),
    pc(`pc-johanne-${c}`, P.johanneHald, c, 'mor', 'trykt', [glud], 'u-peter-johanne'),
  ]),
  // Hilmar og hans dokumenterede helsøskende
  pc('pc-emil-hilmar', P.emil, P.hilmar, 'far', 'kirkebog', [cite('ra-svendborg-vorfrue-1884', 'side 82, nr. 23')], 'u-emil-petrine'),
  pc('pc-petrine-hilmar', P.petrine, P.hilmar, 'mor', 'kirkebog', [cite('ra-svendborg-vorfrue-1884', 'side 82, nr. 23')], 'u-emil-petrine'),
  pc('pc-emil-emilie', P.emil, P.emilie, 'far', 'kirkebog', [cite('ra-svendborg-vorfrue-1885', 'side 257, nr. 71')], 'u-emil-petrine'),
  pc('pc-petrine-emilie', P.petrine, P.emilie, 'mor', 'kirkebog', [cite('ra-svendborg-vorfrue-1885', 'side 257, nr. 71')], 'u-emil-petrine'),
  pc('pc-emil-svend', P.emil, P.svend, 'far', 'kirkebog', [cite('ra-svendborg-vorfrue-1888', 'side 283, nr. 28'), cite('ra-svendborg-vorfrue-1888-dreng', 'side 121')], 'u-emil-petrine'),
  pc('pc-petrine-svend', P.petrine, P.svend, 'mor', 'kirkebog', [cite('ra-svendborg-vorfrue-1888', 'side 283, nr. 28')], 'u-emil-petrine'),
  pc('pc-emil-rikard', P.emil, P.rikard, 'far', 'kirkebog', [cite('ra-svendborg-vorfrue-1890', 'side 143, nr. 24')], 'u-emil-petrine'),
  pc('pc-petrine-rikard', P.petrine, P.rikard, 'mor', 'kirkebog', [cite('ra-svendborg-vorfrue-1890', 'side 143, nr. 24')], 'u-emil-petrine', 'Moderens efternavn skrevet Christiansen/Christensen.'),
  // Jens, Elna og Roma: begge forældre i de originale fødselsindførsler
  pc('pc-emil-jens', P.emil, P.jens, 'far', 'kirkebog', [cite('ra-svendborg-vorfrue-1878', 'side 30, nr. 80'), cite('svendborg-register-1893', 'trykt side 163, PDF-side 8')], 'u-emil-petrine'),
  pc('pc-petrine-jens', P.petrine, P.jens, 'mor', 'kirkebog', [cite('ra-svendborg-vorfrue-1878', 'side 30, nr. 80')], 'u-emil-petrine', 'Moderen angivet som 24 år.'),
  pc('pc-emil-elna', P.emil, P.elna, 'far', 'kirkebog', [cite('ra-svendborg-vorfrue-1882', 'side 226, nr. 80'), cite('ra-svendborg-vorfrue-1883-doede', 'side 103, nr. 5')], 'u-emil-petrine'),
  pc('pc-petrine-elna', P.petrine, P.elna, 'mor', 'kirkebog', [cite('ra-svendborg-vorfrue-1882', 'side 226, nr. 80')], 'u-emil-petrine'),
  pc('pc-emil-roma', P.emil, P.roma, 'far', 'kirkebog', [cite('ra-svendborg-vorfrue-1882', 'side 226, nr. 81'), cite('svendborg-register-1893', 'trykt side 163, PDF-side 8')], 'u-emil-petrine'),
  pc('pc-petrine-roma', P.petrine, P.roma, 'mor', 'kirkebog', [cite('ra-svendborg-vorfrue-1882', 'side 226, nr. 81')], 'u-emil-petrine', 'Moderen angivet som 28 år.'),
  pc('pc-emil-benny', P.emil, P.benny, 'far', 'kirkebog', [cite('ra-svendborg-vorfrue-1880', 'side 196, nr. 3'), cite('svendborg-register-1893-del1', 'trykt side 141, PDF-side 167')], 'u-emil-petrine'),
  pc('pc-petrine-benny', P.petrine, P.benny, 'mor', 'kirkebog', [cite('ra-svendborg-vorfrue-1880', 'side 196, nr. 3')], 'u-emil-petrine', 'Moderen angivet som 25 år.'),
  // Emil og Preben: samme forældre i begge fødselsindførsler
  pc('pc-jenspeter-emil', P.jensPeter, P.emil, 'far', 'kirkebog', [emilFoedsel, cite('ra-svendborg-vorfrue-1917', 'side 81')], 'u-jenspeter-andrine', 'Dødsbogen 1917 har den kortere form Jens Hansen.'),
  pc('pc-andrine-emil', P.andrine, P.emil, 'mor', 'kirkebog', [emilFoedsel, cite('ra-svendborg-vorfrue-1917', 'side 81')], 'u-jenspeter-andrine'),
  pc('pc-jenspeter-preben', P.jensPeter, P.preben, 'far', 'kirkebog', [prebenFoedsel, prebenVielse], 'u-jenspeter-andrine'),
  pc('pc-andrine-preben', P.andrine, P.preben, 'mor', 'kirkebog', [prebenFoedsel, prebenVielse], 'u-jenspeter-andrine', 'Moderen angivet som 36 år.'),
  // Petrine
  pc('pc-christen-petrine', P.christenC, P.petrine, 'far', 'sandsynlig', [petrineFoedsel, cite('svendborg-register-1903')], 'u-christen-karen', 'Fødselsindførslen er kontrolleret. Identifikationen med fotografens hustru bygger på præcist navne-, dato- og stedmatch med indbyggerregisteret 1903; vielsen er ikke fundet.'),
  pc('pc-karen-petrine', P.karenKirstine, P.petrine, 'mor', 'sandsynlig', [petrineFoedsel, cite('svendborg-register-1903')], 'u-christen-karen', 'Moderen angivet som 30 år. Samme identifikationsforbehold som for faderen.'),
  // Prebens børn i Nyborg
  ...(['ebba', 'ejnar', 'holger', 'ester'] as const).flatMap((k) => [
    pc(`pc-preben-${k}`, P.preben, P[k], 'far', 'kirkebog', [nyborg[k]], 'u-preben-cecilie'),
    pc(`pc-cecilie-${k}`, P.cecilie, P[k], 'mor', 'kirkebog', [nyborg[k]], 'u-preben-cecilie'),
  ]),
  // Inger
  pc('pc-christian-inger', P.christianJuhl, P.inger, 'far', 'kirkebog', [ingerFoedsel, cite('ra-holmens-1915', 'side 198, nr. 87')], 'u-christian-helene'),
  pc('pc-helene-inger', P.helene, P.inger, 'mor', 'kirkebog', [ingerFoedsel, cite('ra-holmens-1915', 'side 198, nr. 87')], 'u-christian-helene'),
  // Ingers søskende
  pc('pc-christian-mariane', P.christianJuhl, P.mariane, 'far', 'kirkebog', [marianeFoedsel, ft1901], 'u-christian-helene', 'Faderen står som murer Kristian Jensen Juhl.'),
  pc('pc-helene-mariane', P.helene, P.mariane, 'mor', 'kirkebog', [marianeFoedsel, ft1901], 'u-christian-helene', 'Moderen står som Eline Kamilla, født Knudsen, 26 år.'),
  pc('pc-christian-jorgen', P.christianJuhl, P.jorgenJuhl, 'far', 'kirkebog', [jorgenFoedsel, jorgenDoed], 'u-christian-helene', 'Mejerisvend Christian Jensen Juhl i 1895; mejerimester i dødsindførslen 1958.'),
  pc('pc-helene-jorgen', P.helene, P.jorgenJuhl, 'mor', 'kirkebog', [jorgenFoedsel, jorgenDoed], 'u-christian-helene', 'Helene Camilla Knudsen, 34 år (1895); Elene Camilla, født Knudsen (1958).'),
  // Helene
  pc('pc-jorgenK-helene', P.jorgenKnudsen, P.helene, 'far', 'sandsynlig', [eline, ft1901], 'u-jorgenK-maren', 'Fødselsindførslen er kontrolleret. Identifikationen med Ingers mor bygger på navn, år og Føns Sogn i folketællingen 1901; fødselsdagen afviger (16. mod 6. september).'),
  pc('pc-maren-helene', P.marenMargrethe, P.helene, 'mor', 'sandsynlig', [eline, ft1901], 'u-jorgenK-maren', 'Samme identifikationsforbehold som for faderen.'),
  // Peter 1887
  pc('pc-vilhelm-peter', P.vilhelm1861, P.peter1887, 'far', 'trykt', [lorenzen78], 'u-vilhelm-johanne'),
  pc('pc-johanneL-peter', P.johanneLorenzen, P.peter1887, 'mor', 'trykt', [lorenzen78], 'u-vilhelm-johanne'),
  // Peters søskende – foreløbig sidegren
  ...sibs.flatMap((c) => [
    pc(`pc-vilhelm-${c}`, P.vilhelm1861, c, 'far', 'trykt', [lorenzen78to80], 'u-vilhelm-johanne'),
    pc(`pc-johanneL-${c}`, P.johanneLorenzen, c, 'mor', 'trykt', [lorenzen78to80], 'u-vilhelm-johanne'),
  ]),
  // Vilhelm 1861
  pc('pc-peteraeldre-vilhelm', P.peterAeldre, P.vilhelm1861, 'far', 'trykt', [lorenzen35], 'u-peteraeldre-alvilda'),
  pc('pc-alvilda-vilhelm', P.alvilda, P.vilhelm1861, 'mor', 'trykt', [lorenzen35], 'u-peteraeldre-alvilda'),
  // Johanne Marie Hald
  pc('pc-andreas-johanne', P.andreasHald, P.johanneHald, 'far', 'trykt', [lorenzen78, cite('glud', 'side 38')], 'u-andreas-anne'),
  pc('pc-anne-johanne', P.anneMalene, P.johanneHald, 'mor', 'trykt', [lorenzen78, cite('glud', 'side 38')], 'u-andreas-anne'),
];

/** Mulige identiteter – vises aldrig som slægtslinje. */
export const identityHypotheses: IdentityHypothesis[] = [
  {
    id: 'id-sigurd-viby-bibliotekar',
    personA: P.sigurdViby,
    personB: P.sigurd,
    label: 'Mulig samme person · ikke bekræftet',
    status: 'uafklaret',
    explanation:
      'Sigurd Bjeld med tilknytning til Viby ved Aarhus er udgangspunktet for familieundersøgelsen. Bibliotekaren Sigurd Bjeld, født 21. juni 1918 i København, er undersøgt grundigt, men der er ingen dokumenteret Viby-forbindelse. De to identiteter holdes adskilt, og bibliotekarens aner er ikke bekræftet som Viby-Sigurds aner.',
    citations: [cite('arkiv-2719910'), cite('oestjydsk-hjemstavn-1959', 'side 107')],
  },
];
