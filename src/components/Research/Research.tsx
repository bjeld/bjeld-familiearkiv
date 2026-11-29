import { useEffect } from 'react';
import { corrections, openQuestions, rejectedConfusions, researchLeads } from '../../data/research-notes';
import { sources } from '../../data/sources';
import { formatDate } from '../../lib/dates';
import { getPerson } from '../../lib/graph';
import { CitationItem } from '../common/Citations';
import { Legend } from '../Legend';
import { FamilyPapers } from './FamilyPapers';

interface Props {
  anchor?: string;
  onSelectPerson: (id: string) => void;
}

const LEAD_LABEL: Record<string, string> = {
  arkivspor: 'Arkivspor',
  registerspor: 'Uafklaret registerspor',
  'negativt fund': 'Negativt fund',
  adgangsproblem: 'Adgangsproblem',
  'misvisende fund': 'Misvisende søgeresultat',
  'trukket tilbage': 'Trukket tilbage',
};

export function Research({ anchor, onSelectPerson }: Props) {
  useEffect(() => {
    if (!anchor) return;
    const el = document.getElementById(anchor);
    if (el) {
      el.scrollIntoView({ block: 'start' });
      el.classList.add('flash');
      const t = setTimeout(() => el.classList.remove('flash'), 1600);
      return () => clearTimeout(t);
    }
  }, [anchor]);

  const People = ({ ids }: { ids: string[] }) => (
    <div className="chips">
      {ids.map((id) => (
        <button key={id} type="button" className="chip" onClick={() => onSelectPerson(id)}>{getPerson(id).name}{id.includes('viby') ? ' (Viby)' : ''}</button>
      ))}
    </div>
  );

  return (
    <div className="page research">
      <header className="page-head">
        <h1>Forskning og kilder</h1>
        <p className="lede">
          Åbne spørgsmål, afviste navneforvekslinger, arkivspor og negative fund fra den hidtidige undersøgelse. Arkivspor er ikke automatisk slægtsrelationer.
        </p>
        <nav className="toc" aria-label="Afsnit">
          <a href="#familiepapirer">Familiens egne papirer</a>
          <a href="#aabne">Åbne spørgsmål</a>
          <a href="#afviste">Afviste navneforvekslinger</a>
          <a href="#rettelser">Rettelser</a>
          <a href="#registerspor">Uafklaret Sigurd-registerspor</a>
          <a href="#spor">Arkivspor og negative fund</a>
          <a href="#signatur">Signaturforklaring</a>
          <a href="#kilder">Alle kilder</a>
        </nav>
      </header>

      <section id="familiepapirer" className="research-section">
        <h2>Familiens egne papirer</h2>
        <FamilyPapers onSelectPerson={onSelectPerson} />
      </section>

      <section id="aabne" className="research-section">
        <h2>Åbne spørgsmål</h2>
        <ol className="questions">
          {openQuestions.map((q) => (
            <li key={q.id} id={q.id} className="question">
              <h3>{q.question}</h3>
              <p>{q.context}</p>
              <People ids={q.personIds} />
              {q.citations.length > 0 && (
                <details className="citations">
                  <summary>Kilder ({q.citations.length})</summary>
                  <ul>{q.citations.map((c, i) => <CitationItem key={i} citation={c} />)}</ul>
                </details>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section id="afviste" className="research-section">
        <h2>Afviste navneforvekslinger</h2>
        <p className="muted">Disse personer indgår ikke i stamtræet og må ikke forstås som bibliotekarens aner.</p>
        {rejectedConfusions.map((r) => (
          <article key={r.id} id={r.id} className="rejected">
            <header className="rejected-head">
              <span className="status status--afvist"><span className="status-code" aria-hidden="true">≠</span><span className="status-label">Afvist navneforveksling</span></span>
              <h3>{r.title}</h3>
            </header>
            <p>{r.summary}</p>
            <h4>Derfor er hun ikke Hilmars hustru</h4>
            <ul className="bullets">{r.whyRejected.map((w, i) => <li key={i}>{w}</li>)}</ul>
            <p>
              Den rigtige person:{' '}
              <button type="button" className="link" onClick={() => onSelectPerson(r.relatedPersonId)}>{getPerson(r.relatedPersonId).fullName}, f. 19. oktober 1890</button>
            </p>
            {r.people.length > 0 && (
              <details className="rejected-people">
                <summary>Navnefællens familie ifølge private slægtstræer ({r.people.length} personer)</summary>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr><th scope="col">Navn</th><th scope="col">Født</th><th scope="col">Død</th><th scope="col">Rolle</th></tr>
                    </thead>
                    <tbody>
                      {r.people.map((p) => (
                        <tr key={p.id}>
                          <td>{p.name}</td>
                          <td>{p.birth ? formatDate(p.birth) : '–'}</td>
                          <td>{p.death ? formatDate(p.death) : '–'}</td>
                          <td>{p.role}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            )}
            <p className="callout callout--warn">{r.caveat}</p>
            <h4>Kilder</h4>
            <ul className="citation-list">{r.citations.map((c, i) => <CitationItem key={i} citation={c} />)}</ul>
          </article>
        ))}
      </section>

      <section id="rettelser" className="research-section">
        <h2>Rettelser, der er bevaret</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th scope="col">Person</th><th scope="col">Tidligere aflæsning</th><th scope="col">Rettet</th><th scope="col">Grundlag</th></tr>
            </thead>
            <tbody>
              {corrections.map((c) => (
                <tr key={c.id}>
                  <td><button type="button" className="link" onClick={() => onSelectPerson(c.personId)}>{getPerson(c.personId).name}</button></td>
                  <td><s>{c.wrong}</s></td>
                  <td><strong>{c.right}</strong></td>
                  <td>{c.basis}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="registerspor" className="research-section">
        <h2>Uafklaret registerspor</h2>
        <p className="muted">Navnetræffere uden fødselsdato, forældre eller adresse. De er ikke knyttet til nogen person i stamtræet og indgår ikke i slægtsrelationerne.</p>
        {researchLeads.filter((l) => l.kind === 'registerspor').map((l) => (
          <article key={l.id} id={l.id} className="lead lead--registerspor">
            <span className="lead-kind">{LEAD_LABEL[l.kind]} · ikke knyttet til nogen person</span>
            <h3>{l.title}</h3>
            {l.body.map((b, i) => <p key={i}>{b}</p>)}
            <ul className="citation-list">{l.citations.map((c, i) => <CitationItem key={i} citation={c} />)}</ul>
          </article>
        ))}
      </section>

      <section id="spor" className="research-section">
        <h2>Arkivspor, negative fund og adgangsproblemer</h2>
        <div className="lead-grid">
          {researchLeads.filter((l) => l.kind !== 'registerspor').map((l) => (
            <article key={l.id} id={l.id} className={`lead lead--${l.kind.replace(/\s/g, '-')}`}>
              <span className="lead-kind">{LEAD_LABEL[l.kind]}</span>
              <h3>{l.title}</h3>
              {l.body.map((b, i) => <p key={i}>{b}</p>)}
              <People ids={l.personIds} />
              {l.citations.length > 0 && (
                <details className="citations">
                  <summary>Kilder ({l.citations.length})</summary>
                  <ul>{l.citations.map((c, i) => <CitationItem key={i} citation={c} />)}</ul>
                </details>
              )}
            </article>
          ))}
        </div>
      </section>

      <section id="signatur" className="research-section">
        <h2>Signaturforklaring</h2>
        <Legend />
      </section>

      <section id="kilder" className="research-section">
        <h2>Alle kilder ({sources.length})</h2>
        <p className="muted small">Kildelinks åbnes eksternt. Ingen kilder er genkontrolleret i forbindelse med denne præsentation.</p>
        <ul className="citation-list sources-all">
          {sources.map((s) => <CitationItem key={s.id} citation={{ sourceId: s.id }} />)}
        </ul>
      </section>
    </div>
  );
}
