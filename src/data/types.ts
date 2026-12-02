/**
 * Datamodel for Bjeld-familiens arkiv.
 *
 * Dokumentation knyttes til det enkelte udsagn (Claim) og den enkelte relation,
 * aldrig til personen som helhed.
 */

/** Dokumentationsstatus for et konkret udsagn eller en konkret relation. */
export type EvidenceStatus =
  | 'kirkebog' // Original kirkebog kontrolleret i undersøgelsen
  | 'kommunalt' // Kommunalt register
  | 'folketaelling' // Original folketællingsliste kontrolleret
  | 'fagbiografi' // Samtidig fagbiografi eller årbog
  | 'vejviser' // Samtidig vejviser, adresse- eller telefonbog
  | 'trykt' // Trykt slægtshistorie
  | 'arkivkatalog' // Arkivkatalog eller lokalhistorisk registrering
  | 'sandsynlig' // Sandsynligt, men ikke bekræftet
  | 'uafklaret' // Uafklaret
  | 'afvist'; // Afvist navneforveksling

export type DatePrecision =
  | 'exact' // Præcis dato
  | 'year' // Kun år
  | 'about' // Cirka (evt. årti)
  | 'before' // Før en dato
  | 'between' // Mellem to årstal (fx bogårgange)
  | 'unknown'; // Ukendt

export interface HistDate {
  precision: DatePrecision;
  year?: number;
  month?: number;
  day?: number;
  /** For 'between': slutår. */
  toYear?: number;
  /** For 'about': angiver et årti (fx 1870'erne). */
  decade?: boolean;
  /** Hvordan en omtrentlig dato er udledt, fx "10 år i 1893". */
  derivation?: string;
}

export interface Citation {
  sourceId: string;
  /** Side, indførselsnummer o.l. */
  locator?: string;
  note?: string;
}

export interface Claim<T> {
  value: T;
  status: EvidenceStatus;
  citations: Citation[];
  note?: string;
}

export type Sex = 'M' | 'F' | 'U';

/** Hvilken del af præsentationen personen hører til. */
export type PersonGroup =
  | 'kandidatgren' // Bibliotekarens dokumenterede familie
  | 'uafklaret-identitet'; // Sigurd Bjeld · Viby ved Aarhus

export interface Person {
  id: string;
  /** Visningsnavn, som det bruges i træet. */
  name: string;
  /** Fulde navn, så vidt kendt. */
  fullName: string;
  /** Pigenavn/efternavnstilføjelse til visning, fx "gift Bjeld". */
  nameNote?: string;
  /** Navnevarianter med kilde-/statusoplysning. */
  variants: Claim<string>[];
  sex: Sex;
  group: PersonGroup;
  /** Sidegren (søskende, ægtefæller til søskende m.m.) – kan skjules. */
  sideBranch?: boolean;
  /** Kort undertitel på kortet, fx "bibliotekaren". */
  epithet?: string;
  occupations: Claim<string>[];
  /** Historiske bopæle. Aldrig nuværende adresser. */
  residences: Claim<{ place: string; period?: string }>[];
  portraitId?: string;
  /** Konkrete usikkerheder og manglende oplysninger. */
  uncertainties: string[];
  /** Rettelser til tidligere aflæsninger, som skal bevares. */
  corrections?: string[];
  /** Fri forklaring til panelet. */
  summary?: string;
}

export type EventType =
  | 'fødsel'
  | 'dåb'
  | 'navneændring'
  | 'vielse'
  | 'død'
  | 'begravelse'
  | 'uddannelse'
  | 'erhverv'
  | 'bopæl'
  | 'flytning'
  | 'registrering'
  | 'fotografi'
  | 'omtale';

export interface LifeEvent {
  id: string;
  type: EventType;
  personIds: string[];
  date: HistDate;
  place?: string;
  /** Kort beskrivelse til tidslinjen. */
  title: string;
  description?: string;
  status: EvidenceStatus;
  citations: Citation[];
  /** Indgår i den samlede tidslinje for bibliotekarfamilien. */
  familyTimeline?: boolean;
}

/** En familieenhed: et ægteskab eller et forældrepar. Hvert ægteskab er sin egen enhed. */
export interface Union {
  id: string;
  partners: [string, string];
  kind: 'ægteskab' | 'forældrepar' | 'partner/ægtefælle';
  /** Rækkefølge for personer med flere ægteskaber, set fra `orderFor`. */
  order?: number;
  orderFor?: string;
  status: EvidenceStatus;
  citations: Citation[];
  marriageEventId?: string;
  note?: string;
}

/**
 * Et enkelt forælder–barn-forhold. Hver forælder registreres for sig,
 * så et barn aldrig automatisk får begge medlemmer af en familieenhed som forældre.
 */
export interface ParentChild {
  id: string;
  parentId: string;
  childId: string;
  role: 'far' | 'mor';
  /** Den familieenhed barnet visuelt hører under – kun når begge forældre er dokumenteret. */
  unionId?: string;
  status: EvidenceStatus;
  citations: Citation[];
  note?: string;
}

/** En mulig, men ubekræftet identitet mellem to person-ID'er. Aldrig en slægtslinje. */
export interface IdentityHypothesis {
  id: string;
  personA: string;
  personB: string;
  label: string;
  status: EvidenceStatus;
  explanation: string;
  citations: Citation[];
}

export type SourceKind =
  | 'kirkebog'
  | 'kommunalt register'
  | 'fagbiografi'
  | 'årbog'
  | 'vejviser'
  | 'trykt slægtshistorie'
  | 'arkivregistrering'
  | 'lokalhistorie'
  | 'privat slægtstræ'
  | 'folketælling'
  | 'militært register'
  | 'billede'
  | 'faglitteratur'
  | 'navneopslag'
  | 'privat familiearkiv';

export interface Source {
  id: string;
  title: string;
  kind: SourceKind;
  url?: string;
  repository?: string;
  year?: string;
  note?: string;
}

export interface Portrait {
  id: string;
  personId: string;
  file: string;
  width: number;
  height: number;
  /** CSS object-position for beskæring i små kort (bevarer proportioner). */
  focus: string;
  caption: string;
  date: HistDate;
  photographer?: string;
  archive: string;
  archiveRef?: string;
  sourcePageUrl: string;
  imageUrl: string;
  credit: string;
  identification: string;
  rightsNote: string;
  caveat?: string;
}
