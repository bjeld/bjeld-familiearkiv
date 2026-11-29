import { memo } from 'react';
import type { Person } from '../../data/types';
import { lifespan, vitalEvent } from '../../lib/graph';
import { PortraitThumb } from '../common/Portrait';
import { StatusBadge } from '../common/StatusBadge';

interface Props {
  person: Person;
  selected?: boolean;
  highlighted?: boolean;
  variant?: 'tree' | 'family' | 'family-focus';
  onSelect: (id: string) => void;
  onFocusCard?: (id: string, el: HTMLElement) => void;
  style?: React.CSSProperties;
  extra?: React.ReactNode;
}

export const PersonCard = memo(function PersonCard({ person, selected, highlighted, variant = 'tree', onSelect, onFocusCard, style, extra }: Props) {
  const birth = vitalEvent(person.id, 'fødsel');
  const unresolved = person.group === 'uafklaret-identitet';
  const span = lifespan(person.id);
  const classes = [
    'card',
    `card--${variant}`,
    unresolved && 'card--unresolved',
    person.sideBranch && 'card--side',
    selected && 'is-selected',
    highlighted && 'is-highlighted',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={classes}
      style={style}
      data-navcard=""
      data-person-id={person.id}
      aria-pressed={variant === 'tree' ? selected : undefined}
      aria-label={`${person.fullName}${person.nameNote ? `, ${person.nameNote}` : ''}${person.epithet ? `, ${person.epithet}` : ''}. ${span}.`}
      onClick={() => onSelect(person.id)}
      onFocus={(e) => onFocusCard?.(person.id, e.currentTarget)}
    >
      <PortraitThumb person={person} />
      <span className="card-body">
        <span className="card-name">{person.name}</span>
        {person.nameNote && <span className="card-note">{person.nameNote}</span>}
        {person.epithet && <span className="card-epithet">{person.epithet}</span>}
        <span className="card-dates">{span}</span>
        <span className="card-tags">
          {unresolved ? (
            <span className="tag tag--unresolved">Uafklaret identitet</span>
          ) : birth ? (
            <StatusBadge status={birth.status} compact prefix="Fødsel" />
          ) : null}
          {person.sideBranch && !unresolved && <span className="tag">Sidegren</span>}
        </span>
        {extra}
      </span>
    </button>
  );
});
