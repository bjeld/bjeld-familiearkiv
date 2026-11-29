import type { Person } from '../../data/types';
import { portraitFor } from '../../lib/graph';

function initials(name: string) {
  return name
    .replace(/^Lærer\s+/, '')
    .split(/[\s/]+/)
    .filter((w) => /^[A-ZÆØÅ]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('');
}

/** Lille portrætramme. Mangler der et identificeret foto, vises en neutral pladsholder. */
export function PortraitThumb({ person, className = '' }: { person: Person; className?: string }) {
  const p = portraitFor(person);
  if (p) {
    return (
      <span className={`thumb ${className}`}>
        <img src={p.file} alt={`Portræt af ${person.fullName}, ${p.caption}`} style={{ objectPosition: p.focus }} loading="lazy" decoding="async" draggable={false} />
      </span>
    );
  }
  return (
    <span className={`thumb thumb--empty ${className}`} aria-hidden="true">
      <span className="thumb-initials">{initials(person.name)}</span>
    </span>
  );
}
