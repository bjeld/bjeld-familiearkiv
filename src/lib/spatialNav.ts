export type Dir = 'up' | 'down' | 'left' | 'right';

export const ARROW_DIR: Record<string, Dir | undefined> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };

/**
 * Finder nærmeste navigerbare element i den angivne retning.
 * Bruges både i overblikket og familievisningen, så piletaster følger det visuelle layout.
 */
export function findNeighbor(container: HTMLElement, current: HTMLElement, dir: Dir): HTMLElement | null {
  const items = [...container.querySelectorAll<HTMLElement>('[data-navcard]')].filter((el) => el !== current);
  const r = current.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  let best: HTMLElement | null = null;
  let bestScore = Infinity;
  for (const el of items) {
    const b = el.getBoundingClientRect();
    const bx = b.left + b.width / 2;
    const by = b.top + b.height / 2;
    const dx = bx - cx;
    const dy = by - cy;
    const primary = dir === 'up' ? -dy : dir === 'down' ? dy : dir === 'left' ? -dx : dx;
    if (primary <= 4) continue;
    const secondary = dir === 'up' || dir === 'down' ? Math.abs(dx) : Math.abs(dy);
    const score = primary + secondary * 2.2;
    if (score < bestScore) {
      bestScore = score;
      best = el;
    }
  }
  return best;
}

export const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
