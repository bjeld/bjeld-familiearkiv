import type { EvidenceStatus } from '../../data/types';
import { STATUS } from '../../lib/status';

interface Props {
  status: EvidenceStatus;
  /** Kun kode (fx i kort) – fuld betegnelse ligger i title og for skærmlæsere. */
  compact?: boolean;
  prefix?: string;
}

export function StatusBadge({ status, compact, prefix }: Props) {
  const meta = STATUS[status];
  return (
    <span className={`status status--${status}${compact ? ' status--compact' : ''}`} title={meta.label}>
      <span className="status-code" aria-hidden="true">{meta.code}</span>
      {compact ? (
        <span className="sr-only">{prefix ? `${prefix}: ` : ''}{meta.label}</span>
      ) : (
        <span className="status-label">{prefix ? `${prefix} · ` : ''}{meta.short}</span>
      )}
    </span>
  );
}
