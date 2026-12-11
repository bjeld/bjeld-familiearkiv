import { events } from '../data/events';
import { people } from '../data/people';
import { openQuestions } from '../data/research-notes';
import { sources } from '../data/sources';
import type { EvidenceStatus, LifeEvent, Person, Portrait } from '../data/types';
import { formatDate, sortKey } from './dates';
import { childLinks, getPerson, parentLinks, partnerIn, portraitFor, ROOT_ID, unionsOf } from './graph';
import { PLACEHOLDER_TEXT } from './layout';
import { STATUS } from './status';

/**
 * Den filmiske fortælling genereres udelukkende fra arkivets data.
 *
 * Udgangspunktet er bibliotekaren og hans ægtefælle. Herfra følges
 * forældrerelationerne bagud, og personernes fødsler, vielser, navneskift,
 * erhverv og dødsfald sættes i kronologisk rækkefølge. Når nye personer
 * eller begivenheder lægges ind, kommer de automatisk med.
 *
 * Afviste og uafklarede oplysninger springes over, og efterkommere af
 * bibliotekaren medtages aldrig, fordi de kan være nulevende.
 */

export type StoryMood = 'åbning' | 'lys' | 'varm' | 'sorg' | 'håb' | 'afslutning';

export interface StoryScene {
  id: string;
  kind: 'titel' | 'kapitel' | 'begivenhed' | 'slut';
  kicker?: string;
  /** Hvem scenen handler om, når titlen ikke siger det. */
  subject?: string;
  title: string;
  lines: string[];
  personIds: string[];
  /** Den person, som "Se i arkivet" fører til. */
  focusId?: string;
  portrait?: Portrait;
  /** Stort, svagt årstal bag teksten. */
  backdropYear?: number;
  eventId?: string;
  status?: EvidenceStatus;
  mood: StoryMood;
}

/** Hvor mange slægtled bagud fortællingen følger (1 = forældre). */
const MAX_DEPTH = 4;
/** Øvre grænse for begivenhedsscener, så filmen ikke bliver for lang. */
const MAX_EVENT_SCENES = 30;

const EXCLUDED: EvidenceStatus[] = ['afvist', 'uafklaret'];
const STORY_TYPES: LifeEvent['type'][] = ['fødsel', 'vielse', 'navneændring', 'død'];
const PRIORITY: Partial<Record<LifeEvent['type'], number>> = {
  fødsel: 5, vielse: 5, navneændring: 6, død: 5, erhverv: 2, flytning: 2, fotografi: 3, uddannelse: 1,
};
const GENERATION = ['Bibliotekaren og hans hustru', 'Forældrene', 'Bedsteforældrene', 'Oldeforældrene', 'Tipoldeforældrene'];

const usable = (s: EvidenceStatus) => !EXCLUDED.includes(s);

/** Personerne i fortællingen med deres slægtled (0 = bibliotekaren og ægtefælle). */
export function storyLine(): Map<string, number> {
  const depth = new Map<string, number>([[ROOT_ID, 0]]);
  const queue: string[] = [ROOT_ID];

  // Ægtefæller til hovedpersonen – og deres forældre som slægtled 1.
  for (const u of unionsOf(ROOT_ID)) {
    if (!usable(u.status)) continue;
    const spouse = partnerIn(u, ROOT_ID);
    if (!depth.has(spouse)) {
      depth.set(spouse, 0);
      queue.push(spouse);
    }
  }

  while (queue.length) {
    const id = queue.shift()!;
    const d = depth.get(id)!;
    if (d >= MAX_DEPTH) continue;
    for (const l of parentLinks(id)) {
      if (!usable(l.status) || depth.has(l.parentId)) continue;
      if (getPerson(l.parentId).group === 'uafklaret-identitet') continue;
      depth.set(l.parentId, d + 1);
      queue.push(l.parentId);
    }
  }
  return depth;
}

function yearsBetween(a: LifeEvent | undefined, b: LifeEvent): number | undefined {
  if (!a?.date.year || !b.date.year) return undefined;
  if (a.date.precision !== 'exact' || b.date.precision !== 'exact') return undefined;
  const months = (b.date.year - a.date.year) * 12 + ((b.date.month ?? 1) - (a.date.month ?? 1));
  return months;
}

/** Små børn af personerne i fortællingen, der døde inden to år. */
function infantDeaths(line: Map<string, number>): LifeEvent[] {
  const out: LifeEvent[] = [];
  for (const [id, d] of line) {
    if (d === 0) continue; // aldrig bibliotekarens efterkommere
    for (const l of childLinks(id)) {
      if (!usable(l.status) || line.has(l.childId)) continue;
      const birth = events.find((e) => e.type === 'fødsel' && e.personIds.includes(l.childId));
      const death = events.find((e) => e.type === 'død' && e.personIds.includes(l.childId));
      if (!death || !usable(death.status)) continue;
      const months = yearsBetween(birth, death);
      if (months != null && months < 24) out.push(death);
    }
  }
  return out;
}

/** Sætninger om selve forskningsarbejdet hører til arkivet, ikke til fortællingen. */
const RESEARCH_META = /fejlaflæs|genlæs|kontroller|indførsel|registeret|registrering|aflæs|katalog|digital|tidligere|rettet|bygger på|ifølge|kilde|ikke fundet|ikke bekræftet|matcher|læst|angivet|materialet|kendes|folketælling|udgaven|identificerer|indførsl|Kraks|telefonbog|Arkiv B|titelskift/i;

function firstSentences(text: string | undefined, max = 170): string | undefined {
  if (!text) return undefined;
  // Del kun ved sætningsslut – ikke efter ordenstal som “19. oktober”.
  const parts = text.split(/(?<=[^\d\s][.!?])\s+(?=[A-ZÆØÅ“])/).filter((p) => !RESEARCH_META.test(p));
  let out = '';
  for (const p of parts) {
    if ((out + p).length > max && out) break;
    out += (out ? ' ' : '') + p;
  }
  return out.trim() || undefined;
}

/** Navn – med fødselsår, hvis en anden person i arkivet har samme navn. */
let currentLine: Map<string, number> = new Map();

function displayName(id: string): string {
  const p = getPerson(id);
  if ([...currentLine.keys()].filter((x) => getPerson(x).name === p.name).length < 2) return p.name;
  const b = events.find((e) => e.type === 'fødsel' && e.personIds.includes(id));
  return b?.date.year ? `${p.name} (f. ${b.date.year})` : p.name;
}

const nameList = (ids: string[]) => {
  const names = ids.map(displayName);
  return names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} og ${names[names.length - 1]}`;
};

function ageAtDeath(personId: string, death: LifeEvent): string | undefined {
  const birth = events.find((e) => e.type === 'fødsel' && e.personIds.includes(personId) && usable(e.status));
  if (!birth?.date.year || !death.date.year) return undefined;
  const months = yearsBetween(birth, death);
  if (months != null && months < 24) {
    const weeks = Math.round(months * 4.35);
    return months < 3 ? `${weeks} uger gammel` : `${months} måneder gammel`;
  }
  const years = death.date.year - birth.date.year;
  const exact = birth.date.precision === 'exact' && death.date.precision === 'exact';
  return exact ? `${years - (death.date.month! * 100 + death.date.day! < birth.date.month! * 100 + birth.date.day! ? 1 : 0)} år gammel` : `omkring ${years} år gammel`;
}

function parentsSentence(p: Person): string | undefined {
  const links = parentLinks(p.id).filter((l) => usable(l.status));
  if (!links.length) return undefined;
  const word = p.sex === 'F' ? 'Datter' : p.sex === 'M' ? 'Søn' : 'Barn';
  return `${word} af ${nameList(links.map((l) => l.parentId))}.`;
}

function moodFor(e: LifeEvent): StoryMood {
  switch (e.type) {
    case 'død':
    case 'begravelse':
      return 'sorg';
    case 'vielse':
      return 'varm';
    case 'navneændring':
    case 'fødsel':
      return 'håb';
    default:
      return 'lys';
  }
}

function eventScene(e: LifeEvent, line: Map<string, number>): StoryScene {
  const inLine = e.personIds.filter((id) => line.has(id));
  const main = getPerson(inLine[0] ?? e.personIds[0]);
  let title = e.title;
  const lines: string[] = [];
  const desc = firstSentences(e.description);

  switch (e.type) {
    case 'fødsel': {
      title = `${displayName(main.id)} fødes`;
      lines.push(desc ?? parentsSentence(main) ?? '');
      break;
    }
    case 'vielse': {
      const couple = e.personIds.slice(0, 2);
      title = `${nameList(couple)} bliver gift`;
      if (desc) lines.push(desc);
      break;
    }
    case 'død': {
      title = `${displayName(main.id)} dør`;
      const age = ageAtDeath(main.id, e);
      if (age) lines.push(`${main.sex === 'F' ? 'Hun' : main.sex === 'M' ? 'Han' : 'Barnet'} blev ${age}.`);
      if (desc) lines.push(desc);
      break;
    }
    default: {
      if (desc) lines.push(desc);
    }
  }

  // Kun et foto, der er taget efter begivenheden – aldrig et voksenportræt ved en fødsel.
  const portrait =
    e.type === 'fødsel'
      ? undefined
      : e.personIds.map((id) => portraitFor(getPerson(id))).find((p) => p && (p.date?.year ?? 0) >= (e.date.year ?? 0) - 15);
  const kicker = [formatDate(e.date), e.place].filter(Boolean).join(' · ');
  return {
    id: `scene-${e.id}`,
    kind: 'begivenhed',
    kicker,
    subject: ['fødsel', 'vielse', 'død'].includes(e.type) ? undefined : nameList(inLine.length ? inLine : [main.id]),
    title,
    lines: lines.filter(Boolean),
    personIds: e.personIds,
    focusId: main.id,
    portrait,
    backdropYear: e.date.year,
    eventId: e.id,
    status: e.status,
    mood: moodFor(e),
  };
}

/** Bygger hele fortællingen fra de aktuelle data. */
export function buildStory(): StoryScene[] {
  const line = storyLine();
  currentLine = line;

  const picked = new Map<string, LifeEvent>();
  for (const e of events) {
    if (!usable(e.status) || e.date.precision === 'unknown' || e.date.year == null) continue;
    // Hovedpersonen – ved vielser begge parter – skal tilhøre fortællingen; et forloverskab er ikke nok.
    const principals = e.type === 'vielse' ? e.personIds.slice(0, 2) : e.personIds.slice(0, 1);
    if (!principals.some((id) => line.has(id))) continue;
    // Begivenheder, der også handler om bibliotekarens efterkommere, udelades.
    if (e.personIds.some((id) => !line.has(id) && getPerson(id).group === 'uafklaret-identitet')) continue;
    if (STORY_TYPES.includes(e.type) || (e.familyTimeline && e.type !== 'registrering' && e.type !== 'bopæl' && e.type !== 'omtale')) {
      picked.set(e.id, e);
    }
  }
  for (const e of infantDeaths(line)) picked.set(e.id, e);

  // Hold filmen i en overskuelig længde: skær de mindst vigtige fra.
  const depthOf = (e: LifeEvent) => Math.min(...e.personIds.map((id) => line.get(id) ?? MAX_DEPTH + 1));
  // Vigtige begivenhedstyper og nære slægtled vægtes højest.
  const score = (e: LifeEvent) => (PRIORITY[e.type] ?? 0) * 2 - depthOf(e) * 2.5 + (e.status === 'kirkebog' ? 1 : 0);
  let chosen = [...picked.values()];
  if (chosen.length > MAX_EVENT_SCENES) {
    const keep = new Set(
      [...chosen]
        .sort((a, b) => score(b) - score(a) || sortKey(b.date) - sortKey(a.date))
        .slice(0, MAX_EVENT_SCENES)
        .map((e) => e.id),
    );
    chosen = chosen.filter((e) => keep.has(e.id));
  }
  chosen.sort((a, b) => sortKey(a.date) - sortKey(b.date) || a.id.localeCompare(b.id));

  const years = chosen.map((e) => e.date.year!).filter(Boolean);
  const first = Math.min(...years);
  const last = Math.max(...years);
  const generations = Math.max(...line.values()) + 1;

  const scenes: StoryScene[] = [
    {
      id: 'titel',
      kind: 'titel',
      kicker: 'Bjeld-familiens arkiv',
      title: 'Fra Hansen til Bjeld',
      lines: [
        `${generations} slægtled · ${first}–${last}`,
        `Fortalt ud fra ${sources.length} kilder og ${events.length} registrerede begivenheder.`,
      ],
      personIds: [],
      mood: 'åbning',
    },
  ];

  // Kapitelkort, når en ny (yngre) generation træder ind.
  let youngest = Infinity;
  for (const e of chosen) {
    const depths = e.personIds.map((id) => line.get(id)).filter((d): d is number => d != null);
    const d = depths.length ? Math.max(...depths) : youngest;
    if (d < youngest) {
      const members = [...line].filter(([, x]) => x === d).map(([id]) => id);
      if (youngest !== Infinity || d === Math.max(...line.values())) {
        scenes.push({
          id: `kapitel-${d}`,
          kind: 'kapitel',
          kicker: GENERATION[d] ?? `${d}. slægtled`,
          title: nameList(members.slice(0, 4)) + (members.length > 4 ? ' m.fl.' : ''),
          lines: [],
          personIds: members,
          backdropYear: e.date.year,
          mood: 'åbning',
        });
      }
      youngest = d;
    }
    scenes.push(eventScene(e, line));
  }

  scenes.push({
    id: 'slut',
    kind: 'slut',
    kicker: 'Historien fortsætter',
    title: '– men ikke her',
    lines: [
      `${PLACEHOLDER_TEXT['u-sigurd-vibeke'] ?? 'Efterkommere vises ikke'}.`,
      `Fortællingen er en kandidatgren og ikke bekræftet som brugerens aner. ${openQuestions.length} spørgsmål står stadig åbne i arkivet.`,
      'Filmen er sammensat automatisk af arkivets data og ændrer sig, når nye fund lægges ind.',
    ],
    personIds: [],
    mood: 'afslutning',
  });

  return scenes;
}

/** Hvor længe en scene vises, i millisekunder. */
export function sceneDuration(s: StoryScene): number {
  if (s.kind === 'kapitel') return 4000;
  const chars = s.title.length + s.lines.join(' ').length;
  return Math.min(11000, Math.max(5500, 2800 + chars * 42));
}

export const statusNote = (s: EvidenceStatus | undefined) => (s ? STATUS[s].short : undefined);

/** Personer i fortællingen – til test og fejlfinding. */
export const storyPeople = (): Person[] => [...storyLine().keys()].map(getPerson).filter((p) => people.includes(p));
