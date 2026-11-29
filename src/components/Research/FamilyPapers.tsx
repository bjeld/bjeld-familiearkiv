import { useState } from 'react';
import { familyPapers, READING_LABEL } from '../../data/family-papers';
import { getPerson } from '../../lib/graph';
import { prefersReducedMotion } from '../../lib/spatialNav';
import { CitationList } from '../common/Citations';

interface Props {
  onSelectPerson: (id: string) => void;
}

/** Foto af familiens egne papirer med nummererede felter og foreløbig transskription. */
export function FamilyPapers({ onSelectPerson }: Props) {
  const doc = familyPapers;
  const [active, setActive] = useState<string | null>(null);

  const focusItem = (id: string) => {
    setActive(id);
    document.getElementById(`paper-${id}`)?.scrollIntoView({ block: 'nearest', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  return (
    <div className="papers">
      <p className="muted">{doc.provenance}</p>
      <p className="callout callout--warn">
        Foreløbig aflæsning. <code>[?]</code> markerer usikre ord og <code>[…]</code> ulæselige eller tildækkede passager. Fornavne på mulige nulevende personer er udeladt.
      </p>

      <div className="papers-layout">
        <figure className="papers-figure">
          <div className="papers-photo">
            <img
              src={doc.image.file}
              width={doc.image.width}
              height={doc.image.height}
              alt={doc.image.alt}
              loading="lazy"
            />
            {doc.items.map((it) => (
              <button
                key={it.id}
                type="button"
                className={`paper-region${active === it.id ? ' is-active' : ''}`}
                style={{ left: `${it.region.left}%`, top: `${it.region.top}%`, width: `${it.region.width}%`, height: `${it.region.height}%` }}
                aria-label={`Vis transskription ${it.label}: ${it.title}`}
                onClick={() => focusItem(it.id)}
                onMouseEnter={() => setActive(it.id)}
                onFocus={() => setActive(it.id)}
              >
                <span className="paper-num" aria-hidden="true">{it.label}</span>
              </button>
            ))}
          </div>
          <figcaption className="small muted">
            Klik på et nummer for at se teksten. <a href={doc.image.file} target="_blank" rel="noreferrer">Åbn fotoet i fuld størrelse</a>.
          </figcaption>
        </figure>

        <ol className="papers-items">
          {doc.items.map((it) => (
            <li
              key={it.id}
              id={`paper-${it.id}`}
              className={`paper-item${active === it.id ? ' is-active' : ''}`}
              onMouseEnter={() => setActive(it.id)}
            >
              <div className="paper-item-head">
                <span className="paper-num paper-num--static" aria-hidden="true">{it.label}</span>
                <div>
                  <h3>{it.title}</h3>
                  <p className="small muted">{it.dateText} · <span className={`reading reading--${it.reading}`}>{READING_LABEL[it.reading]}</span></p>
                </div>
              </div>
              <blockquote className="transcript">
                {it.lines.map((l, i) => <p key={i}>{l}</p>)}
              </blockquote>
              {it.note && <p className="small">{it.note}</p>}
              <CitationList citations={it.citations} />
            </li>
          ))}
        </ol>
      </div>

      <div className="lead-grid papers-notes">
        <article className="lead">
          <span className="lead-kind">Tolkning</span>
          <h3>Hvad papirerne kan betyde</h3>
          <ul className="bullets">{doc.meaning.map((m, i) => <li key={i}>{m}</li>)}</ul>
        </article>
        <article className="lead lead--adgangsproblem">
          <span className="lead-kind">Forbehold</span>
          <h3>Det er ikke afgjort</h3>
          <ul className="bullets">{doc.caveats.map((c, i) => <li key={i}>{c}</li>)}</ul>
        </article>
        <article className="lead">
          <span className="lead-kind">Stamtræet</span>
          <h3>Ført ind i arkivet</h3>
          <ul className="bullets">
            {doc.treeUpdates.map((u, i) => (
              <li key={i}>
                {u.text}{' '}
                {u.personIds.map((id) => (
                  <button key={id} type="button" className="chip" onClick={() => onSelectPerson(id)}>{getPerson(id).name}{id.includes('viby') ? ' (Viby)' : ''}</button>
                ))}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  );
}
