import { useEffect, useRef } from 'react';
import { events } from '../data/events';
import { identityHypotheses, parentChild, unions } from '../data/relationships';
import { formatDate } from '../lib/dates';
import { getPerson } from '../lib/graph';
import { STATUS } from '../lib/status';
import { CitationItem } from './common/Citations';
import { StatusBadge } from './common/StatusBadge';

export interface RelationRef {
  type: 'union' | 'pc' | 'identity';
  ids: string[];
}

interface Props {
  relation: RelationRef | null;
  onClose: () => void;
  onSelectPerson: (id: string) => void;
}

function Body({ relation, onSelectPerson }: { relation: RelationRef; onSelectPerson: (id: string) => void }) {
  const PersonLink = ({ id }: { id: string }) => (
    <button type="button" className="link" onClick={() => onSelectPerson(id)}>{getPerson(id).fullName}</button>
  );

  if (relation.type === 'identity') {
    const h = identityHypotheses.find((x) => x.id === relation.ids[0])!;
    return (
      <>
        <h2 id="rel-title">{h.label}</h2>
        <p className="rel-people"><PersonLink id={h.personA} /> <span aria-hidden="true">┄┄</span> <PersonLink id={h.personB} /></p>
        <StatusBadge status={h.status} />
        <p>{h.explanation}</p>
        <p className="callout callout--warn">Der tegnes ingen slægtslinje mellem de to identiteter, og de sammenlægges ikke.</p>
        <h3>Relevante kilder og spor</h3>
        <ul className="citation-list">{h.citations.map((c, i) => <CitationItem key={i} citation={c} />)}</ul>
      </>
    );
  }

  if (relation.type === 'union') {
    const u = unions.find((x) => x.id === relation.ids[0])!;
    const ev = u.marriageEventId ? events.find((e) => e.id === u.marriageEventId) : undefined;
    return (
      <>
        <h2 id="rel-title">Familieenhed{u.order ? ` · ${u.order}. ægteskab for ${getPerson(u.orderFor!).name}` : ''}</h2>
        <p className="rel-people"><PersonLink id={u.partners[0]} /> <span aria-hidden="true">⚭</span> <PersonLink id={u.partners[1]} /></p>
        <dl className="facts">
          <dt>Forhold</dt>
          <dd>{u.kind} <StatusBadge status={u.status} /></dd>
          <dt>Vielse</dt>
          <dd>
            {ev ? (
              <>
                {formatDate(ev.date)}{ev.place ? `, ${ev.place}` : ''} <StatusBadge status={ev.status} />
              </>
            ) : (
              'Vielsesdato ikke fundet'
            )}
          </dd>
        </dl>
        {u.note && <p>{u.note}</p>}
        <h3>Kilder til familieenheden</h3>
        <ul className="citation-list">{u.citations.map((c, i) => <CitationItem key={i} citation={c} />)}</ul>
        {ev && ev.citations.length > 0 && (
          <>
            <h3>Kilder til vielsen</h3>
            <ul className="citation-list">{ev.citations.map((c, i) => <CitationItem key={i} citation={c} />)}</ul>
          </>
        )}
      </>
    );
  }

  const links = parentChild.filter((l) => relation.ids.includes(l.id));
  const child = links[0] ? getPerson(links[0].childId) : null;
  return (
    <>
      <h2 id="rel-title">Forældrerelation{child ? ` for ${child.name}` : ''}</h2>
      {links.map((l) => (
        <section key={l.id} className="rel-section">
          <p className="rel-people">
            <PersonLink id={l.parentId} /> <span className="muted">er {l.role} til</span> <PersonLink id={l.childId} />
          </p>
          <StatusBadge status={l.status} />
          <p className="small muted">{STATUS[l.status].description}</p>
          {l.note && <p>{l.note}</p>}
          <ul className="citation-list">{l.citations.map((c, i) => <CitationItem key={i} citation={c} />)}</ul>
        </section>
      ))}
      {links.length === 1 && (
        <p className="callout">Kun én forælder er dokumenteret for dette barn. Den anden forælder er ikke knyttet automatisk.</p>
      )}
    </>
  );
}

/** Dialog med status, forbehold og kilder for én konkret relation. */
export function RelationDialog({ relation, onClose, onSelectPerson }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (relation && !d.open) d.showModal();
    if (!relation && d.open) d.close();
  }, [relation]);

  return (
    <dialog
      ref={ref}
      className="relation-dialog"
      aria-labelledby="rel-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {relation && (
        <div className="dialog-inner">
          <button type="button" className="icon-btn dialog-close" onClick={onClose} aria-label="Luk">×</button>
          <Body relation={relation} onSelectPerson={(id) => { onClose(); onSelectPerson(id); }} />
        </div>
      )}
    </dialog>
  );
}
