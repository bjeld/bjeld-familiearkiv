import { useCallback, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { P } from '../../data/people';
import { getPerson, ROOT_ID, visibleSet, type Filters } from '../../lib/graph';
import { CARD_H, CARD_W, computeLayout, PAD, PLACEHOLDER_TEXT } from '../../lib/layout';
import { STATUS } from '../../lib/status';
import { ARROW_DIR, findNeighbor } from '../../lib/spatialNav';
import type { RelationRef } from '../RelationDialog';
import { PersonCard } from './PersonCard';
import { useZoomPan } from './useZoomPan';

interface Props {
  filters: Filters;
  selectedId: string | null;
  highlightIds: Set<string>;
  /** Ændres for at bede træet centrere på en person. */
  focusRequest: { id: string; nonce: number } | null;
  onSelect: (id: string) => void;
  onOpenRelation: (ref: RelationRef) => void;
}

const ROW_LABELS = ['Tipoldeforældre', 'Oldeforældre', 'Bedsteforældre', 'Forældre', 'Sigurd og Vibeke', 'Børn'];

export function FamilyTree({ filters, selectedId, highlightIds, focusRequest, onSelect, onOpenRelation }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const layout = useMemo(() => computeLayout(visibleSet(filters)), [filters]);
  const { t, tRef, zoomAt, panBy, fitRect, centerOn } = useZoomPan(containerRef);
  const initialised = useRef(false);

  const startView = useCallback(
    (animate: boolean) => {
      const c = containerRef.current;
      if (c && c.clientWidth < 600) {
        const n = layout.byId.get(P.sigurd)!;
        centerOn(n.x + n.w, n.y + n.h / 2, 0.72, animate);
        return;
      }
      const ids = [P.sigurd, P.vibeke, P.hilmar, P.inger, P.johanneHald, P.peter1887, P.sigurdViby, 'placeholder:u-sigurd-vibeke'];
      const nodes = ids.map((id) => layout.byId.get(id)).filter(Boolean) as typeof layout.nodes;
      const x0 = Math.min(...nodes.map((n) => n.x)) - 40;
      const x1 = Math.max(...nodes.map((n) => n.x + n.w)) + 40;
      const y0 = Math.min(...nodes.map((n) => n.y)) - 40;
      const y1 = Math.max(...nodes.map((n) => n.y + n.h)) + 40;
      fitRect({ x: x0, y: y0, w: x1 - x0, h: y1 - y0 }, { maxK: 1, animate });
    },
    [fitRect, centerOn, layout],
  );

  const fitAll = useCallback(() => fitRect({ x: 0, y: 0, w: layout.width, h: layout.height }, { maxK: 1 }), [fitRect, layout]);

  useLayoutEffect(() => {
    if (initialised.current) return;
    initialised.current = true;
    // Et direkte link til en person (#/overblik/<id>) centrerer på personen
    const linked = selectedId && selectedId !== ROOT_ID ? layout.byId.get(selectedId) : undefined;
    if (linked) centerOn(linked.x + linked.w / 2, linked.y + linked.h / 2, 0.8, false);
    else startView(false);
    // Kun ved første visning
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startView]);

  // Bevar orienteringen, når filtre ændrer layoutet
  const prevLayout = useRef(layout);
  useEffect(() => {
    if (prevLayout.current === layout) return;
    prevLayout.current = layout;
    const n = (selectedId && layout.byId.get(selectedId)) || layout.byId.get(P.sigurd);
    if (n) centerOn(n.x + n.w / 2, n.y + n.h / 2);
  }, [layout, selectedId, centerOn]);

  useEffect(() => {
    if (!focusRequest) return;
    const n = layout.byId.get(focusRequest.id);
    if (!n) return;
    centerOn(n.x + n.w / 2, n.y + n.h / 2, Math.max(tRef.current.k, 0.8));
  }, [focusRequest, layout, centerOn, tRef]);

  const ensureVisible = useCallback(
    (id: string, el: HTMLElement) => {
      if (!el.matches(':focus-visible')) return;
      const c = containerRef.current;
      const n = layout.byId.get(id);
      if (!c || !n) return;
      const r = el.getBoundingClientRect();
      const cr = c.getBoundingClientRect();
      const margin = 24;
      if (r.left < cr.left + margin || r.right > cr.right - margin || r.top < cr.top + margin || r.bottom > cr.bottom - margin) {
        centerOn(n.x + n.w / 2, n.y + n.h / 2, Math.max(tRef.current.k, 0.7));
      }
    },
    [centerOn, layout, tRef],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    const target = e.target as HTMLElement;
    const dir = ARROW_DIR[e.key];
    if (dir && target.dataset.navcard !== undefined) {
      const next = findNeighbor(containerRef.current!, target, dir);
      if (next) {
        e.preventDefault();
        next.focus();
      }
      return;
    }
    if (dir && target === containerRef.current) {
      e.preventDefault();
      const s = 80;
      panBy(dir === 'left' ? s : dir === 'right' ? -s : 0, dir === 'up' ? s : dir === 'down' ? -s : 0, true);
      return;
    }
    if (e.key === '+' || e.key === '=') (e.preventDefault(), zoomAt(1.25, undefined, undefined, true));
    else if (e.key === '-' || e.key === '_') (e.preventDefault(), zoomAt(0.8, undefined, undefined, true));
    else if (e.key === '0') (e.preventDefault(), fitAll());
  };

  const rows = useMemo(() => {
    const ys = new Map<number, number>();
    layout.nodes.forEach((n) => ys.set(n.row, n.y));
    return [...ys.entries()].sort((a, b) => a[0] - b[0]);
  }, [layout]);

  return (
    <div className="tree">
      <div className="tree-toolbar" role="toolbar" aria-label="Zoom og visning">
        <button type="button" className="icon-btn" onClick={() => zoomAt(0.8, undefined, undefined, true)} aria-label="Zoom ud">−</button>
        <span className="zoom-level" aria-live="polite">{Math.round(t.k * 100)} %</span>
        <button type="button" className="icon-btn" onClick={() => zoomAt(1.25, undefined, undefined, true)} aria-label="Zoom ind">+</button>
        <button type="button" className="btn btn--ghost" onClick={fitAll}>Tilpas træet til skærmen</button>
        <button type="button" className="btn btn--ghost hide-sm" onClick={() => startView(true)}>Sigurd og Vibeke</button>
      </div>
      <div
        ref={containerRef}
        className="tree-canvas"
        tabIndex={0}
        role="region"
        aria-label="Zoombart stamtræ. Tab eller piletaster flytter mellem personer; plus og minus zoomer; 0 tilpasser træet."
        onKeyDown={onKeyDown}
      >
        <div className="tree-layer" style={{ width: layout.width, height: layout.height, transform: `translate(${t.x}px, ${t.y}px) scale(${t.k})` }}>
          {rows.map(([r, y]) => (
            <div key={r} className="row-label" style={{ transform: `translate(${PAD - 64}px, ${y - 30}px)` }} aria-hidden="true">
              {ROW_LABELS[r]}
            </div>
          ))}
          <svg className="tree-edges" width={layout.width} height={layout.height} aria-hidden="true">
            {layout.edges.map((e) => (
              <path key={e.id} d={e.d} className={`edge edge--${e.kind} line--${STATUS[e.status].line} edge-status--${e.status}`} />
            ))}
          </svg>
          {layout.edges.map((e) => {
            if (e.kind === 'identity' && e.label) {
              return (
                <button
                  key={`lbl-${e.id}`}
                  type="button"
                  className="identity-label"
                  style={{ transform: `translate(${e.label.x}px, ${e.label.y}px) translate(-50%, -50%)` }}
                  onClick={() => onOpenRelation({ type: 'identity', ids: e.refIds })}
                >
                  {e.label.text[0]}<br />{e.label.text[1]}
                </button>
              );
            }
            if (e.kind === 'union') {
              const m = /M ([\d.]+) ([\d.]+) H ([\d.]+)/.exec(e.d)!;
              const x = (Number(m[1]) + Number(m[3])) / 2;
              const y = Number(m[2]);
              const [a, b] = e.personIds.map((id) => getPerson(id).name);
              return (
                <button
                  key={`m-${e.id}`}
                  type="button"
                  tabIndex={-1}
                  className={`union-marker edge-status--${e.status}`}
                  style={{ transform: `translate(${x}px, ${y}px) translate(-50%, -50%)` }}
                  title={`${a} og ${b}: ${STATUS[e.status].label}${e.label ? ` · ${e.label.text[0]}. ægteskab` : ''}`}
                  aria-label={`Familieenhed ${a} og ${b} – vis kilder`}
                  onClick={() => onOpenRelation({ type: 'union', ids: e.refIds })}
                >
                  {e.label ? e.label.text[0] : '⚭'}
                </button>
              );
            }
            if (e.kind === 'descent') {
              const n = layout.byId.get(e.personIds[0])!;
              return (
                <button
                  key={`d-${e.id}`}
                  type="button"
                  tabIndex={-1}
                  className={`descent-marker edge-status--${e.status} line--${STATUS[e.status].line}`}
                  style={{ transform: `translate(${n.x + n.w / 2}px, ${n.y - 16}px) translate(-50%, -50%)` }}
                  title={`Forældrerelation for ${getPerson(n.id).name}: ${STATUS[e.status].label}`}
                  aria-label={`Kilder til forældrerelationen for ${getPerson(n.id).name}`}
                  onClick={() => onOpenRelation({ type: 'pc', ids: e.refIds })}
                />
              );
            }
            return null;
          })}
          {layout.nodes.map((n) =>
            n.kind === 'placeholder' ? (
              <div key={n.id} className="placeholder-node" style={{ transform: `translate(${n.x}px, ${n.y}px)`, width: n.w, height: n.h }}>
                <span>{PLACEHOLDER_TEXT[n.id.replace('placeholder:', '')] ?? 'Børn endnu ikke dokumenteret'}</span>
              </div>
            ) : (
              <PersonCard
                key={n.id}
                person={getPerson(n.id)}
                selected={selectedId === n.id}
                highlighted={highlightIds.has(n.id)}
                onSelect={onSelect}
                onFocusCard={ensureVisible}
                style={{ transform: `translate(${n.x}px, ${n.y}px)`, width: CARD_W, height: CARD_H }}
              />
            ),
          )}
        </div>
      </div>
      <p className="tree-hint">
        <span className="hide-sm">Træk for at panorere · ⌘/Ctrl + scroll eller knib for at zoome · piletaster flytter mellem personer</span>
        <span className="show-sm">Træk for at panorere · knib for at zoome</span>
      </p>
    </div>
  );
}
