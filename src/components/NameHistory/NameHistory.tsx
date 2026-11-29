import { meaningNotes, nameBearers, nameOpenQuestions, nameTimeline } from '../../data/name-history';
import { formatDate } from '../../lib/dates';
import { getPerson, lifespan } from '../../lib/graph';
import { CitationList } from '../common/Citations';
import { StatusBadge } from '../common/StatusBadge';

interface Props {
  onSelectPerson: (id: string) => void;
}

/** Historien om navnet Bjeld: det dokumenterede, baggrunden og det uafklarede. */
export function NameHistory({ onSelectPerson }: Props) {
  return (
    <div className="page name-history">
      <header className="page-head">
        <p className="eyebrow">Navnehistorie</p>
        <h1>Navnet Bjeld</h1>
        <p className="lede">
          Bjeld er ikke et gammelt slægtsnavn i denne gren. Fotografens børn i Svendborg blev født som <em>Hansen</em> og fik navnet Bjeld ved
          navnebevis – Hilmar og Emilie i 1907. Det skete i årene, hvor nye love gjorde det let og billigt at skifte et -sen-navn ud.
        </p>
      </header>

      <section className="name-summary" aria-label="Kort fortalt">
        <div className="name-fact">
          <span className="name-fact-k">Oprindeligt navn</span>
          <span className="name-fact-v">Hansen</span>
          <span className="small muted">efter faderen, fotograf Hans Peter Emil Hansen</span>
        </div>
        <div className="name-fact">
          <span className="name-fact-k">Nyt navn</span>
          <span className="name-fact-v">Bjeld</span>
          <span className="small muted">navnebevis, Svendborg Byfogedkontor</span>
        </div>
        <div className="name-fact">
          <span className="name-fact-k">Dokumenteret dato</span>
          <span className="name-fact-v">4. maj 1907</span>
          <span className="small muted">Hilmar og Emilie (Rikard muligvis 1905)</span>
        </div>
        <div className="name-fact name-fact--open">
          <span className="name-fact-k">Betydning og årsag</span>
          <span className="name-fact-v">Ukendt</span>
          <span className="small muted">ingen kilde forklarer navnevalget</span>
        </div>
      </section>

      <section className="research-section">
        <h2>Fra Hansen til Bjeld</h2>
        <p className="muted small">
          <span className="legend-chip legend-chip--familie">Familien</span> oplysninger fra familiens egne kilder med dokumentationsstatus.{' '}
          <span className="legend-chip legend-chip--baggrund">Baggrund</span> forholdene i Danmark generelt, efter faglitteratur – ikke bevis for familiens motiver.
        </p>
        <ol className="name-timeline">
          {nameTimeline.map((e) => (
            <li key={e.id} className={`nt nt--${e.kind}`}>
              <div className="nt-date">{formatDate(e.date)}</div>
              <div className="nt-card">
                <span className={`legend-chip legend-chip--${e.kind}`}>{e.kind === 'familie' ? 'Familien' : 'Baggrund'}</span>
                <h3>{e.title}</h3>
                <p>{e.body}</p>
                {e.personIds.length > 0 && (
                  <div className="chips">
                    {e.personIds.map((id) => (
                      <button key={id} type="button" className="chip" onClick={() => onSelectPerson(id)}>{getPerson(id).name}</button>
                    ))}
                  </div>
                )}
                <div className="fact-meta">
                  {e.status && <StatusBadge status={e.status} />}
                  <CitationList citations={e.citations} />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="research-section">
        <h2>Hvem bar navnet?</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th scope="col">Person</th><th scope="col">Bjeld?</th><th scope="col">Status</th></tr>
            </thead>
            <tbody>
              {nameBearers.map((b) => (
                <tr key={b.personId}>
                  <td>
                    <button type="button" className="link" onClick={() => onSelectPerson(b.personId)}>{getPerson(b.personId).fullName}</button>
                    <div className="small muted">{lifespan(b.personId)}</div>
                  </td>
                  <td>{b.bjeld}</td>
                  <td><StatusBadge status={b.status} /><CitationList citations={b.citations} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="small muted">Kun personer i den undersøgte kandidatgren. Andre bærere af navnet er ikke undersøgt og er ikke koblet til familien.</p>
      </section>

      <section className="research-section">
        <h2>Hvad betyder “Bjeld”?</h2>
        <div className="lead-grid">
          {meaningNotes.map((m) => (
            <article key={m.id} className="lead">
              <h3>{m.title}</h3>
              <p>{m.body}</p>
              <CitationList citations={m.citations} />
            </article>
          ))}
        </div>
      </section>

      <section className="research-section">
        <h2>Åbne spørgsmål om navnet</h2>
        <ul className="bullets">
          {nameOpenQuestions.map((q, i) => <li key={i}>{q}</li>)}
        </ul>
      </section>
    </div>
  );
}
