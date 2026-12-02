import type { Source } from './types';

const RA = 'https://api.rigsarkivet.dk/ao/v1/images/';

/**
 * Kilder fra den tidligere undersøgelse. Ingen af dem er genkontrolleret
 * i forbindelse med opbygningen af denne præsentation.
 */
export const sources: Source[] = [
  // ── Sigurd og Vibeke ────────────────────────────────────────────
  { id: 'ra-kristkirken-1918', title: 'Kristkirken, København – kirkebog 1918, fødte', kind: 'kirkebog', url: RA + '25485873', repository: 'Rigsarkivet', year: '1918' },
  { id: 'ra-viuf-1944', title: 'Viuf sogn – kirkebog 1944, viede', kind: 'kirkebog', url: RA + '28962298', repository: 'Rigsarkivet', year: '1944' },
  { id: 'bibliotekarstand-1950', title: 'Den danske Bibliotekarstand 1950', kind: 'fagbiografi', url: 'https://slaegtsbibliotek.dk/929072.pdf', repository: 'Danskernes Historie Online / Slægtsforskernes Bibliotek', year: '1950' },
  { id: 'bibliotekarbiografi-1963', title: 'Bibliotekarbiografi 1963', kind: 'fagbiografi', url: 'https://slaegtsbibliotek.dk/2024/943966.pdf', repository: 'Slægtsforskernes Bibliotek', year: '1963' },
  { id: 'tn-1962', title: 'Silkeborg telefonbog 1962', kind: 'vejviser', url: 'https://silkeborgarkiv.dk/wp-content/uploads/2015/01/tn1962.pdf', repository: 'Silkeborg Arkiv', year: '1962' },
  { id: 'kraks-1964-fredericia', title: 'Kraks Vejviser 1964, provinsregister, Fredericia', kind: 'vejviser', url: 'https://cld.bz/QtM9RFu/34/', repository: 'Kraks Vejviser', year: '1964' },
  { id: 'arkiv-6720465', title: 'Silkeborg Arkiv B27852 – portræt af bibliotekar Sigurd Bjeld (arkiv.dk)', kind: 'arkivregistrering', url: 'https://arkiv.dk/vis/6720465', repository: 'Silkeborg Arkiv', year: '1956' },
  { id: 'arkiv-6720533', title: 'Silkeborg Arkiv B27854 – yderligere portræt af Sigurd Bjeld (arkiv.dk)', kind: 'arkivregistrering', url: 'https://arkiv.dk/vis/6720533', repository: 'Silkeborg Arkiv', year: '1956' },
  { id: 'laererstand', title: 'Danmarks Lærerstand', kind: 'fagbiografi', url: 'https://slaegtsbibliotek.dk/2025/947666.pdf', repository: 'Slægtsforskernes Bibliotek' },

  // ── Hilmar og Inger ─────────────────────────────────────────────
  { id: 'ra-svendborg-vorfrue-1884', title: 'Svendborg Vor Frue – kirkebog, fødte 1884 (med marginalnote om navnebevis)', kind: 'kirkebog', url: RA + '30805392', repository: 'Rigsarkivet', year: '1884' },
  { id: 'ra-holmens-1915', title: 'Holmens sogn, København – kirkebog 1915, viede', kind: 'kirkebog', url: RA + '25221489', repository: 'Rigsarkivet', year: '1915' },
  { id: 'hfs-1919', title: 'Haandbog for Søværnet 1919', kind: 'årbog', url: 'https://www.marinehist.dk/hfs/1919-HfS.pdf', repository: 'Marinehistorisk Selskab', year: '1919', note: 'Hilmar findes i årgangene 1912–1920, men ikke i den undersøgte 1921-årgang.' },
  { id: 'udnbr-1943', title: 'Under Dannebrog 1943', kind: 'årbog', url: 'https://marinehist.dk/orlogsbib/tidsskrifter/UDNBR/1943.pdf', repository: 'Marinehistorisk Selskab', year: '1943' },
  { id: 'ra-kolding-nikolaj-1890', title: 'Kolding Sankt Nikolaj – kirkebog 1890, fødte', kind: 'kirkebog', url: RA + '74108338', repository: 'Rigsarkivet', year: '1890' },
  { id: 'ra-kolding-nikolaj-1887', title: 'Kolding Sankt Nikolaj – kontraministerialbog 1882–1887, fødte kvindekøn 1887', kind: 'kirkebog', url: RA + '27824525', repository: 'Rigsarkivet', year: '1887', note: 'Billedserie 165644, opslag 254.' },
  { id: 'ra-kolding-nikolaj-1895', title: 'Kolding Sankt Nikolaj – kontraministerialbog 1892–1899, fødte mandkøn 1895', kind: 'kirkebog', url: RA + '27825019', repository: 'Rigsarkivet', year: '1895', note: 'Billedserie 165648, opslag 102.' },
  { id: 'ra-kolding-nikolaj-viede-1882', title: 'Kolding Sankt Nikolaj – kontraministerialbog, viede 1882–1891', kind: 'kirkebog', url: RA + '27824553', repository: 'Rigsarkivet', year: '1882–1891', note: 'Billedserie 165645. Gennemgået i opslag 11–50 (billeder 27824553–27824592).' },
  { id: 'ra-soender-stenderup-viede-1883', title: 'Sønder Stenderup – kontraministerialbog 1883–1891, viede', kind: 'kirkebog', url: RA + '28551748', repository: 'Rigsarkivet', year: '1883–1891', note: 'Billedserie 170073, opslag 51–53.' },
  { id: 'ft-1901-kolding', title: 'Folketælling 1901, Kolding, Hospitalsbanke (matrikel 205k)', kind: 'folketælling', url: RA + '2755010', repository: 'Rigsarkivet', year: '1901', note: 'Billedserie 24006. En tidligere billedreference (12143085) var forkert koblet.' },
  { id: 'ra-foens-1860', title: 'Føns – kontraministerialbog 1835–1876, fødte kvindekøn 1860', kind: 'kirkebog', url: RA + '30396049', repository: 'Rigsarkivet', year: '1860', note: 'Billedserie 179219, opslag 59.' },
  { id: 'ra-dover-1958', title: 'Dover – kontraministerialbog 1958–1963, døde mandkøn 1958', kind: 'kirkebog', url: RA + '27049984', repository: 'Rigsarkivet', year: '1958', note: 'Billedserie 160993, opslag 84.' },
  { id: 'ft-1930-dover', title: 'Folketælling 1930, Skanderborg Amt, Hjelmslev Herred, Dover Sogn (Ry og Ry Stationsby)', kind: 'folketælling', url: 'https://arkivalieronline.rigsarkivet.dk/da/billedviser?bsid=101773', repository: 'Rigsarkivet', year: '1930', note: 'Ry-afsnittene, billeder 16148989–16149022.' },
  { id: 'ry-lokalarkiv-b286', title: 'Ry Lokalarkiv B286 – fødselsdagsfest på Hotel Himmelbjerget 1955 (arkiv.dk)', kind: 'arkivregistrering', url: 'https://arkiv.dk/vis/2664899', repository: 'Ry Lokalarkiv', year: '1955', note: 'Kun billedregistreringen er brugt. Gengivelsesretten fremgår ikke, så fotografiet er ikke kopieret.' },
  { id: 'ry-lokalarkiv-b1644', title: 'Ry Lokalarkiv B1644 – kvinder fra Ryegnen på udflugt til Himmelbjerget 1937 (arkiv.dk)', kind: 'arkivregistrering', url: 'https://arkiv.dk/vis/2914674', repository: 'Ry Lokalarkiv', year: '1937', note: 'Kun billedregistreringen er brugt.' },
  { id: 'arkiv-soeg-juhl', title: 'Arkiv.dk – søgeresultat “juhl” med adressefotografi af Jørgen og Elvira Juhl', kind: 'arkivregistrering', url: 'https://arkiv.dk/soeg?page=11&searchstring=juhl' },
  { id: 'kraks-1940-gartnere', title: 'Kraks Vejviser 1940, Handelskalender, fagregister Gartnere', kind: 'vejviser', url: 'https://cld.bz/FzL2cGe/899', repository: 'Kraks Vejviser', year: '1940' },
  { id: 'tn-1961', title: 'Silkeborg-egnens telefonbog 1961', kind: 'vejviser', url: 'https://silkeborgarkiv.dk/wp-content/uploads/2015/01/tn1961.pdf#page=121', repository: 'Silkeborg Arkiv', year: '1961' },
  { id: 'tn-1968', title: 'Silkeborg-egnens telefonbog 1968', kind: 'vejviser', url: 'https://silkeborgarkiv.dk/wp-content/uploads/2015/01/tn1968.pdf#page=139', repository: 'Silkeborg Arkiv', year: '1968' },
  { id: 'silkeborg-adressebog-1955', title: 'Silkeborg skatte- og adressebog 1955–56 (Ejnar Juhl Larsen)', kind: 'vejviser', year: '1955–1956', note: 'Ikke registreret med link i rapporten.' },
  { id: 'ra-aarhus-vorfrue-1902', title: 'Aarhus Vor Frue – kirkebog 1900–1903, fødte kvindekøn 1902', kind: 'kirkebog', url: RA + '29192801', repository: 'Rigsarkivet', year: '1902', note: 'Billedserie 173512, opslag 281.' },
  { id: 'ra-randers-morten-1923', title: 'Randers Sankt Morten – kirkebog 1922–1930, viede 1923', kind: 'kirkebog', url: RA + '28169721', repository: 'Rigsarkivet', year: '1923', note: 'Billedserie 167761, opslag 71.' },
  { id: 'ra-randers-morten-viede-1899', title: 'Randers Sankt Morten – kirkebog, viede 1899', kind: 'kirkebog', url: RA + '28163322', repository: 'Rigsarkivet', year: '1899', note: 'Billedserie 167742. Læst s. 25 og 43 (billeder 28163322 og 28163340) samt orienteringsopslag s. 30 og 45.' },
  { id: 'gedcom-honoria', title: 'Privat slægtstræ (gedcom.slaegt.dk) – Honoria Johanne Vedele Møller og forældre', kind: 'privat slægtstræ', url: 'https://gedcom.slaegt.dk/?fil=1&person=62442', note: 'Forældrenes sider: person 62444 og 62443. De giver ingen selvstændige præcise livsdatoer.' },
  { id: 'ra-soeg-juhl', title: 'Rigsarkivet, Søg i Samlingerne – afskrifter, søgning “Christian Jensen Juhl”', kind: 'arkivregistrering', url: 'https://soeg.rigsarkivet.dk/afskrifter?s%C3%B8g=Christian%20Jensen%20Juhl&skabeloner=87&side=0&resultater=100', repository: 'Rigsarkivet', note: 'Søgesvarene var ikke udtømmende; kun de første 100 resultater blev hentet.' },
  { id: 'juhl-navneliste', title: 'Privat Juhl-navneliste (russjuhl)', kind: 'privat slægtstræ', url: 'https://members.cruzio.com/~russjuhl/JuhlList.htm' },
  { id: 'ra-svendborg-vorfrue-1832', title: 'Svendborg Vor Frue – kirkebog, fødte 1831–1832', kind: 'kirkebog', url: RA + '30803402', repository: 'Rigsarkivet', year: '1831–1832', note: 'Billedserie 181419. Læst s. 124–125 og 129–130.' },
  { id: 'ra-svendborg-nikolaj-1832', title: 'Svendborg Sankt Nikolaj – kirkebog, fødte 1831–1832', kind: 'kirkebog', url: RA + '30792713', repository: 'Rigsarkivet', year: '1831–1832', note: 'Billedserie 181374. Læst s. 70–71 og 73–74.' },
  { id: 'pt-aarbog-1958', title: 'Post- og Telegrafvæsenets årbog 1958', kind: 'årbog', url: 'https://slaegtsbibliotek.dk/922953.pdf', repository: 'Slægtsforskernes Bibliotek', year: '1958' },

  // ── Hans Peter Emil Hansen og børn ─────────────────────────────
  { id: 'ra-svendborg-vorfrue-1853', title: 'Svendborg Vor Frue – kirkebog 1853, fødte', kind: 'kirkebog', url: RA + '30804302', repository: 'Rigsarkivet', year: '1853' },
  { id: 'ra-svendborg-vorfrue-1917', title: 'Svendborg Vor Frue – kirkebog 1917, døde', kind: 'kirkebog', url: RA + '30808053', repository: 'Rigsarkivet', year: '1917' },
  { id: 'svendborg-register-1903', title: 'Svendborg kommunale indbyggerregister 1903', kind: 'kommunalt register', url: 'https://slaegtsbibliotek.dk/927407.pdf', repository: 'Slægtsforskernes Bibliotek', year: '1903' },
  { id: 'ra-svendborg-vorfrue-1878', title: 'Svendborg Vor Frue – kirkebog, fødte mandkøn 1878', kind: 'kirkebog', url: RA + '30805340', repository: 'Rigsarkivet', year: '1878' },
  { id: 'ra-svendborg-vorfrue-1882', title: 'Svendborg Vor Frue – kirkebog, fødte kvindekøn 1882', kind: 'kirkebog', url: RA + '30805536', repository: 'Rigsarkivet', year: '1882' },
  { id: 'ra-svendborg-vorfrue-1883-doede', title: 'Svendborg Vor Frue – kirkebog, døde kvindekøn 1883', kind: 'kirkebog', url: RA + '30805870', repository: 'Rigsarkivet', year: '1883' },
  { id: 'svendborg-register-1893', title: 'Svendborg kommunale indbyggerregister 1893', kind: 'kommunalt register', url: 'https://slaegtsbibliotek.dk/920213.pdf', repository: 'Slægtsforskernes Bibliotek', year: '1893' },
  { id: 'fotohistorie-hansen', title: 'Fotohistorie.com – Hansen, Emil, Svendborg', kind: 'lokalhistorie', url: 'https://www.fotohistorie.com/hansen-emil-svendborg.html', repository: 'Fotohistorie.com' },
  { id: 'ra-svendborg-vorfrue-1885', title: 'Svendborg Vor Frue – kirkebog, fødte 1885', kind: 'kirkebog', url: RA + '30805572', repository: 'Rigsarkivet', year: '1885' },
  { id: 'silkeborg-mandtal-1915', title: 'Silkeborg mandtalslister 1915', kind: 'kommunalt register', url: 'https://historiskekilder.silkeborgarkiv.dk/mandtalslister?page=66', repository: 'Silkeborg Arkiv', year: '1915' },
  { id: 'seminariebiografi', title: 'Seminariebiografi (Silkeborg Seminarium)', kind: 'fagbiografi', url: 'https://slaegtsbibliotek.dk/2023/935582.pdf', repository: 'Slægtsforskernes Bibliotek' },
  { id: 'ra-svendborg-vorfrue-1888', title: 'Svendborg Vor Frue – kirkebog, fødte 1888 (pigesiden)', kind: 'kirkebog', url: RA + '30805598', repository: 'Rigsarkivet', year: '1888' },
  { id: 'ra-svendborg-vorfrue-1888-dreng', title: 'Svendborg Vor Frue – kirkebog, fødte drenge 1888 (krydshenvisning)', kind: 'kirkebog', url: RA + '30805431', repository: 'Rigsarkivet', year: '1888' },
  { id: 'ra-svendborg-vorfrue-1890', title: 'Svendborg Vor Frue – kirkebog, fødte 1890', kind: 'kirkebog', url: RA + '30805453', repository: 'Rigsarkivet', year: '1890' },
  { id: 'ra-svendborg-vorfrue-1880', title: 'Svendborg Vor Frue – kirkebog, fødte kvindekøn 1880', kind: 'kirkebog', url: RA + '30805506', repository: 'Rigsarkivet', year: '1880', note: 'Billedserie 181429, opslag 198.' },
  { id: 'svendborg-register-1893-del1', title: 'Svendborg kommunale indbyggerregister 1893, del 1', kind: 'kommunalt register', url: 'https://slaegtsbibliotek.dk/920212.pdf', repository: 'Slægtsforskernes Bibliotek', year: '1893' },
  { id: 'ra-svendborg-vorfrue-1868', title: 'Svendborg Vor Frue – kirkebog, fødte mandkøn 1868', kind: 'kirkebog', url: RA + '30805083', repository: 'Rigsarkivet', year: '1868' },
  { id: 'ra-svendborg-nikolaj-1893', title: 'Svendborg Sankt Nikolaj – kirkebog, viede 1893', kind: 'kirkebog', url: RA + '30794336', repository: 'Rigsarkivet', year: '1893' },
  { id: 'ra-ovsted-1854', title: 'Ovsted – kirkebog, fødte kvinder 1854', kind: 'kirkebog', url: RA + '74500597', repository: 'Rigsarkivet', year: '1854', note: 'Farveserie 400503, opslag 30.' },
  { id: 'ra-nyborg-1894-foedte', title: 'Nyborg – kirkebog, fødte kvindekøn 1894', kind: 'kirkebog', url: RA + '30580149', repository: 'Rigsarkivet', year: '1894', note: 'Billedserie 180298 (1892–1896), opslag 174.' },
  { id: 'ra-nyborg-1894-doede', title: 'Nyborg – kirkebog, døde kvindekøn 1894', kind: 'kirkebog', url: RA + '30580359', repository: 'Rigsarkivet', year: '1894', note: 'Billedserie 180298, opslag 384.' },
  { id: 'ra-nyborg-1896', title: 'Nyborg – kirkebog, fødte mandkøn 1896', kind: 'kirkebog', url: RA + '30580084', repository: 'Rigsarkivet', year: '1896', note: 'Billedserie 180298, opslag 109.' },
  { id: 'ra-nyborg-1898', title: 'Nyborg – kirkebog, fødte mandkøn 1898', kind: 'kirkebog', url: RA + '30580596', repository: 'Rigsarkivet', year: '1898', note: 'Billedserie 180301 (1897–1900), opslag 41.' },
  { id: 'ra-nyborg-1902', title: 'Nyborg – kirkebog, fødte kvindekøn 1902', kind: 'kirkebog', url: RA + '30581076', repository: 'Rigsarkivet', year: '1902', note: 'Billedserie 180302 (1901–1904), opslag 135.' },
  { id: 'ra-krogstrup-1922', title: 'Krogstrup – kirkebog 1908–1923, viede 1922', kind: 'kirkebog', url: RA + '25494621', repository: 'Rigsarkivet', year: '1922', note: 'Billedserie 153056, opslag 127.' },
  { id: 'ra-krogstrup-1895', title: 'Krogstrup – kirkebog 1892–1907, fødte kvindekøn 1895', kind: 'kirkebog', url: RA + '25494348', repository: 'Rigsarkivet', year: '1895', note: 'Billedserie 153055, opslag 48.' },
  { id: 'fotohistorie-preben', title: 'Fotohistorie.com – Hansen, Preben, Nyborg', kind: 'lokalhistorie', url: 'https://www.fotohistorie.com/hansen-preben-nyborg.html', repository: 'Fotohistorie.com', note: 'Fotografhistorisk sekundær kilde – ikke selvstændigt bevis for slægtskab.' },
  { id: 'gedcom-preben', title: 'Privat slægtstræ (gedcom.slaegt.dk) – Preben Jens Andreas Hansen og børneliste', kind: 'privat slægtstræ', url: 'https://gedcom.slaegt.dk/?fil=1&person=62426', note: 'Søgespor. Børnenes fødsler er siden kontrolleret i originale kirkebøger.' },
  { id: 'gedcom-hpe-1875', title: 'Privat slægtstræ (gedcom.slaegt.dk) – navnefælle Hans Peter Emil Hansen, født 1875', kind: 'privat slægtstræ', url: 'https://gedcom.slaegt.dk/?fil=5&person=2573', note: 'Afvist som fotografen: anden fødselsdato og andre forældre.' },
  { id: 'pt-aarbog-1930', title: 'Post- og Telegrafvæsenets årbog 1930', kind: 'årbog', url: 'https://slaegtsbibliotek.dk/931549.pdf', repository: 'Slægtsforskernes Bibliotek', year: '1930' },

  // ── Juhl/Knudsen ────────────────────────────────────────────────
  { id: 'kolding-vejviser-1887', title: 'Kolding Vejviser 1887', kind: 'vejviser', url: 'https://broad-sheep.files.svdcdn.com/production/files/publications/1887-hele-bogen.pdf?dm=1670331065', repository: 'Kolding Stadsarkiv', year: '1887' },
  { id: 'kolding-vejviser-1894', title: 'Kolding Vejviser 1894', kind: 'vejviser', url: 'https://broad-sheep.files.svdcdn.com/production/files/publications/1894-hele-bogen.pdf?dm=1670331781', repository: 'Kolding Stadsarkiv', year: '1894' },
  { id: 'handelsregister-1891', title: 'Samling af Anmeldelser til Handelsregistrene 1891, personregister (“Christian Jensen Juhl”)', kind: 'kommunalt register', url: 'https://tidsskrift.dk/Handelsregistrene/article/download/77974/112956?inline=1', year: '1891', note: 'Personregistret bruger formen Jensen, ligesom folketællingen 1901.' },

  { id: 'lf-vejviser-1923', title: 'Lolland-Falster Stifts Vejviser 1923–24 (Nakskov personregister)', kind: 'vejviser', url: 'https://slaegtsbibliotek.dk/2024/929950.pdf', repository: 'Slægtsforskernes Bibliotek', year: '1923–1924' },
  { id: 'danske-byer-maribo', title: 'Danske Byer og Sogne, bind 1, Maribo Amt', kind: 'fagbiografi', url: 'https://slaegtsbibliotek.dk/935229.pdf', repository: 'Slægtsforskernes Bibliotek' },
  { id: 'privatskolen-nakskov', title: 'Privatskolen Nakskov – skolens historie', kind: 'lokalhistorie', url: 'https://www.privatskolen-nakskov.dk/index.php/privatskolen-nakskovs-historie/', repository: 'Privatskolen Nakskov' },

  // ── Ingwersen/Hald ──────────────────────────────────────────────
  { id: 'lorenzen-1942', title: 'Slægten Lorenzen fra Rinkenæs, 3. udgave, 1942', kind: 'trykt slægtshistorie', url: 'https://slaegtsbibliotek.dk/909892.pdf', repository: 'Slægtsforskernes Bibliotek', year: '1942' },
  { id: 'glud', title: 'Stamtavle over Familien Glud gennem 400 Aar', kind: 'trykt slægtshistorie', url: 'https://slaegtsbibliotek.dk/909549.pdf', repository: 'Slægtsforskernes Bibliotek' },
  { id: 'koldingwiki-peter', title: 'KoldingWiki – Peter Ingwersen', kind: 'lokalhistorie', url: 'https://koldingwiki.dk/index.php?title=Peter_Ingwersen', repository: 'Kolding Stadsarkiv / KoldingWiki' },
  { id: 'koldingwiki-wilhelm', title: 'KoldingWiki – Wilhelm Johannes Ingwersen', kind: 'lokalhistorie', url: 'https://koldingwiki.dk/index.php?title=Wilhelm_Johannes_Ingwersen', repository: 'Kolding Stadsarkiv / KoldingWiki' },

  // ── Tidslinje: skole, vejvisere og telefonbøger ────────────────
  { id: 'telefonhaandbog-1919', title: 'Telefonhåndbog 1919 (København)', kind: 'vejviser', url: 'https://slaegtsbibliotek.dk/2024/941607.pdf', repository: 'Slægtsforskernes Bibliotek', year: '1919' },
  { id: 'fredericia-skole-1929', title: 'Fredericia kommunale højere Almenskole – skolemeddelelser 1929', kind: 'årbog', url: 'https://skolehistorie.dk/716323.pdf', repository: 'Skolehistorie.dk', year: '1929' },
  { id: 'fredericia-skole-1938', title: 'Fredericia kommunale højere Almenskole – indbydelsesskrift 1938 (studentereksamen 1937)', kind: 'årbog', url: 'https://skolehistorie.dk/720576.pdf', repository: 'Skolehistorie.dk', year: '1938' },
  { id: 'ssa-1953-1954', title: 'Silkeborg adressebog 1953–1954', kind: 'vejviser', url: 'https://silkeborgarkiv.dk/wp-content/uploads/2014/01/SSA1953-1954.pdf', repository: 'Silkeborg Arkiv', year: '1953–1954' },
  { id: 'ssa-1954-1955', title: 'Silkeborg adressebog 1954–1955', kind: 'vejviser', url: 'https://silkeborgarkiv.dk/wp-content/uploads/2014/01/SSA1954-1955.pdf', repository: 'Silkeborg Arkiv', year: '1954–1955' },
  { id: 'ssa-1955-1956', title: 'Silkeborg adressebog 1955–1956', kind: 'vejviser', url: 'https://silkeborgarkiv.dk/wp-content/uploads/2014/01/SSA1955-1956.pdf', repository: 'Silkeborg Arkiv', year: '1955–1956' },
  { id: 'tn-1954', title: 'Silkeborg telefonbog 1954', kind: 'vejviser', url: 'https://silkeborgarkiv.dk/wp-content/uploads/2015/01/tn1954.pdf', repository: 'Silkeborg Arkiv', year: '1954' },
  { id: 'tn-1955', title: 'Silkeborg telefonbog 1955', kind: 'vejviser', url: 'https://www.silkeborgarkiv.dk/wp-content/uploads/2015/01/tn1955.pdf', repository: 'Silkeborg Arkiv', year: '1955' },
  { id: 'tn-1957', title: 'Silkeborg telefonbog 1957', kind: 'vejviser', url: 'https://silkeborgarkiv.dk/wp-content/uploads/2015/01/tn1957.pdf', repository: 'Silkeborg Arkiv', year: '1957' },
  { id: 'rigstelefon-1959', title: 'Rigstelefonkatalog 1959', kind: 'vejviser', url: 'https://slaegtsbibliotek.dk/2025/953020.pdf', repository: 'Slægtsforskernes Bibliotek', year: '1959' },
  { id: 'oestjydsk-hjemstavn-1959', title: 'Østjydsk Hjemstavn 1959', kind: 'årbog', url: 'https://slaegtsbibliotek.dk/935059.pdf', repository: 'Slægtsforskernes Bibliotek', year: '1959' },

  // ── Arkivspor ───────────────────────────────────────────────────
  { id: 'arkiv-1352292', title: 'Fredericia Stadsarkiv A1932 – Kristian Bjeld (skitser, fotoalbums, løse fotos)', kind: 'arkivregistrering', url: 'https://arkiv.dk/vis/1352292', repository: 'Fredericia Stadsarkiv' },
  { id: 'arkiv-1350779', title: 'Fredericia Stadsarkiv A334 – bibliotekar Sigurd Bjeld (personarkiv)', kind: 'arkivregistrering', url: 'https://arkiv.dk/vis/1350779', repository: 'Fredericia Stadsarkiv' },
  { id: 'arkiv-4328971', title: 'Silkeborg Avis 3. marts 1956 – interview om tegnearbejde (U3691)', kind: 'arkivregistrering', url: 'https://arkiv.dk/vis/4328971', repository: 'Silkeborg Arkiv', year: '1956' },
  { id: 'laegdsrulle-1939', title: '1. Udskrivningskreds, Landrulle, Register til tilgangslister, 1. lægd, 1939 L – transskription (“Sigurd Bjeld”, L-5-1536)', kind: 'militært register', url: 'https://cs.rigsarkivet.dk/picture/view-values/666426?selectedTab=111', repository: 'Rigsarkivet', year: '1939' },
  { id: 'laegdsrulle-1939-original', title: '1. Udskrivningskreds, Landrulle, Register til tilgangslister, 1. lægd, 1939 L – originalopslag (billedserie 28997, opslag 23)', kind: 'militært register', url: RA + '3215133', repository: 'Rigsarkivet', year: '1939' },
  { id: 'finna-olsoni', title: 'Finlands Nationalbibliotek (Finna) – “Bjeld, Sigurd (1956–1965)”, tre breve til Emerik Olsoni', kind: 'arkivregistrering', url: 'https://www.finna.fi/Record/fonte.175638107609400_175644739636000', repository: 'Finlands Nationalbibliotek', year: '1956–1965', note: 'Arkivsignatur HBa:Coll-164-75. Kun katalogbeskrivelsen er læst.' },
  { id: 'ra-laegdsruller-oversigt', title: 'Rigsarkivet – oversigt over Københavns lægdsruller (Landrulle, tilgangslister)', kind: 'arkivregistrering', url: 'https://arkivalieronline.rigsarkivet.dk/da/other/other-collection/6', repository: 'Rigsarkivet' },
  { id: 'ra-svendborg-nikolaj-viede-1876', title: 'Svendborg Sankt Nikolaj – viede 1876–1888 (nye farvescanninger)', kind: 'kirkebog', url: RA + '79761804', repository: 'Rigsarkivet', note: 'Billedserie 440983, opslag 1–7 (79761804–79761810).' },
  { id: 'ra-svendborg-nikolaj-viede-1862', title: 'Svendborg Sankt Nikolaj – viede 1862–1875 (nye farvescanninger)', kind: 'kirkebog', url: RA + '79761610', repository: 'Rigsarkivet', note: 'Billedserie 440976, opslag 27–30 (79761610–79761613).' },
  { id: 'ra-svendborg-vorfrue-viede-1877', title: 'Svendborg Vor Frue – viede 1877, side 44–45', kind: 'kirkebog', url: RA + '30805284', repository: 'Rigsarkivet', year: '1877' },
  { id: 'ra-ovsted-viede-1846', title: 'Ovsted – viede 1846–1857', kind: 'kirkebog', url: RA + '74500415', repository: 'Rigsarkivet', note: 'Billedserie 400498, opslag 3–13 (74500415–74500425).' },
  { id: 'ra-ovsted-viede-1877', title: 'Ovsted – viede 1870–1891, opslag 10–12', kind: 'kirkebog', url: RA + '74500999', repository: 'Rigsarkivet', note: '74500999–74501001, side 316–321.' },
  { id: 'holme-tranbjerg-1953', title: 'Holme-Tranbjergs skatte- og adressebog 1953', kind: 'vejviser', url: 'https://usercontent.one/wp/lokalhistorie8270.dk/wp-content/uploads/2025/02/1953.pdf', repository: 'Højbjerg-Holme Lokalhistoriske Arkiv', year: '1953' },
  { id: 'ft-1921-roeddinggade-1', title: 'Folketælling 1921, Røddinggade 9 (opslag 1)', kind: 'folketælling', url: 'https://ao.sa.dk/ao/data.ashx?bid=13655602', repository: 'Rigsarkivet', year: '1921' },
  { id: 'ft-1921-roeddinggade-2', title: 'Folketælling 1921, Røddinggade 9 (opslag 2)', kind: 'folketælling', url: 'https://ao.sa.dk/ao/data.ashx?bid=13655603', repository: 'Rigsarkivet', year: '1921' },
  { id: 'ft-1921-roeddinggade-3', title: 'Folketælling 1921, Røddinggade 9 (opslag 3)', kind: 'folketælling', url: 'https://ao.sa.dk/ao/data.ashx?bid=13655604', repository: 'Rigsarkivet', year: '1921' },
  { id: 'viby-vejviser-940150', title: 'Viby-adressebog (eksempel)', kind: 'vejviser', url: 'https://slaegtsbibliotek.dk/2024/940150.pdf', repository: 'Slægtsforskernes Bibliotek' },
  { id: 'viby-vejviser-940151', title: 'Viby-adressebog (eksempel)', kind: 'vejviser', url: 'https://slaegtsbibliotek.dk/2024/940151.pdf', repository: 'Slægtsforskernes Bibliotek' },
  { id: 'viby-vejviser-940126', title: 'Viby-adressebog (eksempel)', kind: 'vejviser', url: 'https://slaegtsbibliotek.dk/2024/940126.pdf', repository: 'Slægtsforskernes Bibliotek' },
  { id: 'viby-vejviser-954986', title: 'Viby-adressebog (eksempel)', kind: 'vejviser', url: 'https://slaegtsbibliotek.dk/2026/954986.pdf', repository: 'Slægtsforskernes Bibliotek' },
  { id: 'viby-vejviser-954987', title: 'Viby-adressebog (eksempel)', kind: 'vejviser', url: 'https://slaegtsbibliotek.dk/2026/954987.pdf', repository: 'Slægtsforskernes Bibliotek' },
  { id: 'viby-vejviser-954988', title: 'Viby-adressebog (eksempel)', kind: 'vejviser', url: 'https://slaegtsbibliotek.dk/2026/954988.pdf', repository: 'Slægtsforskernes Bibliotek' },
  { id: 'viby-vejviser-940155', title: 'Viby-adressebog (eksempel)', kind: 'vejviser', url: 'https://slaegtsbibliotek.dk/2024/940155.pdf', repository: 'Slægtsforskernes Bibliotek' },
  { id: 'arkiv-2719910', title: 'Arkiv.dk – samlepost for Viby-adressebøger', kind: 'arkivregistrering', url: 'https://arkiv.dk/vis/2719910' },

  // ── Afvist Juhl/Birch-gren ──────────────────────────────────────
  { id: 'ra-kolding-aegteskabsbog-1925', title: 'Kolding Kommunes ægteskabsbog 1925 (borgerlige vielser)', kind: 'kommunalt register', url: RA + '47412726', repository: 'Rigsarkivet', year: '1925' },
  { id: 'olhus-I87965', title: 'Privat slægtstræ (olhus.dk) – person I87965', kind: 'privat slægtstræ', url: 'https://www.olhus.dk/getperson.php?personID=I87965&tree=tree1' },
  { id: 'olhus-I84567', title: 'Privat slægtstræ (olhus.dk) – person I84567', kind: 'privat slægtstræ', url: 'https://www.olhus.dk/getperson.php?personID=I84567&tree=tree1' },
  { id: 'olhus-I80334', title: 'Privat slægtstræ (olhus.dk) – person I80334', kind: 'privat slægtstræ', url: 'https://www.olhus.dk/getperson.php?personID=I80334&tree=tree1' },
  // ── Navnet Bjeld: historisk baggrund og navneopslag ────────────
  { id: 'pedersen-navnelov-2001', title: 'Karl Peder Pedersen: “Navnet – det er stadig Jensen” (om danske navneregler og navneforandring)', kind: 'faglitteratur', url: 'https://themis.dk/synopsis/docs/Artikler/Navnet_det_er_stadig_Jensen.html', repository: 'Personalhistorisk Tidsskrift 2001, s. 200–221 (gengivet på themis.dk)', year: '2001', note: 'Forfatterangivelsen bygger på gengivelsen på themis.dk.' },
  { id: 'lex-personnavn', title: 'Lex.dk – personnavn (lovgivning)', kind: 'faglitteratur', url: 'https://lex.dk/personnavn_(lovgivning)', repository: 'Den Store Danske / lex.dk' },
  { id: 'navneguiden-bjeld', title: 'Navneguiden – efternavnet Bjeld', kind: 'navneopslag', url: 'https://www.navneguiden.dk/efternavne/bjeld', repository: 'navneguiden.dk' },
  { id: 'ancestry-bjelde', title: 'Ancestry – Bjelde Surname Meaning', kind: 'navneopslag', url: 'https://www.ancestry.com/last-name-meaning/bjelde', repository: 'Ancestry.com', note: 'Kommerciel navneforklaring uden kildehenvisning.' },
  { id: 'myheritage-bjelde', title: 'MyHeritage – Bjelde Last Name', kind: 'navneopslag', url: 'https://lastnames.myheritage.com/last-name/bjelde', repository: 'MyHeritage', note: 'Kommerciel navneforklaring uden kildehenvisning.' },
  { id: 'krarup-1946', title: 'Preben Krarup: Juhl-stamtavle, 1946', kind: 'trykt slægtshistorie', year: '1946', note: 'Supplerende kontrolmateriale; intet link registreret i undersøgelsen.' },

  // ── Familiens egne papirer ─────────────────────────────────────
  { id: 'privat-breve-1969-70', title: 'Privat familiearkiv – håndskrevne breve, seddel og kalenderblade 1969–70', kind: 'privat familiearkiv', repository: 'Familiens egne gemmer', year: '1969–1970', note: 'Fotograferet i plastlommer. Aflæsningen er foreløbig og bygger på ét foto.' },
];

export const sourceById = new Map(sources.map((s) => [s.id, s]));
