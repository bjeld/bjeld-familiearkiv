import { describe, expect, it } from 'vitest';
import { events } from '../data/events';
import { P, personById } from '../data/people';
import { sources } from '../data/sources';
import { sortKey } from './dates';
import { buildStory, sceneDuration, storyLine } from './story';

describe('den filmiske fortælling', () => {
  const scenes = buildStory();
  const eventScenes = scenes.filter((s) => s.kind === 'begivenhed');

  it('starter med titel og slutter med forbeholdene', () => {
    expect(scenes[0].kind).toBe('titel');
    const last = scenes[scenes.length - 1];
    expect(last.kind).toBe('slut');
    expect(last.lines.join(' ')).toMatch(/nulevende/);
    expect(last.lines.join(' ')).toMatch(/kandidatgren/);
  });

  it('bygger kun på arkivets begivenheder – i kronologisk rækkefølge og uden afviste eller uafklarede', () => {
    const byId = new Map(events.map((e) => [e.id, e]));
    const used = eventScenes.map((s) => byId.get(s.eventId!)!);
    expect(used.every(Boolean)).toBe(true);
    expect(used.every((e) => e.status !== 'afvist' && e.status !== 'uafklaret')).toBe(true);
    const keys = used.map((e) => sortKey(e.date));
    expect(keys).toEqual([...keys].sort((a, b) => a - b));
    for (const s of eventScenes) expect(s.status).toBe(byId.get(s.eventId!)!.status);
  });

  it('tæller kilder og begivenheder direkte fra data, så nye fund slår igennem', () => {
    expect(scenes[0].lines.join(' ')).toContain(`${sources.length} kilder`);
    expect(scenes[0].lines.join(' ')).toContain(`${events.length} registrerede begivenheder`);
  });

  it('følger Sigurds aner og ægtefælle, men aldrig hans efterkommere eller Viby-kandidaten', () => {
    const line = storyLine();
    for (const id of [P.sigurd, P.vibeke, P.hilmar, P.inger, P.emil, P.petrine]) expect(line.has(id)).toBe(true);
    expect(line.has(P.sigurdViby)).toBe(false);
    const people = new Set(scenes.flatMap((s) => s.personIds));
    expect(people.has(P.sigurdViby)).toBe(false);
    for (const id of people) expect(personById.get(id)!.group).not.toBe('uafklaret-identitet');
    const text = JSON.stringify(scenes);
    expect(text).not.toMatch(/Jørgen Bjeld|Lauridsen|Bernatovicz/);
  });

  it('har de bærende begivenheder med', () => {
    const ids = eventScenes.map((s) => s.eventId);
    for (const id of ['ev-emil-foedsel', 'ev-navnebevis-1907', 'ev-hilmar-inger-vielse', 'ev-emil-doed', 'ev-sigurd-foedsel', 'ev-sigurd-vibeke-vielse']) {
      expect(ids).toContain(id);
    }
  });

  it('bruger kun identificerede fotografier og ingen portrætter ved fødsler', () => {
    for (const s of eventScenes.filter((x) => x.portrait)) {
      expect(events.find((e) => e.id === s.eventId)!.type).not.toBe('fødsel');
      expect(s.portrait!.credit).toBeTruthy();
    }
  });

  it('har en overskuelig længde', () => {
    const seconds = scenes.reduce((t, s) => t + sceneDuration(s), 0) / 1000;
    expect(seconds).toBeGreaterThan(60);
    expect(seconds).toBeLessThan(6 * 60);
  });
});
