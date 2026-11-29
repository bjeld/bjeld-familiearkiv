import { events } from '../data/events';
import { P, people, personById } from '../data/people';
import { portraitById } from '../data/portraits';
import { identityHypotheses, parentChild, unions } from '../data/relationships';
import type { Citation, EvidenceStatus, LifeEvent, ParentChild, Person, Union } from '../data/types';
import { formatYear, sortKey } from './dates';
import { STATUS_ORDER } from './status';

export const ROOT_ID: string = P.sigurd;

export interface Filters {
  showSideBranches: boolean;
  showPrinted: boolean;
}

export const DEFAULT_FILTERS: Filters = { showSideBranches: true, showPrinted: true };

export const getPerson = (id: string): Person => {
  const p = personById.get(id);
  if (!p) throw new Error(`Ukendt person-ID: ${id}`);
  return p;
};

export const portraitFor = (p: Person) => (p.portraitId ? portraitById.get(p.portraitId) : undefined);

/** Svageste status (højest i rækkefølgen) blandt flere. */
export function weakest(statuses: EvidenceStatus[]): EvidenceStatus {
  return statuses.reduce((a, b) => (STATUS_ORDER.indexOf(b) > STATUS_ORDER.indexOf(a) ? b : a), statuses[0] ?? 'uafklaret');
}

export const parentLinks = (childId: string): ParentChild[] =>
  parentChild.filter((r) => r.childId === childId).sort((a, b) => (a.role === 'far' ? -1 : 1) - (b.role === 'far' ? -1 : 1));

export const childLinks = (parentId: string): ParentChild[] => parentChild.filter((r) => r.parentId === parentId);

export function unionsOf(personId: string): Union[] {
  return unions
    .filter((u) => u.partners.includes(personId))
    .sort((a, b) => (a.orderFor === personId ? a.order ?? 0 : 0) - (b.orderFor === personId ? b.order ?? 0 : 0));
}

export const partnerIn = (u: Union, personId: string) => (u.partners[0] === personId ? u.partners[1] : u.partners[0]);

export interface ChildGroup {
  /** Familieenhed, når begge forældre er dokumenteret for barnet. */
  union?: Union;
  /** Når kun én forælder er dokumenteret. */
  singleParentId?: string;
  children: { person: Person; links: ParentChild[] }[];
}

/** Børn grupperet pr. familieenhed. Børn uden dokumenteret anden forælder står i egen gruppe. */
export function childGroups(personId: string): ChildGroup[] {
  const groups: ChildGroup[] = unionsOf(personId).map((u) => ({ union: u, children: [] }));
  const single: ChildGroup = { singleParentId: personId, children: [] };
  for (const link of childLinks(personId)) {
    const child = getPerson(link.childId);
    const links = parentLinks(link.childId);
    const g = link.unionId ? groups.find((x) => x.union?.id === link.unionId) : undefined;
    (g ?? single).children.push({ person: child, links });
  }
  for (const g of [...groups, single]) g.children.sort((a, b) => birthKey(a.person.id) - birthKey(b.person.id));
  return single.children.length ? [...groups, single] : groups;
}

export function siblings(personId: string): { person: Person; shared: string[] }[] {
  const parents = parentLinks(personId).map((l) => l.parentId);
  const map = new Map<string, string[]>();
  for (const pid of parents) {
    for (const l of childLinks(pid)) {
      if (l.childId === personId) continue;
      map.set(l.childId, [...(map.get(l.childId) ?? []), pid]);
    }
  }
  return [...map.entries()]
    .map(([id, shared]) => ({ person: getPerson(id), shared }))
    .sort((a, b) => birthKey(a.person.id) - birthKey(b.person.id));
}

export const eventsOf = (personId: string): LifeEvent[] =>
  events.filter((e) => e.personIds.includes(personId)).sort((a, b) => sortKey(a.date) - sortKey(b.date));

export const vitalEvent = (personId: string, type: LifeEvent['type']) => events.find((e) => e.type === type && e.personIds.includes(personId));

function birthKey(personId: string): number {
  const b = vitalEvent(personId, 'fødsel');
  return b ? sortKey(b.date) : Number.POSITIVE_INFINITY;
}

/** "1884 – ?" o.l. Ukendte datoer bliver aldrig opfundet. */
export function lifespan(personId: string): string {
  const b = formatYear(vitalEvent(personId, 'fødsel')?.date);
  const d = formatYear(vitalEvent(personId, 'død')?.date);
  if (!b && !d) return 'Livsdata ukendte';
  return `${b ?? '?'} – ${d ?? '?'}`;
}

export const identityLinksFor = (personId: string) => identityHypotheses.filter((h) => h.personA === personId || h.personB === personId);

/** Alle kildehenvisninger, der vedrører personen, med hvad de belægger. */
export function citationsForPerson(personId: string): { citation: Citation; about: string; status: EvidenceStatus }[] {
  const p = getPerson(personId);
  const out: { citation: Citation; about: string; status: EvidenceStatus }[] = [];
  for (const e of eventsOf(personId)) for (const c of e.citations) out.push({ citation: c, about: e.title, status: e.status });
  for (const l of parentLinks(personId)) for (const c of l.citations) out.push({ citation: c, about: `${l.role === 'far' ? 'Far' : 'Mor'}: ${getPerson(l.parentId).name}`, status: l.status });
  for (const l of childLinks(personId)) for (const c of l.citations) out.push({ citation: c, about: `Barn: ${getPerson(l.childId).name}`, status: l.status });
  for (const u of unionsOf(personId)) for (const c of u.citations) out.push({ citation: c, about: `Familieenhed med ${getPerson(partnerIn(u, personId)).name}`, status: u.status });
  for (const o of p.occupations) for (const c of o.citations) out.push({ citation: c, about: `Erhverv: ${o.value}`, status: o.status });
  for (const r of p.residences) for (const c of r.citations) out.push({ citation: c, about: `Bopæl: ${r.value.place}`, status: r.status });
  for (const v of p.variants) for (const c of v.citations) out.push({ citation: c, about: `Navneform: ${v.value}`, status: v.status });
  return out;
}

/**
 * Synlige personer i overblikket ud fra filtre. Personer, der kun er forbundet
 * via skjulte relationer, skjules også. Den uafklarede Viby-identitet vises altid.
 */
export function visibleSet(filters: Filters): { persons: Set<string>; unions: Union[]; links: ParentChild[] } {
  const okStatus = (s: EvidenceStatus) => filters.showPrinted || s !== 'trykt';
  const okPerson = (id: string) => filters.showSideBranches || !getPerson(id).sideBranch;
  const us = unions.filter((u) => okStatus(u.status) && u.partners.every(okPerson));
  const ls = parentChild.filter((l) => okStatus(l.status) && okPerson(l.parentId) && okPerson(l.childId));
  const adj = new Map<string, string[]>();
  const add = (a: string, b: string) => {
    adj.set(a, [...(adj.get(a) ?? []), b]);
    adj.set(b, [...(adj.get(b) ?? []), a]);
  };
  us.forEach((u) => add(u.partners[0], u.partners[1]));
  ls.forEach((l) => add(l.parentId, l.childId));
  const seen = new Set<string>([ROOT_ID]);
  const queue = [ROOT_ID];
  while (queue.length) {
    const cur = queue.shift()!;
    for (const n of adj.get(cur) ?? []) if (!seen.has(n)) (seen.add(n), queue.push(n));
  }
  for (const p of people) if (p.group === 'uafklaret-identitet') seen.add(p.id);
  return {
    persons: seen,
    unions: us.filter((u) => u.partners.every((id) => seen.has(id))),
    links: ls.filter((l) => seen.has(l.parentId) && seen.has(l.childId)),
  };
}
