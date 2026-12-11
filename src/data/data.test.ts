import { describe, expect, it } from 'vitest';
import { events } from './events';
import { P, people, personById } from './people';
import { portraits } from './portraits';
import { identityHypotheses, parentChild, unions } from './relationships';
import { corrections, openQuestions, rejectedConfusions, researchLeads } from './research-notes';
import { sourceById, sources } from './sources';
import type { Citation } from './types';
import { childGroups, DEFAULT_FILTERS, lifespan, parentLinks, unionsOf, visibleSet } from '../lib/graph';
import { formatDate, formatYear } from '../lib/dates';
import { computeLayout, emptyChildrenText } from '../lib/layout';

const allCitations = (): Citation[] => [
  ...events.flatMap((e) => e.citations),
  ...unions.flatMap((u) => u.citations),
  ...parentChild.flatMap((l) => l.citations),
  ...identityHypotheses.flatMap((h) => h.citations),
  ...people.flatMap((p) => [...p.occupations, ...p.residences, ...p.variants].flatMap((c) => c.citations)),
  ...openQuestions.flatMap((q) => q.citations),
  ...rejectedConfusions.flatMap((r) => r.citations),
  ...researchLeads.flatMap((r) => r.citations),
  ...corrections.flatMap((c) => c.citations),
];

describe('identiteter', () => {
  it('alle personer har entydige ID’er', () => {
    const ids = [...people.map((p) => p.id), ...rejectedConfusions.flatMap((r) => r.people.map((p) => p.id))];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('alle relationer og begivenheder peger på eksisterende personer', () => {
    for (const u of unions) u.partners.forEach((id) => expect(personById.has(id), id).toBe(true));
    for (const l of parentChild) [l.parentId, l.childId].forEach((id) => expect(personById.has(id), id).toBe(true));
    for (const e of events) e.personIds.forEach((id) => expect(personById.has(id), `${e.id}: ${id}`).toBe(true));
  });

  it('alle kildehenvisninger peger på kendte kilder', () => {
    for (const c of allCitations()) expect(sourceById.has(c.sourceId), c.sourceId).toBe(true);
    expect(new Set(sources.map((s) => s.id)).size).toBe(sources.length);
  });

  it('de to Peter Margarth Ingwersen holdes adskilt', () => {
    const peters = people.filter((p) => p.fullName === 'Peter Margarth Ingwersen');
    expect(peters.map((p) => p.id).sort()).toEqual([P.peter1887, P.peterAeldre].sort());
    const parentOfYounger = parentLinks(P.peter1887).map((l) => l.parentId);
    expect(parentOfYounger).not.toContain(P.peterAeldre);
    expect(parentLinks(P.vilhelm1861).map((l) => l.parentId)).toContain(P.peterAeldre);
    const elder = events.filter((e) => e.personIds.includes(P.peterAeldre) && e.type === 'fødsel');
    expect(elder).toHaveLength(1);
    expect(elder[0]).toMatchObject({ status: 'trykt', date: { year: 1819 } });
  });

  it('de to Inger Kristine Juhl holdes adskilt, og Juhl/Birch-grenen er ikke forbundet', () => {
    expect(people.filter((p) => p.fullName === 'Inger Kristine Juhl')).toHaveLength(1);
    const rejectedIds = new Set(rejectedConfusions.flatMap((r) => r.people.map((p) => p.id)));
    expect(rejectedIds.has('afvist-inger-kristine-juhl-1883')).toBe(true);
    const graphIds = [...unions.flatMap((u) => u.partners), ...parentChild.flatMap((l) => [l.parentId, l.childId]), ...events.flatMap((e) => e.personIds)];
    for (const id of graphIds) expect(rejectedIds.has(id)).toBe(false);
    const names = people.map((p) => p.fullName);
    for (const n of ['Andreas Pedersen Juhl', 'Lise/Llise Karentine Birch', 'Jens Peter Larsen', 'Niss Christensen Juhl']) expect(names).not.toContain(n);
  });

  it('Viby-identiteten forbliver uafklaret og uden slægtslinjer', () => {
    const viby = personById.get(P.sigurdViby)!;
    expect(viby.group).toBe('uafklaret-identitet');
    expect(unions.some((u) => u.partners.includes(P.sigurdViby))).toBe(false);
    expect(parentChild.some((l) => l.parentId === P.sigurdViby || l.childId === P.sigurdViby)).toBe(false);
    expect(events.some((e) => e.personIds.includes(P.sigurdViby))).toBe(false);
    expect(identityHypotheses).toHaveLength(1);
    expect(identityHypotheses[0].status).toBe('uafklaret');
    expect(identityHypotheses[0].label).toBe('Mulig samme person · ikke bekræftet');
  });

  it('Kristian Bjeld er ikke indsat som slægtning', () => {
    expect(people.some((p) => p.name.includes('Kristian'))).toBe(false);
  });
});

describe('relationer', () => {
  it('Jens, Elna og Roma har begge forældre fra originale fødselsindførsler', () => {
    for (const id of [P.jens, P.elna, P.roma]) {
      const links = parentLinks(id);
      expect(links.map((l) => l.parentId).sort()).toEqual([P.emil, P.petrine].sort());
      expect(links.every((l) => l.status === 'kirkebog' && l.unionId === 'u-emil-petrine')).toBe(true);
    }
  });

  it('Emil og Petrine har mindst otte dokumenterede børn', () => {
    const kids = parentChild.filter((l) => l.parentId === P.petrine).map((l) => l.childId);
    expect(kids.sort()).toEqual([P.jens, P.benny, P.elna, P.roma, P.hilmar, P.emilie, P.svend, P.rikard].sort());
  });

  it('Jens har Christian som hovedform og Kristen som variant, uden Bjeld', () => {
    const j = personById.get(P.jens)!;
    expect(j.name).toBe('Jens Christian Alfred Hansen');
    expect(j.variants.map((v) => v.value)).toContain('Jens Kristen Alfred Hansen');
    for (const id of [P.jens, P.elna, P.roma]) expect(personById.get(id)!.name).not.toMatch(/Bjeld/);
  });

  it('Elna og Roma er tvillinger, og Elna døde som spæd', () => {
    const born = (id: string) => events.find((e) => e.type === 'fødsel' && e.personIds.includes(id))!;
    expect(born(P.elna)).toBe(born(P.roma));
    expect(lifespan(P.elna)).toBe('1882 – 1883');
    expect(events.find((e) => e.id === 'ev-elna-doed')!.date).toMatchObject({ year: 1883, month: 1, day: 21 });
  });

  it('1939-registersporet er ikke knyttet til nogen person', () => {
    const l = researchLeads.find((x) => x.id === 'lead-laegdsrulle')!;
    expect(l.kind).toBe('registerspor');
    expect(l.personIds).toHaveLength(0);
  });

  it('Emils to ægteskaber er særskilte familieenheder i rigtig rækkefølge', () => {
    const us = unionsOf(P.emil);
    expect(us.map((u) => u.id)).toEqual(['u-emil-petrine', 'u-emil-annasofie']);
    expect(us.map((u) => u.order)).toEqual([1, 2]);
  });

  it('ingen børn er knyttet til Anna Sofie', () => {
    expect(parentChild.some((l) => l.parentId === P.annaSofie || l.unionId === 'u-emil-annasofie')).toBe(false);
    const g = childGroups(P.emil).find((x) => x.union?.id === 'u-emil-annasofie');
    expect(g?.children).toHaveLength(0);
  });

  it('Sigurd og Vibeke har ingen oprettede børn', () => {
    expect(parentChild.some((l) => l.parentId === P.sigurd || l.parentId === P.vibeke)).toBe(false);
  });

  it('Neisigs fornavn er ikke indsat', () => {
    expect(personById.get(P.neisig)!.fullName).not.toMatch(/Asger/);
  });

  it('Emil og Preben er brødre med samme kirkebogsbelagte forældre', () => {
    for (const id of [P.emil, P.preben]) {
      const ls = parentLinks(id);
      expect(ls.map((l) => l.parentId).sort()).toEqual([P.andrine, P.jensPeter].sort());
      expect(ls.every((l) => l.status === 'kirkebog')).toBe(true);
    }
    expect(parentLinks(P.jensPeter)).toHaveLength(0);
    expect(parentLinks(P.andrine)).toHaveLength(0);
    expect(events.some((e) => e.type === 'fødsel' && e.personIds.includes(P.andrine) && e.date.precision === 'exact')).toBe(false);
  });

  it('Petrines forældre er kun sandsynlige, fordi identifikationen bygger på registermatch', () => {
    const ls = parentLinks(P.petrine);
    expect(ls.map((l) => l.parentId).sort()).toEqual([P.christenC, P.karenKirstine].sort());
    expect(ls.every((l) => l.status === 'sandsynlig')).toBe(true);
  });

  it('Prebens sidegren har ingen senere generationer og ingen Bjeld-navne', () => {
    const branch = [P.preben, P.cecilie, P.ebba, P.ejnar, P.marie, P.holger, P.honoria, P.ester];
    for (const id of [P.ebba, P.ejnar, P.holger, P.ester, P.marie, P.honoria]) expect(parentChild.some((l) => l.parentId === id)).toBe(false);
    expect(parentLinks(P.honoria)).toHaveLength(0);
    expect(unions.find((u) => u.id === 'u-holger-honoria')!.status).toBe('kirkebog');
    for (const id of branch) expect(personById.get(id)!.name).not.toMatch(/Bjeld/);
    expect(parentLinks(P.ejnar).map((l) => l.parentId).sort()).toEqual([P.cecilie, P.preben].sort());
    expect(parentLinks(P.marie)).toHaveLength(0);
  });

  it('Ingers søskende og Helenes forældre er kirkebogsbelagt', () => {
    for (const id of [P.mariane, P.inger, P.jorgenJuhl]) {
      const ls = parentLinks(id);
      expect(ls.map((l) => l.parentId).sort()).toEqual([P.christianJuhl, P.helene].sort());
      expect(ls.every((l) => l.status === 'kirkebog' && l.unionId === 'u-christian-helene')).toBe(true);
    }
    const hl = parentLinks(P.helene);
    expect(hl.map((l) => l.parentId).sort()).toEqual([P.jorgenKnudsen, P.marenMargrethe].sort());
    expect(hl.every((l) => l.status === 'kirkebog')).toBe(true);
    expect(unions.find((u) => u.id === 'u-christian-helene')!.marriageEventId).toBe('ev-christian-helene-vielse');
  });

  it('Juhl-anerne: udlagt far oprettes ikke, og private forældre til Inger Magdalene indsættes ikke', () => {
    expect(parentLinks(P.christianJuhl).map((l) => l.parentId).sort()).toEqual([P.ingerMagdalene, P.jensClausen].sort());
    const jens = parentLinks(P.jensClausen);
    expect(jens.map((l) => l.parentId)).toEqual([P.gunder]);
    expect(people.some((p) => /Claus Juhl|Orlof|Benjamin Petersen/.test(p.name))).toBe(false);
    expect(parentLinks(P.ingerMagdalene)).toHaveLength(0);
  });

  it('Agnete Marie er Emils søster, men Koppel-familien er ikke oprettet', () => {
    expect(parentLinks(P.agnete).map((l) => l.parentId).sort()).toEqual([P.andrine, P.jensPeter].sort());
    expect(parentLinks(P.agnete).every((l) => l.status === 'kirkebog')).toBe(true);
    expect(people.some((p) => /Koppel/.test(p.name))).toBe(false);
    expect(unionsOf(P.agnete)).toHaveLength(0);
  });

  it('Rikard og Karen: ægteskabet er trykt belagt uden opfundet vielse, og Bernatovicz-drengene er ikke oprettet', () => {
    const u = unions.find((x) => x.id === 'u-rikard-karen')!;
    expect(u).toMatchObject({ kind: 'ægteskab', status: 'trykt' });
    expect(u.marriageEventId).toBeUndefined();
    expect(u.citations.map((c) => c.sourceId)).toContain('friis-doedsfald-1949');
    expect(people.some((p) => /Bernatovicz|Leonid|Oleg/.test(p.name))).toBe(false);
    expect(parentChild.some((l) => l.parentId === P.rikard || l.parentId === P.karenBjeld)).toBe(false);
    expect(events.find((e) => e.type === 'død' && e.personIds.includes(P.rikard))!.date).toEqual({ precision: 'exact', year: 1949, month: 2, day: 15 });
  });

  it('Lærer Neisig får ikke Asger som bevist navn', () => {
    const n = personById.get(P.neisig)!;
    expect(n.name).toBe('Lærer Neisig');
    expect(n.variants.filter((v) => /Asger/.test(v.value)).every((v) => v.status === 'sandsynlig')).toBe(true);
  });

  it('Sigurd og Vibekes efterkommere vises ikke, og pladsholderen siger hvorfor', () => {
    expect(emptyChildrenText(['u-sigurd-vibeke'])).toMatch(/nulevende/);
    expect(emptyChildrenText(['u-emil-annasofie'])).toBe('Børn endnu ikke dokumenteret');
    expect(sources.some((s) => /firmaregister|Lauridsen|El-erhverv/i.test(s.title))).toBe(false);
  });

  it('Juhl-sidegrenen indsætter hverken Ejner Juhl Larsen eller et usikkert pigenavn som fakta', () => {
    expect(people.some((p) => /Larsen/.test(p.name))).toBe(false);
    const elvira = personById.get(P.elvira)!;
    expect(elvira.name).not.toMatch(/Hansen/);
    expect(elvira.variants.filter((v) => /Hansen/.test(v.value)).every((v) => v.status === 'uafklaret')).toBe(true);
    for (const id of [P.mariane, P.jorgenJuhl, P.elvira]) {
      expect(personById.get(id)!.sideBranch).toBe(true);
      expect(parentChild.some((l) => l.parentId === id)).toBe(false);
    }
  });

  it('Benny har ingen Bjeld og hendes ægteskab er kun registerbelagt', () => {
    expect(personById.get(P.benny)!.name).not.toMatch(/Bjeld/);
    expect(unions.find((u) => u.id === 'u-benny-johannes')!.status).toBe('kommunalt');
    expect(parentLinks(P.johannesEmil)).toHaveLength(0);
  });

  it('forælder–barn-relationer med familieenhed stemmer med enhedens partnere', () => {
    for (const l of parentChild) {
      if (!l.unionId) continue;
      const u = unions.find((x) => x.id === l.unionId)!;
      expect(u.partners).toContain(l.parentId);
    }
  });
});

describe('datoer', () => {
  const birth = (id: string) => events.find((e) => e.type === 'fødsel' && e.personIds.includes(id))!;

  it('Emilies fødselsår er 1885', () => {
    expect(birth(P.emilie).date).toMatchObject({ precision: 'exact', year: 1885, month: 12, day: 22 });
  });

  it('Ingers fødselsdato er 19. oktober 1890', () => {
    expect(formatDate(birth(P.inger).date)).toBe('19. oktober 1890');
  });

  it('Solbakkevej er nr. 53', () => {
    const ev = events.find((e) => e.id === 'ev-sigurd-solbakkevej')!;
    expect(ev.place).toBe('Solbakkevej 53, Silkeborg');
    const res = personById.get(P.sigurd)!.residences.map((r) => r.value.place);
    expect(res).toContain('Solbakkevej 53, Silkeborg');
    expect(res.some((p) => /Solbakkevej 3\b/.test(p))).toBe(false);
  });

  it('aldersangivelser giver kun omtrentlige år', () => {
    expect(birth(P.roma).date).toEqual({ precision: 'exact', year: 1882, month: 11, day: 8 });
    expect(birth(P.andrine).date.precision).toBe('about');
    expect(birth(P.andrine).date.day).toBeUndefined();
    expect(birth(P.jensPeter).date).toMatchObject({ precision: 'about', year: 1826 });
    expect(formatDate({ precision: 'about', year: 1883, derivation: '10 år i 1893' })).toBe('ca. 1883');
  });

  it('“før”-datoer, årti og kun-år vises korrekt', () => {
    const petrineDeath = events.find((e) => e.id === 'ev-petrine-doed')!;
    expect(formatDate(petrineDeath.date)).toBe('før 22. februar 1917');
    expect(formatYear(petrineDeath.date)).toBe('før 1917');
    expect(formatDate({ precision: 'about', year: 1870, decade: true })).toBe('ca. 1870’erne');
    expect(formatDate(birth(P.jens).date)).toBe('13. november 1878');
    expect(lifespan(P.sigurd)).toBe('1918 – 1997');
    expect(lifespan(P.vibeke)).toBe('1918 – ?');
    expect(lifespan(P.andreasHald)).toBe('Livsdata ukendte');
  });

  it('ukendte datoer opfindes ikke', () => {
    for (const id of [P.andreasHald, P.anneMalene, P.annaSofie, P.neisig, P.sigurdViby, P.jorgenKnudsen, P.marenMargrethe]) {
      expect(events.some((e) => (e.type === 'fødsel' || e.type === 'død') && e.personIds.includes(id) && e.date.precision !== 'unknown')).toBe(false);
    }
    for (const id of [P.hilmar, P.inger, P.vibeke, P.mariane, P.christianJuhl, P.helene]) {
      expect(events.some((e) => e.type === 'død' && e.personIds.includes(id))).toBe(false);
    }
  });

  it('Christians fødsel er kirkebogsbelagt, og Helenes kirkebogsdato har forrang for folketællingen', () => {
    expect(birth(P.christianJuhl)).toMatchObject({ status: 'kirkebog', date: { year: 1862, month: 7, day: 7 } });
    expect(birth(P.helene).date).toEqual({ precision: 'exact', year: 1860, month: 9, day: 16 });
  });
});

describe('portrætter', () => {
  it('portrætterne tilhører de rigtige personer og har kreditering', () => {
    const map = Object.fromEntries(portraits.map((p) => [p.personId, p]));
    expect(Object.keys(map).sort()).toEqual([P.emil, P.peter1887, P.sigurd].sort());
    for (const p of portraits) {
      expect(p.credit.length).toBeGreaterThan(10);
      expect(p.sourcePageUrl).toMatch(/^https:\/\//);
      expect(personById.get(p.personId)!.portraitId).toBe(p.id);
    }
    expect(map[P.sigurd].archiveRef).toBe('B27852');
    expect(map[P.peter1887].archiveRef).toBe('B5225');
  });
});

describe('layout', () => {
  it('kort overlapper ikke, og Viby-identiteten har ingen slægtslinje', () => {
    for (const filters of [DEFAULT_FILTERS, { showSideBranches: false, showPrinted: true }, { showSideBranches: true, showPrinted: false }, { showSideBranches: false, showPrinted: false }]) {
      const layout = computeLayout(visibleSet(filters));
      const byRow = new Map<number, typeof layout.nodes>();
      layout.nodes.forEach((n) => byRow.set(n.row, [...(byRow.get(n.row) ?? []), n]));
      for (const row of byRow.values()) {
        const sorted = [...row].sort((a, b) => a.x - b.x);
        for (let i = 1; i < sorted.length; i++) expect(sorted[i].x).toBeGreaterThanOrEqual(sorted[i - 1].x + sorted[i - 1].w + 20);
      }
      const vibyEdges = layout.edges.filter((e) => e.personIds.includes(P.sigurdViby));
      expect(vibyEdges.every((e) => e.kind === 'identity')).toBe(true);
    }
  });

  it('trykte relationer kan skjules', () => {
    const v = visibleSet({ showSideBranches: true, showPrinted: false });
    expect(v.persons.has(P.peterAeldre)).toBe(false);
    expect(v.persons.has(P.peter1887)).toBe(true);
    expect(v.links.some((l) => l.status === 'trykt')).toBe(false);
  });
});

describe('navnet Bjeld', async () => {
  const { nameTimeline, nameBearers, meaningNotes } = await import('./name-history');

  it('peger kun på kendte personer og kilder', () => {
    for (const e of nameTimeline) {
      e.personIds.forEach((id) => expect(personById.has(id), id).toBe(true));
      e.citations.forEach((c) => expect(sourceById.has(c.sourceId), c.sourceId).toBe(true));
    }
    for (const b of nameBearers) expect(personById.has(b.personId)).toBe(true);
    for (const m of meaningNotes) m.citations.forEach((c) => expect(sourceById.has(c.sourceId)).toBe(true));
  });

  it('navnebeviset 1907 er dokumenteret for Hilmar og Emilie, Rikards 1905 er uafklaret', () => {
    const nb = nameTimeline.find((e) => e.id === 'nt-navnebevis-1907')!;
    expect(nb.date).toMatchObject({ year: 1907, month: 5, day: 4 });
    expect(nb.personIds.sort()).toEqual([P.emilie, P.hilmar].sort());
    expect(nameTimeline.find((e) => e.id === 'nt-rikard-1905')!.status).toBe('uafklaret');
  });

  it('baggrundsoplysninger har ingen familiestatus og nævner ingen personer', () => {
    for (const e of nameTimeline.filter((x) => x.kind === 'baggrund')) {
      expect(e.status).toBeUndefined();
      expect(e.personIds).toHaveLength(0);
    }
  });

  it('Jens og Roma er ikke angivet som bærere af navnet', () => {
    for (const id of [P.jens, P.benny, P.roma]) expect(nameBearers.find((b) => b.personId === id)!.bjeld).toBe('Ikke dokumenteret');
  });
});

describe('familiens egne papirer', async () => {
  const { familyPapers } = await import('./family-papers');
  const { identityHypotheses: ids } = await import('./relationships');

  it('alle citater peger på kilden', () => {
    for (const it of familyPapers.items) it.citations.forEach((c) => expect(sourceById.has(c.sourceId)).toBe(true));
  });

  it('1970-oplysningerne er ikke stærkere end sandsynlig/uafklaret', () => {
    expect(events.find((e) => e.id === 'ev-sigurd-biblioteksbladet-1970')!.status).toBe('sandsynlig');
    expect(events.find((e) => e.id === 'ev-foraeldre-kalenderblad-1970')!.status).toBe('uafklaret');
  });

  it('ingen dødsdatoer for Hilmar og Inger, ingen nye personer og Viby stadig uafklaret', () => {
    for (const id of [P.hilmar, P.inger]) expect(events.some((e) => e.type === 'død' && e.personIds.includes(id))).toBe(false);
    expect(people.some((p) => /søren/i.test(p.name))).toBe(false);
    expect(JSON.stringify(familyPapers)).not.toMatch(/Søren/);
    expect(ids.every((h) => h.status === 'uafklaret')).toBe(true);
  });
});
