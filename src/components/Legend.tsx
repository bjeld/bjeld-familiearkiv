import { STATUS, STATUS_ORDER } from '../lib/status';
import { StatusBadge } from './common/StatusBadge';

export function Legend({ compact }: { compact?: boolean }) {
  return (
    <div className={`legend${compact ? ' legend--compact' : ''}`}>
      <ul className="legend-list">
        {STATUS_ORDER.map((s) => (
          <li key={s}>
            <svg width="44" height="12" aria-hidden="true" className="legend-line">
              <line x1="2" y1="6" x2="42" y2="6" className={`edge line--${STATUS[s].line} edge-status--${s}`} />
            </svg>
            <StatusBadge status={s} />
            {!compact && <span className="legend-desc">{STATUS[s].label}. {STATUS[s].description}</span>}
          </li>
        ))}
      </ul>
      <ul className="legend-list legend-extra">
        <li>
          <svg width="44" height="12" aria-hidden="true" className="legend-line">
            <line x1="2" y1="6" x2="42" y2="6" className="edge edge--identity" />
          </svg>
          <span>Mulig samme person · ikke bekræftet (ingen slægtslinje)</span>
        </li>
        <li>
          <span className="legend-marker" aria-hidden="true">⚭</span>
          <span>Familieenhed – klik for kilder. Tal angiver ægteskabets nummer.</span>
        </li>
        <li>
          <span className="legend-ph" aria-hidden="true" />
          <span>Børn endnu ikke dokumenteret – betyder ikke “ingen børn”.</span>
        </li>
      </ul>
      <p className="small muted">
        Status knyttes til det enkelte udsagn og den enkelte relation, ikke til personen. Statusserne gengiver den tidligere undersøgelse og er ikke
        genkontrolleret i forbindelse med denne præsentation.
      </p>
    </div>
  );
}
