import { P } from '../data/people';
import { identityHypotheses } from '../data/relationships';
import type { EvidenceStatus, ParentChild, Union } from '../data/types';
import { weakest } from './graph';
import { STATUS_ORDER } from './status';

/**
 * Layoutkonfiguration for overblikket: rækkefølge pr. generation.
 * Holdes adskilt fra de genealogiske data. Ægtefæller står ved siden af hinanden.
 */
export const OVERVIEW_ROWS: string[][] = [
  [P.gunder, P.johannesPeder, P.kjerstine, P.marcussen1808, P.wettergren],
  [P.jensPeter, P.andrine, P.christenC, P.karenKirstine, P.jensClausen, P.ingerMagdalene, P.jorgenKnudsen, P.marenMargrethe, P.peterAeldre, P.alvilda],
  [P.cecilie, P.preben, P.agnete, P.annaSofie, P.emil, P.petrine, P.christianJuhl, P.helene, P.andreasHald, P.anneMalene, P.vilhelm1861, P.johanneLorenzen],
  [P.ebba, P.ejnar, P.marie, P.holger, P.honoria, P.ester, P.jens, P.benny, P.johannesEmil, P.elna, P.roma, P.emilie, P.neisig, P.svend, P.karenBjeld, P.rikard, P.hilmar, P.inger, P.mariane, P.jorgenJuhl, P.elvira, P.johanneHald, P.peter1887, P.charlotte, P.germine, P.heinrich, P.christianI, P.carlJohan, P.anna, P.carlaJohanne, P.johannes],
  [P.sigurdViby, P.sigurd, P.vibeke, P.wilhelm1914, P.bodil, P.kirsten],
];

/** Familieenheder, der får en synlig "Børn endnu ikke dokumenteret"-plads i overblikket. */
export const PLACEHOLDER_UNIONS = ['u-sigurd-vibeke'];

/** Tekst i pladsholderen, hvis den afviger fra "Børn endnu ikke dokumenteret". */
export const PLACEHOLDER_TEXT: Record<string, string> = {
  'u-sigurd-vibeke': 'Efterkommere vises ikke – de kan være nulevende',
};

/** Teksten, der vises, når en familieenhed ingen oprettede børn har. */
export const emptyChildrenText = (unionIds: string[] = []) =>
  unionIds.map((id) => PLACEHOLDER_TEXT[id]).find(Boolean) ?? 'Børn endnu ikke dokumenteret';

export const CARD_W = 172;
export const CARD_H = 210;
export const PLACEHOLDER_H = 92;
const PARTNER_GAP = 36;
const BLOCK_GAP = 36;
const IDENTITY_GAP = 150;
const ROW_GAP = 132;
export const PAD = 80;

export interface LayoutNode {
  id: string;
  kind: 'person' | 'placeholder';
  x: number;
  y: number;
  w: number;
  h: number;
  row: number;
}

export interface LayoutEdge {
  id: string;
  kind: 'union' | 'descent' | 'identity' | 'placeholder';
  d: string;
  status: EvidenceStatus;
  /** Kun for identitet/union: etiketposition. */
  label?: { x: number; y: number; text: string[] };
  /** Relationens id (union eller forælder–barn) til kildevisning. */
  refIds: string[];
  personIds: string[];
}

export interface Layout {
  nodes: LayoutNode[];
  edges: LayoutEdge[];
  width: number;
  height: number;
  byId: Map<string, LayoutNode>;
}

interface Block {
  members: string[];
  offsets: number[];
  width: number;
  x: number;
  weight: number;
}

interface Group {
  key: string;
  row: number; // barnerækken
  childIds: string[];
  union?: Union;
  parentId?: string;
  links: ParentChild[];
}

/** Isoton regression (pool adjacent violators) – mindste flytning med bevaret rækkefølge. */
function pav(values: number[], weights: number[]): number[] {
  const blocks: { v: number; w: number; n: number }[] = [];
  values.forEach((v, i) => {
    blocks.push({ v, w: weights[i], n: 1 });
    while (blocks.length > 1 && blocks[blocks.length - 2].v > blocks[blocks.length - 1].v) {
      const b = blocks.pop()!;
      const a = blocks.pop()!;
      const w = a.w + b.w;
      blocks.push({ v: (a.v * a.w + b.v * b.w) / w, w, n: a.n + b.n });
    }
  });
  return blocks.flatMap((b) => Array(b.n).fill(b.v));
}

export function computeLayout(visible: { persons: Set<string>; unions: Union[]; links: ParentChild[] }): Layout {
  const unionBetween = (a: string, b: string) => visible.unions.find((u) => u.partners.includes(a) && u.partners.includes(b));

  // Rækker med kun synlige personer + pladsholdere
  const rows: string[][] = OVERVIEW_ROWS.map((r) => r.filter((id) => visible.persons.has(id)));
  const placeholders = new Map<string, string>(); // nodeId -> unionId
  for (const uid of PLACEHOLDER_UNIONS) {
    const u = visible.unions.find((x) => x.id === uid);
    if (!u) continue;
    const hasChildren = visible.links.some((l) => l.unionId === uid);
    if (hasChildren) continue;
    const r = rows.findIndex((row) => row.includes(u.partners[0]));
    const id = `placeholder:${uid}`;
    placeholders.set(id, uid);
    if (!rows[r + 1]) rows[r + 1] = [];
    rows[r + 1].push(id);
  }

  const rowOf = new Map<string, number>();
  rows.forEach((r, i) => r.forEach((id) => rowOf.set(id, i)));
  const nodeH = (id: string) => (placeholders.has(id) ? PLACEHOLDER_H : CARD_H);

  // Blokke: sammenhængende ægtepar (også personer med to ægteskaber)
  const blockRows: Block[][] = rows.map((row) => {
    const out: Block[] = [];
    row.forEach((id, i) => {
      const prev = row[i - 1];
      const last = out[out.length - 1];
      if (last && prev && unionBetween(prev, id)) {
        last.offsets.push(last.width + PARTNER_GAP);
        last.members.push(id);
        last.width += PARTNER_GAP + CARD_W;
        last.weight += 1;
      } else {
        out.push({ members: [id], offsets: [0], width: CARD_W, x: 0, weight: 1 });
      }
    });
    return out;
  });

  const loc = new Map<string, { row: number; block: Block; offset: number }>();
  blockRows.forEach((br, r) => br.forEach((b) => b.members.forEach((m, i) => loc.set(m, { row: r, block: b, offset: b.offsets[i] }))));
  const center = (id: string) => {
    const l = loc.get(id)!;
    return l.block.x + l.offset + CARD_W / 2;
  };

  // Minimumsafstande mellem blokke (større ved den uafklarede identitet)
  const isIdentity = (id: string) => identityHypotheses.some((h) => h.personA === id || h.personB === id);
  const gapsFor = (br: Block[]) =>
    br.slice(0, -1).map((b, i) => {
      const a = b.members[b.members.length - 1];
      const c = br[i + 1].members[0];
      const identityPair = identityHypotheses.some((h) => (h.personA === a && h.personB === c) || (h.personA === c && h.personB === a));
      return identityPair || (isIdentity(a) && isIdentity(c)) ? IDENTITY_GAP : BLOCK_GAP;
    });

  // Startplacering
  blockRows.forEach((br) => {
    const gaps = gapsFor(br);
    let x = 0;
    br.forEach((b, i) => {
      b.x = x;
      x += b.width + (gaps[i] ?? 0);
    });
  });

  // Børnegrupper
  const groups: Group[] = [];
  for (const u of visible.unions) {
    const links = visible.links.filter((l) => l.unionId === u.id);
    const kids = [...new Set(links.map((l) => l.childId))].filter((c) => {
      const parents = links.filter((l) => l.childId === c).map((l) => l.parentId);
      return u.partners.every((p) => parents.includes(p));
    });
    const phId = `placeholder:${u.id}`;
    if (placeholders.has(phId)) kids.push(phId);
    if (!kids.length) continue;
    const row = rowOf.get(kids[0])!;
    groups.push({ key: u.id, row, childIds: rows[row].filter((id) => kids.includes(id)), union: u, links: links.filter((l) => kids.includes(l.childId)) });
  }
  const singles = new Map<string, ParentChild[]>();
  for (const l of visible.links) {
    const inUnionGroup = groups.some((g) => g.union && g.childIds.includes(l.childId) && g.union.partners.includes(l.parentId));
    if (inUnionGroup) continue;
    singles.set(l.parentId, [...(singles.get(l.parentId) ?? []), l]);
  }
  for (const [parentId, links] of singles) {
    const kids = [...new Set(links.map((l) => l.childId))];
    const row = rowOf.get(kids[0]);
    if (row == null) continue;
    groups.push({ key: `single:${parentId}`, row, childIds: rows[row].filter((id) => kids.includes(id)), parentId, links });
  }

  const anchorX = (g: Group) => {
    if (g.union) return (center(g.union.partners[0]) + center(g.union.partners[1])) / 2;
    return center(g.parentId!);
  };
  const groupMid = (g: Group) => (center(g.childIds[0]) + center(g.childIds[g.childIds.length - 1])) / 2;

  // Idealplacering af en børnegruppe: tæt pakket og centreret under forældrene
  const idealCenters = (g: Group): Map<string, number> => {
    const row = rows[g.row];
    const i0 = row.indexOf(g.childIds[0]);
    const i1 = row.indexOf(g.childIds[g.childIds.length - 1]);
    const offs: number[] = [0];
    for (let i = i0 + 1; i <= i1; i++) {
      const sameBlock = loc.get(row[i])!.block === loc.get(row[i - 1])!.block;
      offs.push(offs[offs.length - 1] + CARD_W + (sameBlock ? PARTNER_GAP : BLOCK_GAP));
    }
    const width = offs[offs.length - 1];
    const ax = anchorX(g);
    const out = new Map<string, number>();
    for (let i = i0; i <= i1; i++) if (g.childIds.includes(row[i])) out.set(row[i], ax - width / 2 + offs[i - i0]);
    return out;
  };

  // Afslapning: forældre centreres over børn, søskende samles, uden overlap
  for (let iter = 0; iter < 400; iter++) {
    const shift = new Map<Block, { sum: number; n: number }>();
    const push = (b: Block, s: number, w = 1) => {
      const cur = shift.get(b) ?? { sum: 0, n: 0 };
      cur.sum += s * w;
      cur.n += w;
      shift.set(b, cur);
    };
    for (const g of groups) {
      for (const [id, x] of idealCenters(g)) push(loc.get(id)!.block, x - center(id), 1);
      const err = groupMid(g) - anchorX(g);
      const parentIds = g.union ? g.union.partners : [g.parentId!];
      new Set(parentIds.map((p) => loc.get(p)!.block)).forEach((b) => push(b, err, 1));
    }
    for (const h of identityHypotheses) {
      if (!loc.has(h.personA) || !loc.has(h.personB)) continue;
      const target = center(h.personB) - CARD_W - IDENTITY_GAP;
      push(loc.get(h.personA)!.block, target - center(h.personA), 3);
    }
    // Svag fjeder mellem naboblokke, så intet glider unødigt fra hinanden
    blockRows.forEach((br) => {
      const gaps = gapsFor(br);
      br.slice(0, -1).forEach((b, i) => {
        const slack = br[i + 1].x - (b.x + b.width + gaps[i]);
        if (slack > 0) {
          push(b, slack / 2, 0.08);
          push(br[i + 1], -slack / 2, 0.08);
        }
      });
    });
    blockRows.forEach((br) => {
      if (!br.length) return;
      const gaps = gapsFor(br);
      const desired = br.map((b) => {
        const s = shift.get(b);
        return b.x + (s ? (s.sum / s.n) * 0.5 : 0);
      });
      const offsets: number[] = [];
      let o = 0;
      br.forEach((b, i) => {
        offsets.push(o);
        o += b.width + (gaps[i] ?? 0);
      });
      const y = pav(desired.map((d, i) => d - offsets[i]), br.map((b) => b.weight));
      br.forEach((b, i) => (b.x = y[i] + offsets[i]));
    });
  }

  // Normalisér
  const allBlocks = blockRows.flat();
  const minX = Math.min(...allBlocks.map((b) => b.x));
  allBlocks.forEach((b) => (b.x += PAD - minX));
  const rowY = (r: number) => PAD + r * (CARD_H + ROW_GAP);

  const nodes: LayoutNode[] = [];
  for (const [id, l] of loc) {
    nodes.push({ id, kind: placeholders.has(id) ? 'placeholder' : 'person', x: l.block.x + l.offset, y: rowY(l.row), w: CARD_W, h: nodeH(id), row: l.row });
  }
  const byId = new Map(nodes.map((n) => [n.id, n]));

  // Kanter
  const edges: LayoutEdge[] = [];
  const unionY = (n: LayoutNode) => n.y + 62;
  for (const u of visible.unions) {
    const a = byId.get(u.partners[0]);
    const b = byId.get(u.partners[1]);
    if (!a || !b || a.row !== b.row) continue;
    const [l, r] = a.x < b.x ? [a, b] : [b, a];
    const y = unionY(l);
    const orderLabel = u.order ? `${u.order}. ægteskab` : undefined;
    edges.push({
      id: `edge-${u.id}`, kind: 'union', status: u.status, refIds: [u.id], personIds: [...u.partners],
      d: `M ${l.x + l.w} ${y} H ${r.x}`,
      label: orderLabel ? { x: (l.x + l.w + r.x) / 2, y: y - 14, text: [String(u.order)] } : undefined,
    });
  }
  for (const g of groups) {
    const pRow = g.row - 1;
    const parents = g.union ? g.union.partners.map((p) => byId.get(p)!) : [byId.get(g.parentId!)!];
    const ax = anchorX(g);
    const startY = g.union ? unionY(parents[0]) : parents[0].y + parents[0].h;
    const barY = rowY(pRow) + CARD_H + ROW_GAP / 2 + (g.union ? 0 : -22);
    for (const cid of g.childIds) {
      const c = byId.get(cid)!;
      const cx = c.x + c.w / 2;
      const isPh = c.kind === 'placeholder';
      const links = g.links.filter((l) => l.childId === cid);
      const status: EvidenceStatus = isPh ? 'uafklaret' : weakest(links.map((l) => l.status));
      edges.push({
        id: `edge-${g.key}-${cid}`, kind: isPh ? 'placeholder' : 'descent', status, refIds: links.map((l) => l.id),
        personIds: isPh ? [] : [cid, ...parents.map((p) => p.id)],
        d: `M ${ax} ${startY} V ${barY} H ${cx} V ${c.y}`,
      });
    }
  }
  for (const h of identityHypotheses) {
    const a = byId.get(h.personA);
    const b = byId.get(h.personB);
    if (!a || !b) continue;
    const [l, r] = a.x < b.x ? [a, b] : [b, a];
    const y = l.y + l.h / 2 + 18;
    edges.push({
      id: `edge-${h.id}`, kind: 'identity', status: h.status, refIds: [h.id], personIds: [h.personA, h.personB],
      d: `M ${l.x + l.w} ${y} H ${r.x}`,
      label: { x: (l.x + l.w + r.x) / 2, y: y - 30, text: ['Mulig samme person', 'ikke bekræftet'] },
    });
  }
  // Svage linjer tegnes først, så stærke ligger øverst ved delte segmenter
  edges.sort((a, b) => STATUS_ORDER.indexOf(b.status) - STATUS_ORDER.indexOf(a.status));

  const width = Math.max(...nodes.map((n) => n.x + n.w)) + PAD;
  const height = Math.max(...nodes.map((n) => n.y + n.h)) + PAD;
  return { nodes, edges, width, height, byId };
}
