import { useEffect, useMemo, useRef } from 'react';
import { events } from '../../data/events';
import { nameBearers } from '../../data/name-history';
import { corrections, openQuestions, rejectedConfusions, researchLeads } from '../../data/research-notes';
import { sourceById } from '../../data/sources';
import type { Claim, LifeEvent, ParentChild } from '../../data/types';
import { formatDate, precisionLabel } from '../../lib/dates';
import {
  childGroups, citationsForPerson, eventsOf, getPerson, identityLinksFor, lifespan, parentLinks, partnerIn,
  portraitFor, siblings, unionsOf, vitalEvent,
} from '../../lib/graph';
import { emptyChildrenText } from '../../lib/layout';
import { CitationItem, CitationList } from '../common/Citations';
import { StatusBadge } from '../common/StatusBadge';
import type { RelationRef } from '../RelationDialog';
import { TimelineList } from '../Timeline/Timeline';

interface Props {
  personId: string;
  onClose: () => void;
  onSelectPerson: (id: string) => void;
  onShowFamily: (id: string) => void;
  onShowInTree: (id: string) => void;
  onOpenRelation: (ref: RelationRef) => void;
  onOpenResearch: (anchor?: string) => void;
  onOpenNameHistory: () => void;
}

function EventRow({ label, ev, missing }: { label: string; ev?: LifeEvent; missing: string }) {
  return (
    <div className="fact">
      <div className="fact-label">{label}</div>
      {ev ? (
        <div className="fact-value">
          <div>
            <strong>{formatDate(ev.date)}</strong>
            {ev.date.precision !== 'exact' && <span className="precision">{precisionLabel(ev.date)}</span>}
            {ev.place && <span className="fact-place">{ev.place}</span>}
          </div>
          {ev.date.derivation && <div className="small muted">Udledt af: {ev.date.derivation}</div>}
          {ev.description && <div className="small">{ev.description}</div>}
          <div className="fact-meta">
            <StatusBadge status={ev.status} />
            <CitationList citations={ev.citations} />
          </div>
        </div>
      ) : (
        <div className="fact-value muted">{missing}</div>
      )}
    </div>
  );
}

function ClaimRow<T>({ claim, render }: { claim: Claim<T>; render: (v: T) => React.ReactNode }) {
  return (
    <li className="claim">
      <div>{render(claim.value)}</div>
      {claim.note && <div className="small muted">{claim.note}</div>}
      <div className="fact-meta">
        <StatusBadge status={claim.status} />
        <CitationList citations={claim.citations} />
      </div>
    </li>
  );
}

export function PersonPanel({ personId, onClose, onSelectPerson, onShowFamily, onShowInTree, onOpenRelation, onOpenResearch, onOpenNameHistory }: Props) {
  const person = getPerson(personId);
  const portrait = portraitFor(person);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [personId]);

  const parents = parentLinks(personId);
  const us = unionsOf(personId);
  const groups = childGroups(personId);
  const sibs = siblings(personId);
  const identity = identityLinksFor(personId);
  const personEvents = eventsOf(personId);
  const baptism = vitalEvent(personId, 'dåb');
  const nameChanges = personEvents.filter((e) => e.type === 'navneændring');
  const questions = openQuestions.filter((q) => q.personIds.includes(personId));
  const rejected = rejectedConfusions.filter((r) => r.relatedPersonId === personId);
  const leads = researchLeads.filter((l) => l.personIds.includes(personId));
  const fixes = corrections.filter((c) => c.personId === personId);
  const allSources = useMemo(() => {
    const map = new Map<string, { locators: Set<string>; about: Set<string> }>();
    for (const { citation, about } of citationsForPerson(personId)) {
      const cur = map.get(citation.sourceId) ?? { locators: new Set(), about: new Set() };
      if (citation.locator) cur.locators.add(citation.locator);
      cur.about.add(about);
      map.set(citation.sourceId, cur);
    }
    return [...map.entries()];
  }, [personId]);

  const hasFather = parents.some((l) => l.role === 'far');
  const hasMother = parents.some((l) => l.role === 'mor');

  const RelPerson = ({ id }: { id: string }) => (
    <button type="button" className="link rel-name" onClick={() => onSelectPerson(id)}>
      {getPerson(id).fullName}
      <span className="rel-years">{lifespan(id)}</span>
    </button>
  );

  const ParentRow = ({ l }: { l: ParentChild }) => (
    <li className="rel">
      <span className="rel-role">{l.role === 'far' ? 'Far' : 'Mor'}</span>
      <RelPerson id={l.parentId} />
      <div className="fact-meta">
        <button type="button" className="status-btn" onClick={() => onOpenRelation({ type: 'pc', ids: [l.id] })} aria-label={`Vis kilder til relationen til ${getPerson(l.parentId).name}`}>
          <StatusBadge status={l.status} />
        </button>
        <CitationList citations={l.citations} />
      </div>
      {l.note && <div className="small muted">{l.note}</div>}
    </li>
  );

  return (
    <aside className="panel" aria-labelledby="panel-title">
      <div className="panel-top">
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Luk personpanel">×</button>
      </div>
      <div className="panel-body" ref={bodyRef}>
        <header className="panel-head">
          <h2 id="panel-title" ref={headingRef} tabIndex={-1}>{person.fullName}</h2>
          {(person.nameNote || person.epithet) && (
            <p className="panel-sub">{[person.nameNote, person.epithet].filter(Boolean).join(' · ')}</p>
          )}
          <p className="panel-years">{lifespan(personId)}</p>
          {person.summary && <p className="panel-summary">{person.summary}</p>}
          <div className="panel-actions">
            <button type="button" className="btn btn--primary" onClick={() => onShowFamily(personId)}>Fokusér på familien</button>
            <button type="button" className="btn" onClick={() => onShowInTree(personId)}>Vis i overblikket</button>
          </div>
        </header>

        {identity.map((h) => (
          <div key={h.id} className="callout callout--warn">
            <strong>{h.label}</strong>
            <p>
              {personId === h.personB ? (
                <>Denne person er en dokumenteret kandidat. Det er ikke bekræftet, at han er </>
              ) : (
                <>Denne identitet er ikke forbundet sikkert med </>
              )}
              <button type="button" className="link" onClick={() => onSelectPerson(personId === h.personA ? h.personB : h.personA)}>
                {personId === h.personA ? 'bibliotekaren Sigurd Bjeld (f. 1918)' : 'Sigurd Bjeld fra Viby ved Aarhus'}
              </button>
              . De sammenlægges ikke, og der tegnes ingen slægtslinje mellem dem.
            </p>
            <button type="button" className="btn btn--small" onClick={() => onOpenRelation({ type: 'identity', ids: [h.id] })}>Om forbeholdet</button>
          </div>
        ))}

        {portrait && (
          <figure className="panel-photo">
            <img src={portrait.file} alt={`${person.fullName}. ${portrait.caption}`} width={portrait.width} height={portrait.height} style={{ aspectRatio: `${portrait.width} / ${portrait.height}` }} />
            <figcaption>
              <span>{portrait.caption}</span>
              <span className="credit">{portrait.credit}</span>
              <span className="small">{portrait.identification}</span>
              {portrait.caveat && <span className="small"><strong>Bemærk:</strong> {portrait.caveat}</span>}
              <a href={portrait.sourcePageUrl} target="_blank" rel="noopener noreferrer">Fotografiets kildeside ↗</a>
              <span className="small muted">{portrait.rightsNote}</span>
            </figcaption>
          </figure>
        )}

        <section className="panel-section">
          <h3>Navn</h3>
          {nameBearers.some((b) => b.personId === personId) && (
            <button type="button" className="note-link" onClick={onOpenNameHistory}>
              <span className="note-kind">Navnehistorie</span> Fra Hansen til Bjeld – hvornår og hvordan navnet kom ind i familien
            </button>
          )}
          <div className="fact">
            <div className="fact-label">Fuldt navn</div>
            <div className="fact-value">{person.fullName}</div>
          </div>
          {person.variants.length > 0 && (
            <ul className="claims">
              {person.variants.map((v, i) => (
                <ClaimRow key={i} claim={v} render={(x) => <>Navneform: <strong>{x}</strong></>} />
              ))}
            </ul>
          )}
        </section>

        {person.group !== 'uafklaret-identitet' && (
          <section className="panel-section">
            <h3>Livsbegivenheder</h3>
            <EventRow label="Fødsel" ev={vitalEvent(personId, 'fødsel')} missing="Ikke fastslået" />
            {baptism && <EventRow label="Dåb" ev={baptism} missing="" />}
            {nameChanges.map((e) => <EventRow key={e.id} label="Navn" ev={e} missing="" />)}
            {us.map((u) => {
              const ev = u.marriageEventId ? events.find((e) => e.id === u.marriageEventId) : undefined;
              return (
                <EventRow
                  key={u.id}
                  label={u.order ? `Vielse (${u.order}.)` : 'Vielse'}
                  ev={ev}
                  missing={`Vielse med ${getPerson(partnerIn(u, personId)).name}: dato ikke fundet`}
                />
              );
            })}
            <EventRow label="Død" ev={vitalEvent(personId, 'død')} missing="Ikke fastslået" />
            {vitalEvent(personId, 'begravelse') && <EventRow label="Begravelse" ev={vitalEvent(personId, 'begravelse')} missing="" />}
          </section>
        )}

        {(person.occupations.length > 0 || person.residences.length > 0) && (
          <section className="panel-section">
            <h3>Erhverv og steder</h3>
            {person.occupations.length > 0 && (
              <ul className="claims">
                {person.occupations.map((o, i) => <ClaimRow key={i} claim={o} render={(x) => x} />)}
              </ul>
            )}
            {person.residences.length > 0 && (
              <>
                <h4>Historiske adresser og steder</h4>
                <p className="small muted">Historiske registreringer – ikke nuværende bopæle.</p>
                <ul className="claims">
                  {person.residences.map((r, i) => (
                    <ClaimRow key={i} claim={r} render={(x) => <><strong>{x.place}</strong>{x.period && <span className="muted"> · {x.period}</span>}</>} />
                  ))}
                </ul>
              </>
            )}
          </section>
        )}

        {person.group !== 'uafklaret-identitet' && (
          <section className="panel-section">
            <h3>Familie</h3>
            <h4>Forældre</h4>
            <ul className="rels">
              {parents.map((l) => <ParentRow key={l.id} l={l} />)}
              {!hasFather && <li className="rel rel--missing"><span className="rel-role">Far</span> Ikke dokumenteret</li>}
              {!hasMother && <li className="rel rel--missing"><span className="rel-role">Mor</span> Ikke dokumenteret</li>}
            </ul>

            <h4>Ægtefæller</h4>
            {us.length ? (
              <ul className="rels">
                {us.map((u) => (
                  <li key={u.id} className="rel">
                    <span className="rel-role">{u.order ? `${u.order}. ægteskab` : u.kind === 'ægteskab' ? 'Ægtefælle' : u.kind}</span>
                    <RelPerson id={partnerIn(u, personId)} />
                    <div className="fact-meta">
                      <button type="button" className="status-btn" onClick={() => onOpenRelation({ type: 'union', ids: [u.id] })} aria-label="Vis kilder til familieenheden">
                        <StatusBadge status={u.status} />
                      </button>
                      <CitationList citations={u.citations} />
                    </div>
                    {u.note && <div className="small muted">{u.note}</div>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">Ingen ægtefælle dokumenteret.</p>
            )}

            <h4>Børn</h4>
            {groups.length === 0 && <p className="empty-children">{emptyChildrenText(us.map((u) => u.id))}</p>}
            {groups.map((g) => (
              <div key={g.union?.id ?? 'single'} className="child-group">
                <p className="child-group-head">
                  {g.union ? <>Med {getPerson(partnerIn(g.union, personId)).name}</> : <>Kun {person.name} er dokumenteret som forælder</>}
                </p>
                {g.children.length ? (
                  <ul className="rels">
                    {g.children.map(({ person: c, links }) => {
                      const own = links.filter((l) => l.parentId === personId);
                      return (
                        <li key={c.id} className="rel">
                          <RelPerson id={c.id} />
                          <div className="fact-meta">
                            {own.map((l) => (
                              <button key={l.id} type="button" className="status-btn" onClick={() => onOpenRelation({ type: 'pc', ids: links.map((x) => x.id) })} aria-label={`Vis kilder til relationen til ${c.name}`}>
                                <StatusBadge status={l.status} />
                              </button>
                            ))}
                            <CitationList citations={own.flatMap((l) => l.citations)} />
                          </div>
                          {links.length === 1 && <div className="small muted">Kun én forælder dokumenteret.</div>}
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="empty-children">{emptyChildrenText(g.union ? [g.union.id] : [])}</p>
                )}
              </div>
            ))}

            {sibs.length > 0 && (
              <>
                <h4>Søskende</h4>
                <div className="chips">
                  {sibs.map(({ person: s, shared }) => (
                    <button key={s.id} type="button" className="chip" onClick={() => onSelectPerson(s.id)} title={shared.length === 1 ? 'Halvsøskende eller kun én fælles forælder dokumenteret' : undefined}>
                      {s.name}{shared.length === 1 && parents.length > 1 ? ' ½' : ''}
                    </button>
                  ))}
                </div>
              </>
            )}
          </section>
        )}

        {personEvents.length > 0 && (
          <section className="panel-section">
            <h3>Tidslinje</h3>
            <TimelineList items={personEvents} currentPersonId={personId} onSelectPerson={onSelectPerson} />
          </section>
        )}

        {(person.corrections?.length || fixes.length > 0) && (
          <section className="panel-section">
            <h3>Rettelser, der er bevaret</h3>
            <ul className="bullets">
              {(person.corrections ?? []).map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          </section>
        )}

        <section className="panel-section">
          <h3>Usikkerheder og manglende oplysninger</h3>
          {person.uncertainties.length ? (
            <ul className="bullets">{person.uncertainties.map((u, i) => <li key={i}>{u}</li>)}</ul>
          ) : (
            <p className="muted">Ingen særskilte forbehold registreret.</p>
          )}
        </section>

        {(questions.length > 0 || rejected.length > 0 || leads.length > 0) && (
          <section className="panel-section">
            <h3>Forskning</h3>
            {questions.map((q) => (
              <button key={q.id} type="button" className="note-link" onClick={() => onOpenResearch(q.id)}>
                <span className="note-kind">Åbent spørgsmål</span> {q.question}
              </button>
            ))}
            {rejected.map((r) => (
              <button key={r.id} type="button" className="note-link note-link--rejected" onClick={() => onOpenResearch(r.id)}>
                <span className="note-kind">Afvist navneforveksling</span> {r.title}
              </button>
            ))}
            {leads.map((l) => (
              <button key={l.id} type="button" className="note-link" onClick={() => onOpenResearch(l.id)}>
                <span className="note-kind">{l.kind}</span> {l.title}
              </button>
            ))}
          </section>
        )}

        {allSources.length > 0 && (
          <section className="panel-section">
            <h3>Kilder for {person.name}</h3>
            <ul className="citation-list">
              {allSources.map(([sid, info]) => (
                <CitationItem
                  key={sid}
                  className="source-summary"
                  citation={{ sourceId: sid, locator: [...info.locators].join('; ') || undefined }}
                  extra={<span className="small muted">Belægger: {[...info.about].join(' · ')}</span>}
                />
              ))}
            </ul>
            <p className="small muted">
              Statusser gengiver den tidligere undersøgelses resultat. {sourceById.size} kilder i alt er registreret i arkivet.
            </p>
          </section>
        )}
      </div>
    </aside>
  );
}
