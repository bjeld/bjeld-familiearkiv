import { useCallback, useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../lib/spatialNav';

export interface Transform {
  x: number;
  y: number;
  k: number;
}

export const MIN_K = 0.12;
export const MAX_K = 2;
const clampK = (k: number) => Math.min(MAX_K, Math.max(MIN_K, k));

/** Panorering og zoom med mus, trackpad, touch (knib) og tastatur. */
export function useZoomPan(containerRef: React.RefObject<HTMLDivElement | null>) {
  const [t, setT] = useState<Transform>({ x: 0, y: 0, k: 1 });
  const tRef = useRef(t);
  const anim = useRef<number | null>(null);
  const dragged = useRef(false);

  const apply = useCallback((next: Transform) => {
    tRef.current = next;
    setT(next);
  }, []);

  const animateTo = useCallback(
    (target: Transform, duration = 420) => {
      if (anim.current) cancelAnimationFrame(anim.current);
      const from = tRef.current;
      if (prefersReducedMotion() || duration <= 0) return apply(target);
      const start = performance.now();
      const ease = (p: number) => 1 - Math.pow(1 - p, 3);
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const e = ease(p);
        apply({ x: from.x + (target.x - from.x) * e, y: from.y + (target.y - from.y) * e, k: from.k + (target.k - from.k) * e });
        if (p < 1) anim.current = requestAnimationFrame(step);
      };
      anim.current = requestAnimationFrame(step);
    },
    [apply],
  );

  const zoomAt = useCallback(
    (factor: number, px?: number, py?: number, animate = false) => {
      const el = containerRef.current;
      if (!el) return;
      const cur = tRef.current;
      const k = clampK(cur.k * factor);
      const cx = px ?? el.clientWidth / 2;
      const cy = py ?? el.clientHeight / 2;
      const next = { k, x: cx - ((cx - cur.x) / cur.k) * k, y: cy - ((cy - cur.y) / cur.k) * k };
      animate ? animateTo(next, 220) : apply(next);
    },
    [animateTo, apply, containerRef],
  );

  const panBy = useCallback((dx: number, dy: number, animate = false) => {
    const cur = tRef.current;
    const next = { ...cur, x: cur.x + dx, y: cur.y + dy };
    animate ? animateTo(next, 180) : apply(next);
  }, [animateTo, apply]);

  /** Vis et område (i træets koordinater) i containeren. */
  const fitRect = useCallback(
    (r: { x: number; y: number; w: number; h: number }, opts: { maxK?: number; animate?: boolean } = {}) => {
      const el = containerRef.current;
      if (!el) return;
      const W = el.clientWidth;
      const H = el.clientHeight;
      const k = clampK(Math.min(W / r.w, H / r.h, opts.maxK ?? MAX_K));
      const next = { k, x: (W - r.w * k) / 2 - r.x * k, y: (H - r.h * k) / 2 - r.y * k };
      opts.animate === false ? apply(next) : animateTo(next);
    },
    [animateTo, apply, containerRef],
  );

  /** Centrér et punkt ved en given zoom. */
  const centerOn = useCallback(
    (x: number, y: number, k?: number, animate = true) => {
      const el = containerRef.current;
      if (!el) return;
      const kk = clampK(k ?? tRef.current.k);
      const next = { k: kk, x: el.clientWidth / 2 - x * kk, y: el.clientHeight / 2 - y * kk };
      animate ? animateTo(next) : apply(next);
    },
    [animateTo, apply, containerRef],
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const pointers = new Map<number, { x: number; y: number }>();
    let start: { x: number; y: number } | null = null;
    let pinchDist = 0;
    let capturing = false;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const isMouseWheel = e.deltaMode !== 0 || (e.deltaX === 0 && Math.abs(e.deltaY) >= 50 && Number.isInteger(e.deltaY));
      if (e.ctrlKey || e.metaKey || isMouseWheel) {
        const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
        zoomAt(Math.exp(-delta * (e.ctrlKey ? 0.01 : 0.0018)), px, py);
      } else {
        panBy(-e.deltaX, -e.deltaY);
      }
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (anim.current) cancelAnimationFrame(anim.current);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      dragged.current = false;
      start = { x: e.clientX, y: e.clientY };
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
      }
    };

    const onMove = (e: PointerEvent) => {
      const prev = pointers.get(e.pointerId);
      if (!prev) return;
      const cur = { x: e.clientX, y: e.clientY };
      pointers.set(e.pointerId, cur);
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        const rect = el.getBoundingClientRect();
        if (pinchDist > 0) zoomAt(d / pinchDist, (a.x + b.x) / 2 - rect.left, (a.y + b.y) / 2 - rect.top);
        pinchDist = d;
        dragged.current = true;
        return;
      }
      if (start && !dragged.current && Math.hypot(cur.x - start.x, cur.y - start.y) > 6) {
        dragged.current = true;
        if (!capturing) {
          el.setPointerCapture(e.pointerId);
          capturing = true;
        }
        el.classList.add('is-dragging');
      }
      if (dragged.current) panBy(cur.x - prev.x, cur.y - prev.y);
    };

    const onUp = (e: PointerEvent) => {
      pointers.delete(e.pointerId);
      if (capturing && el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      capturing = false;
      if (pointers.size < 2) pinchDist = 0;
      if (!pointers.size) {
        start = null;
        el.classList.remove('is-dragging');
      }
    };

    // Et træk må ikke udløse et klik på et personkort
    const onClickCapture = (e: MouseEvent) => {
      if (dragged.current) {
        e.stopPropagation();
        e.preventDefault();
        dragged.current = false;
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    el.addEventListener('click', onClickCapture, true);
    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      el.removeEventListener('click', onClickCapture, true);
    };
  }, [containerRef, panBy, zoomAt]);

  return { t, tRef, zoomAt, panBy, fitRect, centerOn, animateTo };
}
