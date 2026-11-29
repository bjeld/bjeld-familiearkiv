import type { HistDate, LifeEvent } from './types';
import { P, cite, glud, lorenzen78 } from './people';

const exact = (year: number, month: number, day: number): HistDate => ({ precision: 'exact', year, month, day });
const yearOnly = (year: number): HistDate => ({ precision: 'year', year });
const between = (year: number, toYear: number): HistDate => ({ precision: 'between', year, toYear });

const kristkirken = cite('ra-kristkirken-1918', 'side 33');
const viuf = cite('ra-viuf-1944', 'side 209, nr. 3');
const holmens = cite('ra-holmens-1915', 'side 198, nr. 87');
const hilmarFoedsel = cite('ra-svendborg-vorfrue-1884', 'side 82, nr. 23');
const ingerFoedsel = cite('ra-kolding-nikolaj-1890', 'side 203, nr. 130');
const emilDoed = cite('ra-svendborg-vorfrue-1917', 'side 81, nederste indførsel');
const lorenzen35 = cite('lorenzen-1942', 'side 35');

/**
 * Dokumenterede begivenheder. En adressebogs- eller telefonbogsårgang angiver
 * kun, at personen er registreret i den pågældende årgang – ikke en indflytningsdato.
 */
export const events: LifeEvent[] = [
  // ── Sigurd ──────────────────────────────────────────────────────
  { id: 'ev-sigurd-foedsel', type: 'fødsel', personIds: [P.sigurd], date: exact(1918, 6, 21), place: 'København (Kristkirken sogn)', title: 'Født i København', description: 'Forældrene Hilmar Hansen Bjeld, maskinist i Marinen, og Inger Kristine Juhl bor Røddinggade 9.', status: 'kirkebog', citations: [kristkirken], familyTimeline: true },
  { id: 'ev-sigurd-skole-1929', type: 'uddannelse', personIds: [P.sigurd, P.hilmar], date: yearOnly(1929), place: 'Fredericia', title: 'Elev i 4. forberedelsesklasse, Fredericia kommunale højere Almenskole', description: 'Opført med fødselsdato 21. juni 1918; faderen betegnet maskinmester.', status: 'fagbiografi', citations: [cite('fredericia-skole-1929')], familyTimeline: true },
  { id: 'ev-sigurd-student-1937', type: 'uddannelse', personIds: [P.sigurd], date: yearOnly(1937), place: 'Fredericia', title: 'Nysproglig student fra Fredericia kommunale højere Almenskole', description: 'Kendt fra skolens indbydelsesskrift 1938.', status: 'fagbiografi', citations: [cite('fredericia-skole-1938')], familyTimeline: true },
  { id: 'ev-sigurd-vibeke-vielse', type: 'vielse', personIds: [P.sigurd, P.vibeke], date: exact(1944, 7, 24), place: 'Viuf', title: 'Vielse i Viuf', description: 'Sigurd: ugift bibliotekar, bosat i Fredericia. Vibeke: lærerinde i Viuf, datter af Peter Margarth Ingwersen og Johanne Marie Hald.', status: 'kirkebog', citations: [viuf], familyTimeline: true },
  { id: 'ev-sigurd-bibliotekarstand-1950', type: 'erhverv', personIds: [P.sigurd], date: yearOnly(1950), title: 'Omtalt i Den danske Bibliotekarstand', status: 'fagbiografi', citations: [cite('bibliotekarstand-1950', 'side 16')] },
  { id: 'ev-sigurd-solbakkevej', type: 'bopæl', personIds: [P.sigurd], date: between(1953, 1955), place: 'Solbakkevej 53, Silkeborg', title: 'Registreret på Solbakkevej 53, Silkeborg', description: 'Adressebøgerne 1953–54 og 1954–55 samt telefonbogen 1954. Husnummeret er 53 – ikke OCR-fejlaflæsningen nr. 3.', status: 'vejviser', citations: [cite('ssa-1953-1954'), cite('ssa-1954-1955'), cite('tn-1954')], familyTimeline: true },
  { id: 'ev-sigurd-flytning-slesvigvej', type: 'flytning', personIds: [P.sigurd], date: between(1954, 1956), place: 'Silkeborg', title: 'Flytning fra Solbakkevej til Slesvigvej', description: 'Kan kun afgrænses mellem de relevante adressebogsårgange; ingen præcis dato er kendt.', status: 'vejviser', citations: [cite('ssa-1954-1955'), cite('ssa-1955-1956'), cite('tn-1955')] },
  { id: 'ev-sigurd-slesvigvej', type: 'bopæl', personIds: [P.sigurd], date: between(1955, 1959), place: 'Slesvigvej 14, Silkeborg', title: 'Registreret på Slesvigvej 14, Silkeborg', description: 'Adressebog 1955–56 samt telefonbøger 1955 og 1957 og rigstelefonkataloget 1959.', status: 'vejviser', citations: [cite('ssa-1955-1956'), cite('tn-1955'), cite('tn-1957'), cite('rigstelefon-1959')], familyTimeline: true },
  { id: 'ev-sigurd-interview-1956', type: 'omtale', personIds: [P.sigurd], date: exact(1956, 3, 3), title: 'Interview om tegnearbejde i Silkeborg Avis', description: 'Arkivhenvisning U3691. Selve artiklen er endnu ikke læst.', status: 'arkivkatalog', citations: [cite('arkiv-4328971')] },
  { id: 'ev-sigurd-portraet-1956', type: 'fotografi', personIds: [P.sigurd], date: yearOnly(1956), place: 'Silkeborg', title: 'Portrætfotografier af Sigurd (Silkeborg Avis)', description: 'Silkeborg Arkiv B27852 og B27854.', status: 'arkivkatalog', citations: [cite('arkiv-6720465'), cite('arkiv-6720533')], familyTimeline: true },
  { id: 'ev-sigurd-linaa-1959', type: 'omtale', personIds: [P.sigurd], date: yearOnly(1959), title: 'Tegning af Linå Kirke trykt i Østjydsk Hjemstavn', description: 'Side 107. Står i samme bind som en Viby-artikel af en anden forfatter – det dokumenterer ingen personlig Viby-forbindelse.', status: 'fagbiografi', citations: [cite('oestjydsk-hjemstavn-1959', 'side 107')] },
  { id: 'ev-sigurd-bibliotekarbiografi-1963', type: 'erhverv', personIds: [P.sigurd], date: yearOnly(1963), title: 'Stadsbibliotekar i Fredericia – omtalt i bibliotekarbiografi', status: 'fagbiografi', citations: [cite('bibliotekarbiografi-1963', 'side 31')] },
  { id: 'ev-sigurd-biblioteksbladet-1970', type: 'omtale', personIds: [P.sigurd], date: exact(1970, 5, 22), title: 'Rosende omtale i Biblioteksbladet – ifølge en forælders kalenderblad', description: 'Kalenderbladet i familiens egne papirer nævner kun “Sigurd” og kalder ham “en god Søn”. At det er bibliotekaren, er sandsynligt, men ikke bekræftet. Selve omtalen i Biblioteksbladet er ikke fundet.', status: 'sandsynlig', citations: [cite('privat-breve-1969-70', 'kalenderblad fredag 22. maj 1970')], familyTimeline: true },
  { id: 'ev-sigurd-doed', type: 'død', personIds: [P.sigurd], date: yearOnly(1997), title: 'Død', description: 'Kun dødsåret kendes, fra Silkeborg Arkivs registrering.', status: 'arkivkatalog', citations: [cite('arkiv-6720465')], familyTimeline: true },

  // ── Vibeke ──────────────────────────────────────────────────────
  { id: 'ev-vibeke-foedsel', type: 'fødsel', personIds: [P.vibeke], date: exact(1918, 9, 12), title: 'Født', description: 'Fødested ikke angivet i materialet. Egen fødselsindførsel ikke kontrolleret.', status: 'fagbiografi', citations: [cite('laererstand'), glud] },
  { id: 'ev-vibeke-laerer-1942', type: 'uddannelse', personIds: [P.vibeke], date: yearOnly(1942), title: 'Læreruddannet', status: 'fagbiografi', citations: [cite('laererstand')] },
  { id: 'ev-vibeke-bjerre-1942', type: 'erhverv', personIds: [P.vibeke], date: yearOnly(1942), place: 'Bjerre børnehjem og Allerup', title: 'Ansat ved Bjerre børnehjem og i Allerup', status: 'fagbiografi', citations: [cite('laererstand')] },
  { id: 'ev-vibeke-rungsted', type: 'erhverv', personIds: [P.vibeke], date: between(1943, 1944), place: 'Rungsted', title: 'Ansat i Rungsted', status: 'fagbiografi', citations: [cite('laererstand')] },
  { id: 'ev-vibeke-silkeborg-1954', type: 'erhverv', personIds: [P.vibeke], date: yearOnly(1954), place: 'Silkeborg', title: 'Ansat i Silkeborg (fra 1954)', status: 'fagbiografi', citations: [cite('laererstand')] },
  { id: 'ev-vibeke-skansevej-1963', type: 'erhverv', personIds: [P.vibeke], date: yearOnly(1963), place: 'Fredericia', title: 'Ved Skansevejens Skole i Fredericia (fra 1963)', status: 'fagbiografi', citations: [cite('laererstand')], familyTimeline: true },

  // ── Hilmar ──────────────────────────────────────────────────────
  { id: 'ev-hilmar-foedsel', type: 'fødsel', personIds: [P.hilmar], date: exact(1884, 5, 1), place: 'Svendborg (Vor Frue sogn)', title: 'Født i Svendborg', description: 'Indført som Hilmar Hansen, søn af fotograf Hans Peter Emil Hansen og Petrine Frederikke Christiansen (29 år). Familien boede på Møllergade.', status: 'kirkebog', citations: [hilmarFoedsel] },
  { id: 'ev-hilmar-daab', type: 'dåb', personIds: [P.hilmar], date: exact(1884, 7, 13), place: 'Svendborg Vor Frue', title: 'Døbt', status: 'kirkebog', citations: [hilmarFoedsel] },
  { id: 'ev-navnebevis-1907', type: 'navneændring', personIds: [P.hilmar, P.emilie], date: exact(1907, 5, 4), place: 'Svendborg Byfogedkontor', title: 'Navnet Bjeld tilføjet ved navnebevis', description: 'Marginalnote i fødselsindførslen. Svendborg Byfogeds navneforandringsmateriale er katalogiseret, men ikke digitalt tilgængeligt.', status: 'kirkebog', citations: [hilmarFoedsel, cite('ra-svendborg-vorfrue-1885', 'side 257, nr. 71')] },
  { id: 'ev-hilmar-tjeneste-1911', type: 'erhverv', personIds: [P.hilmar], date: exact(1911, 1, 1), title: 'Tjenestetiltrædelse i Marinen', description: 'Maskinist ved Minedepotafdelingen. Findes i Søværnets håndbøger 1912–1920, ikke i den undersøgte 1921-årgang.', status: 'fagbiografi', citations: [cite('hfs-1919', 'side 42, nr. 105')] },
  { id: 'ev-hilmar-inger-vielse', type: 'vielse', personIds: [P.hilmar, P.inger], date: exact(1915, 5, 22), place: 'Holmens Kirke, København', title: 'Vielse i Holmens Kirke', status: 'kirkebog', citations: [holmens], familyTimeline: true },
  { id: 'ev-hilmar-telefon-1919', type: 'registrering', personIds: [P.hilmar], date: yearOnly(1919), place: 'Røddinggade 9, København', title: 'Hilmar Bjeld, maskinist, i telefonhåndbogen', status: 'vejviser', citations: [cite('telefonhaandbog-1919')], familyTimeline: true },
  { id: 'ev-hilmar-marineforening-1943', type: 'omtale', personIds: [P.hilmar], date: yearOnly(1943), place: 'Fredericia', title: '“Maskinmester Bjeld” i Marineforeningens Fredericia-afdeling', description: 'Sandsynligvis Hilmar, men fornavnet mangler.', status: 'sandsynlig', citations: [cite('udnbr-1943', 'side 49')] },

  // ── Inger ───────────────────────────────────────────────────────
  { id: 'ev-foraeldre-kalenderblad-1970', type: 'omtale', personIds: [P.hilmar, P.inger], date: exact(1970, 5, 22), place: 'formentlig Fredericia', title: 'Kalenderblad: “Han er en god Søn, som jeg holder meget af”', description: 'Skrevet af en forælder til en Sigurd. Det er uafklaret, om skriveren er Hilmar eller Inger, og om Sigurd her er bibliotekaren. Hvis ja, levede mindst én af forældrene i maj 1970.', status: 'uafklaret', citations: [cite('privat-breve-1969-70', 'kalenderblad 21.–22. maj 1970')] },
  { id: 'ev-inger-foedsel', type: 'fødsel', personIds: [P.inger], date: exact(1890, 10, 19), place: 'Kolding (Sankt Nikolaj sogn)', title: 'Født i Kolding', description: 'Datter af murer Christian Jessen Juhl og Helene Kamilla Knudsen (30 år). Rettet fra den tidligere fejlaflæsning 7. oktober.', status: 'kirkebog', citations: [ingerFoedsel] },
  { id: 'ev-inger-daab', type: 'dåb', personIds: [P.inger], date: exact(1890, 11, 23), place: 'Kolding', title: 'Hjemmedøbt', status: 'kirkebog', citations: [ingerFoedsel] },
  { id: 'ev-inger-fredericia-1921', type: 'erhverv', personIds: [P.inger], date: exact(1921, 2, 1), title: 'Overflyttet fra København T. til Fredericia T.', description: 'Telefonassistent i telefonvæsenet.', status: 'fagbiografi', citations: [cite('pt-aarbog-1958')], familyTimeline: true },
  { id: 'ev-inger-afsked-1957', type: 'erhverv', personIds: [P.inger], date: exact(1957, 6, 30), title: 'Afsked fra telefonvæsenet', status: 'fagbiografi', citations: [cite('pt-aarbog-1958')], familyTimeline: true },

  // ── Hans Peter Emil Hansen ──────────────────────────────────────
  { id: 'ev-emil-foedsel', type: 'fødsel', personIds: [P.emil], date: exact(1853, 6, 26), place: 'Svendborg (Vor Frue sogn)', title: 'Født i Svendborg', description: 'Forældrenes fulde navne har ikke fået en sikker transskription.', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1853', 'side 43, nr. 29')] },
  { id: 'ev-emil-daab', type: 'dåb', personIds: [P.emil], date: exact(1853, 10, 2), place: 'Svendborg Vor Frue', title: 'Døbt', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1853', 'side 43, nr. 29')] },
  { id: 'ev-emil-register-1903', type: 'registrering', personIds: [P.emil, P.petrine], date: yearOnly(1903), place: 'Svendborg', title: 'Opført i Svendborgs kommunale indbyggerregister', status: 'kommunalt', citations: [cite('svendborg-register-1903')] },
  { id: 'ev-emil-doed', type: 'død', personIds: [P.emil], date: exact(1917, 2, 22), place: 'Svendborg Amtssygehus, Sankt Nikolaj sogn', title: 'Død på Svendborg Amtssygehus', description: 'Efterlader hustruen Anna Sofie Christiansen; første hustru Petrine omtales som afdød.', status: 'kirkebog', citations: [emilDoed] },
  { id: 'ev-emil-begravelse', type: 'begravelse', personIds: [P.emil], date: exact(1917, 2, 27), place: 'Svendborg Kirkegård, Vor Frue sogn', title: 'Begravet', status: 'kirkebog', citations: [emilDoed] },

  // ── Petrine ─────────────────────────────────────────────────────
  { id: 'ev-petrine-foedsel', type: 'fødsel', personIds: [P.petrine], date: exact(1854, 5, 30), place: 'Tebstrup', title: 'Født i Tebstrup (ifølge indbyggerregister)', description: 'Ikke kirkebogsverificeret.', status: 'kommunalt', citations: [cite('svendborg-register-1903')] },
  { id: 'ev-petrine-doed', type: 'død', personIds: [P.petrine], date: { precision: 'before', year: 1917, month: 2, day: 22 }, title: 'Død', description: 'Omtales som afdød første hustru i Hans Peter Emil Hansens dødsindførsel. Den præcise dødsdato er ikke fundet.', status: 'kirkebog', citations: [emilDoed] },

  // ── Hilmars søskende ────────────────────────────────────────────
  { id: 'ev-jens-foedsel', type: 'fødsel', personIds: [P.jens], date: exact(1878, 11, 13), place: 'Svendborg Vor Frue', title: 'Født i Svendborg', description: 'Søn af fotograf Hans Peter Emil Hansen og Petrine Frederikke Christensen, 24 år. Forældrene boede på Torvet. Erstatter det tidligere omtrentlige “1870’erne”.', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1878', 'side 30, nr. 80')] },
  { id: 'ev-jens-daab', type: 'dåb', personIds: [P.jens], date: exact(1879, 1, 16), place: 'Svendborg Vor Frue', title: 'Døbt i kirken', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1878', 'side 30, nr. 80')] },
  { id: 'ev-jens-register-1893', type: 'registrering', personIds: [P.jens, P.roma, P.emil], date: yearOnly(1893), place: 'Møllergade 50, Svendborg', title: 'Opført i indbyggerregisteret som børn af H. P. E. Hansen', description: 'Jens står som “Jens Kristen Alfred Hansen”, 14 år, fotografelev; Roma som 10 år.', status: 'kommunalt', citations: [cite('svendborg-register-1893', 'trykt side 163, PDF-side 8')] },
  { id: 'ev-tvillinger-foedsel', type: 'fødsel', personIds: [P.roma, P.elna], date: exact(1882, 11, 8), place: 'Svendborg Vor Frue', title: 'Tvillingerne Roma og Elna fødes', description: 'Døtre af fotograf Hans Peter Emil Hansen og Petrine Frederikke Christensen, 28 år, Møllergade. En klamme mærket “Tvillinger” forbinder de to indførsler (nr. 80 og 81). Romas dato erstatter det tidligere omtrentlige ca. 1883.', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1882', 'side 226, nr. 80–81')] },
  { id: 'ev-tvillinger-hjemmedaab', type: 'dåb', personIds: [P.roma, P.elna], date: exact(1882, 11, 12), place: 'Svendborg', title: 'Hjemmedøbt', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1882', 'side 226, nr. 80–81')] },
  { id: 'ev-elna-doed', type: 'død', personIds: [P.elna], date: exact(1883, 1, 21), place: 'Svendborg Vor Frue', title: 'Død, 10 uger gammel', description: 'Beskrevet som tvillingdatter af fotograf Emil Hansen, Møllergade. Ingen dødsårsag er dokumenteret.', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1883-doede', 'side 103, nr. 5')] },
  { id: 'ev-elna-begravelse', type: 'begravelse', personIds: [P.elna], date: exact(1883, 1, 24), place: 'Svendborg Vor Frue', title: 'Begravet', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1883-doede', 'side 103, nr. 5')] },
  { id: 'ev-roma-fremstillet', type: 'dåb', personIds: [P.roma], date: exact(1883, 3, 7), place: 'Svendborg Vor Frue', title: 'Fremstillet i kirken', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1882', 'side 226, nr. 81')] },
  { id: 'ev-emilie-foedsel', type: 'fødsel', personIds: [P.emilie], date: exact(1885, 12, 22), place: 'Svendborg Vor Frue', title: 'Født', description: 'Fødselsåret 1886 i et kommunalt register er korrigeret til 1885 efter den originale kirkebog.', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1885', 'side 257, nr. 71')] },
  { id: 'ev-emilie-daab', type: 'dåb', personIds: [P.emilie], date: exact(1886, 3, 24), place: 'Svendborg Vor Frue', title: 'Døbt', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1885', 'side 257, nr. 71')] },
  { id: 'ev-emilie-seminarie-1915', type: 'uddannelse', personIds: [P.emilie], date: yearOnly(1915), place: 'Silkeborg', title: 'Seminarieelev i Silkeborg', status: 'kommunalt', citations: [cite('silkeborg-mandtal-1915')] },
  { id: 'ev-emilie-dimission-1916', type: 'uddannelse', personIds: [P.emilie], date: yearOnly(1916), title: 'Dimitteret som lærer', status: 'fagbiografi', citations: [cite('seminariebiografi', 'side 162')] },
  { id: 'ev-svend-foedsel', type: 'fødsel', personIds: [P.svend], date: exact(1888, 5, 17), place: 'Svendborg Vor Frue', title: 'Født', description: 'Indførslen står fejlagtigt blandt pigerne; drengesiden har en krydshenvisning (side 121).', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1888', 'side 283, nr. 28'), cite('ra-svendborg-vorfrue-1888-dreng', 'side 121')] },
  { id: 'ev-svend-daab', type: 'dåb', personIds: [P.svend], date: exact(1888, 7, 1), place: 'Svendborg Vor Frue', title: 'Døbt', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1888', 'side 283, nr. 28')] },
  { id: 'ev-svend-navnebevis', type: 'navneændring', personIds: [P.svend], date: { precision: 'unknown' }, title: 'Navnet Bjeld tilføjet', description: 'Marginalnotens navnebevisdato kræver yderligere kontrol.', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1888', 'side 283, nr. 28')] },
  { id: 'ev-rikard-foedsel', type: 'fødsel', personIds: [P.rikard], date: exact(1890, 3, 25), place: 'Svendborg Vor Frue', title: 'Født', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1890', 'side 143, nr. 24')] },
  { id: 'ev-rikard-daab', type: 'dåb', personIds: [P.rikard], date: exact(1890, 4, 27), place: 'Svendborg Vor Frue', title: 'Døbt', status: 'kirkebog', citations: [cite('ra-svendborg-vorfrue-1890', 'side 143, nr. 24')] },
  { id: 'ev-rikard-navnebevis', type: 'navneændring', personIds: [P.rikard], date: exact(1905, 5, 4), title: 'Navnet Bjeld tilføjet (foreløbig aflæsning)', description: 'Marginalnotens dato ser foreløbigt ud til at være 4. maj 1905 – afviger fra Hilmars og Emilies 1907. Ikke harmoniseret.', status: 'uafklaret', citations: [cite('ra-svendborg-vorfrue-1890', 'side 143, nr. 24')] },
  { id: 'ev-rikard-telegraf-1930', type: 'erhverv', personIds: [P.rikard], date: yearOnly(1930), title: 'R. H. Bjeld i Post- og Telegrafvæsenets årbog', description: 'Samme fødselsdato som Rikard.', status: 'fagbiografi', citations: [cite('pt-aarbog-1930', 'side 130')] },

  // ── Juhl/Knudsen ────────────────────────────────────────────────
  { id: 'ev-helene-foedsel', type: 'fødsel', personIds: [P.helene], date: { precision: 'about', year: 1860, derivation: '30 år ved datterens fødsel i 1890' }, title: 'Født', description: 'Kun omtrentligt fødselsår; ingen præcis dato er udledt af aldersangivelsen.', status: 'kirkebog', citations: [ingerFoedsel] },
  { id: 'ev-christian-vejviser-1887', type: 'registrering', personIds: [P.christianJuhl], date: yearOnly(1887), place: 'Kolding', title: '“C. Juhl, murersvend” i Kolding Vejviser', description: 'Sandsynligt, men ubekræftet spor.', status: 'sandsynlig', citations: [cite('kolding-vejviser-1887')] },

  // ── Ingwersen/Hald ──────────────────────────────────────────────
  { id: 'ev-peter1887-foedsel', type: 'fødsel', personIds: [P.peter1887], date: exact(1887, 10, 8), title: 'Født', status: 'trykt', citations: [lorenzen78, cite('koldingwiki-peter')] },
  { id: 'ev-peter-johanne-vielse', type: 'vielse', personIds: [P.peter1887, P.johanneHald], date: exact(1913, 10, 5), place: 'Viuf', title: 'Vielse i Viuf', description: 'Vielsesdatoen bygger på trykt slægtshistorie.', status: 'trykt', citations: [lorenzen78] },
  { id: 'ev-peter1887-portraet-1956', type: 'fotografi', personIds: [P.peter1887], date: yearOnly(1956), title: 'Portræt (Kolding Folkeblad)', description: 'Kolding Stadsarkiv B5225.', status: 'arkivkatalog', citations: [cite('koldingwiki-peter')] },
  { id: 'ev-peter1887-doed', type: 'død', personIds: [P.peter1887], date: exact(1962, 9, 4), title: 'Død', description: 'Dødsdatoen kendes fra lokalhistorisk registrering (Lorenzen-udgaven er fra 1942).', status: 'arkivkatalog', citations: [cite('koldingwiki-peter')] },
  { id: 'ev-johanneHald-foedsel', type: 'fødsel', personIds: [P.johanneHald], date: exact(1879, 10, 29), place: 'Breum', title: 'Født i Breum', description: 'Egen fødselsindførsel ikke kontrolleret.', status: 'trykt', citations: [lorenzen78, cite('glud', 'side 37–38')] },
  { id: 'ev-wilhelm1914-foedsel', type: 'fødsel', personIds: [P.wilhelm1914], date: exact(1914, 7, 8), title: 'Født', status: 'trykt', citations: [glud] },
  { id: 'ev-wilhelm1914-doed', type: 'død', personIds: [P.wilhelm1914], date: exact(2003, 10, 18), title: 'Død', status: 'arkivkatalog', citations: [cite('koldingwiki-wilhelm')] },
  { id: 'ev-bodil-foedsel', type: 'fødsel', personIds: [P.bodil], date: exact(1916, 3, 3), title: 'Født', status: 'trykt', citations: [glud] },
  { id: 'ev-kirsten-foedsel', type: 'fødsel', personIds: [P.kirsten], date: exact(1920, 2, 24), title: 'Født', status: 'trykt', citations: [glud] },
  { id: 'ev-vilhelm1861-foedsel', type: 'fødsel', personIds: [P.vilhelm1861], date: exact(1861, 7, 9), title: 'Født', status: 'trykt', citations: [lorenzen35, lorenzen78] },
  { id: 'ev-vilhelm-johanne-vielse', type: 'vielse', personIds: [P.vilhelm1861, P.johanneLorenzen], date: exact(1886, 10, 14), place: 'Bredstrup', title: 'Vielse i Bredstrup', status: 'trykt', citations: [lorenzen35, lorenzen78] },
  { id: 'ev-vilhelm1861-doed', type: 'død', personIds: [P.vilhelm1861], date: exact(1905, 4, 20), title: 'Død', status: 'trykt', citations: [lorenzen35, lorenzen78] },
  { id: 'ev-johanneLorenzen-foedsel', type: 'fødsel', personIds: [P.johanneLorenzen], date: exact(1863, 2, 6), title: 'Født', status: 'trykt', citations: [lorenzen35, lorenzen78] },
  { id: 'ev-johanneLorenzen-doed', type: 'død', personIds: [P.johanneLorenzen], date: exact(1941, 12, 28), title: 'Død', status: 'trykt', citations: [lorenzen35, lorenzen78] },
];

export const eventsForPerson = (personId: string) => events.filter((e) => e.personIds.includes(personId));
