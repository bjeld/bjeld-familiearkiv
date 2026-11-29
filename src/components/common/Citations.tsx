import { sourceById } from '../../data/sources';
import type { Citation } from '../../data/types';

export function CitationItem({ citation, extra, className = '' }: { citation: Citation; extra?: React.ReactNode; className?: string }) {
  const s = sourceById.get(citation.sourceId);
  if (!s) return <li className="citation">Ukendt kilde ({citation.sourceId})</li>;
  return (
    <li className={`citation ${className}`}>
      {s.url ? (
        <a href={s.url} target="_blank" rel="noopener noreferrer" className="citation-title">
          {s.title}
          <span className="sr-only"> (åbner eksternt)</span>
          <span aria-hidden="true" className="ext">↗</span>
        </a>
      ) : (
        <span className="citation-title">{s.title}</span>
      )}
      <span className="citation-meta">
        {[citation.locator, s.repository].filter(Boolean).join(' · ')}
        {!s.url && ' · intet link registreret'}
      </span>
      {(citation.note || s.note) && <span className="citation-note">{citation.note ?? s.note}</span>}
      {extra}
    </li>
  );
}

export function CitationList({ citations, summary }: { citations: Citation[]; summary?: string }) {
  if (!citations.length) return <p className="muted small">Ingen kilde registreret for dette udsagn.</p>;
  return (
    <details className="citations">
      <summary>{summary ?? `Kilder (${citations.length})`}</summary>
      <ul>
        {citations.map((c, i) => (
          <CitationItem key={`${c.sourceId}-${i}`} citation={c} />
        ))}
      </ul>
    </details>
  );
}
