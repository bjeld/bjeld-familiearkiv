import { useEffect, useRef } from 'react';
import { events } from '../../data/events';
import { P } from '../../data/people';
import { formatDate } from '../../lib/dates';
import { childGroups, getPerson, identityLinksFor, parentLinks, partnerIn, siblings, unionsOf, weakest } from '../../lib/graph';
import { emptyChildrenText } from '../../lib/layout';
import { ARROW_DIR, findNeighbor } from '../../lib/spatialNav';
import { PersonCard } from '../FamilyTree/PersonCard';
import { StatusBadge } from '../common/StatusBadge';
import type { RelationRef } from '../RelationDialog';

interface Props {
  focusId: string;
  selectedId: string | null;
  onFocus: (id: string) => void;
  onOpenPanel: (id: string) => void;
  onOpenRelation: (ref: RelationRef) => void;
}

/** Fokuseret visning: personen, forældre, ægtefæller og børn. */
export function FamilyView({ focusId, selectedId, onFocus, onOpenPanel, onOpenRelation }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const person = getPerson(focusId);
  const parents = parentLinks(focusId);
  const father = parents.find((l) => l.role === 'far');
  const mother = parents.find((l) => l.role === 'mor');
  const parentUnion = father && mother && father.unionId === mother.unionId ? father.unionId : undefined;
  const us = unionsOf(focusId);
  const groups = childGroups(focusId);
  const sibs = siblings(focusId);
  const identity = identityLinksFor(focusId);
  const singleGroup = groups.find((g) => !g.union);

  useEffect(() => {
    const el = rootRef.current?.querySelector<HTMLElement>(`[data-person-id="${focusId}"]`);
    if (el && rootRef.current?.contains(document.activeElement)) el.focus({ preventScroll: true });
    rootRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [focusId]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const dir = ARROW_DIR[e.key];
    const target = e.target as HTMLElement;
    if (!dir || target.dataset.navcard === undefined) return;
    const next = findNeighbor(rootRef.current!, target, dir);
    if (next) {
      e.preventDefault();
      next.focus();
      next.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  };

  const select = (id: string) => (id === focusId ? onOpenPanel(id) : onFocus(id));

  const missing = (label: string, note?: string) => (
    <div className="fv-missing" role="note">
      <span>{label}</span>
      {note && <span className="small">{note}</span>}
    </div>
  );

  return (
    <div className="family-view" ref={rootRef} onKeyDown={onKeyDown}>
      <div className="fv-inner">
        <section className="fv-tier fv-parents" aria-label="Forældre">
          <h2 className="fv-tier-title">Forældre</h2>
          {person.group === 'uafklaret-identitet' ? (
            missing('Forældre ikke registreret', 'Ingen livsdata for denne identitet i materialet.')
          ) : (
            <div className="fv-couple">
              <div className="fv-slot">
                {father ? (
                  <>
                    <PersonCard person={getPerson(father.parentId)} variant="family" onSelect={select} selected={selectedId === father.parentId} />
                    <button type="button" className="status-btn" onClick={() => onOpenRelation({ type: 'pc', ids: [father.id] })} aria-label="Kilder til farrelationen">
                      <StatusBadge status={father.status} prefix="Far" />
                    </button>
                  </>
                ) : (
                  missing('Far ikke dokumenteret', focusId === P.emil ? 'Spor: dødsindførslen 1917 nævner snedker Jens Hansen – ikke fastslået.' : undefined)
                )}
              </div>
              <span className={`fv-union-mark${parentUnion ? '' : ' is-empty'}`} aria-hidden="true">{parentUnion ? '⚭' : ''}</span>
              <div className="fv-slot">
                {mother ? (
                  <>
                    <PersonCard person={getPerson(mother.parentId)} variant="family" onSelect={select} selected={selectedId === mother.parentId} />
                    <button type="button" className="status-btn" onClick={() => onOpenRelation({ type: 'pc', ids: [mother.id] })} aria-label="Kilder til morrelationen">
                      <StatusBadge status={mother.status} prefix="Mor" />
                    </button>
                  </>
                ) : (
                  missing('Mor ikke dokumenteret', father && !father.unionId ? 'Den anden forælder er ikke knyttet automatisk.' : undefined)
                )}
              </div>
            </div>
          )}
          {parents.length > 0 && <div className="fv-stem" aria-hidden="true" />}
        </section>

        <section className="fv-tier fv-focus" aria-label="Valgt person">
          <PersonCard
            person={person}
            variant="family-focus"
            selected
            onSelect={() => onOpenPanel(focusId)}
            extra={<span className="card-cta">Åbn personpanel</span>}
          />
          {identity.map((h) => (
            <button key={h.id} type="button" className="fv-identity" onClick={() => onOpenRelation({ type: 'identity', ids: [h.id] })}>
              <span className="fv-identity-line" aria-hidden="true" />
              <span>
                <strong>{h.label}</strong>
                <span className="small"> – {focusId === h.personA ? 'bibliotekaren Sigurd Bjeld (f. 1918)' : 'Sigurd Bjeld · Viby ved Aarhus'}</span>
              </span>
            </button>
          ))}
          {identity.length > 0 && (
            <div className="fv-identity-goto">
              {identity.map((h) => {
                const other = focusId === h.personA ? h.personB : h.personA;
                return <button key={h.id} type="button" className="btn btn--small" onClick={() => onFocus(other)}>Gå til {focusId === h.personA ? 'bibliotekaren' : 'Viby-identiteten'}</button>;
              })}
            </div>
          )}
          {sibs.length > 0 && (
            <div className="fv-siblings">
              <span className="fv-label">Søskende</span>
              <div className="chips">
                {sibs.map(({ person: s }) => (
                  <button key={s.id} type="button" className="chip" onClick={() => onFocus(s.id)}>{s.name}</button>
                ))}
              </div>
            </div>
          )}
        </section>

        {person.group !== 'uafklaret-identitet' && (
          <section className="fv-tier fv-unions" aria-label="Ægtefæller og børn">
            <h2 className="fv-tier-title">Ægtefæller og børn</h2>
            {us.length === 0 && !singleGroup && (
              <div className="fv-union">
                {missing('Ingen ægtefælle dokumenteret')}
                <p className="empty-children">Børn endnu ikke dokumenteret</p>
              </div>
            )}
            <div className="fv-union-grid">
              {us.map((u) => {
                const g = groups.find((x) => x.union?.id === u.id);
                const ev = u.marriageEventId ? events.find((e) => e.id === u.marriageEventId) : undefined;
                const spouse = partnerIn(u, focusId);
                return (
                  <article key={u.id} className="fv-union">
                    <header className="fv-union-head">
                      <span className="fv-union-title">{u.order ? `${u.order}. ægteskab` : u.kind === 'ægteskab' ? 'Ægteskab' : u.kind}</span>
                      <button type="button" className="status-btn" onClick={() => onOpenRelation({ type: 'union', ids: [u.id] })} aria-label="Kilder til familieenheden">
                        <StatusBadge status={u.status} />
                      </button>
                    </header>
                    <PersonCard person={getPerson(spouse)} variant="family" onSelect={select} selected={selectedId === spouse} />
                    <p className="small fv-union-date">
                      {ev ? <>Vielse {formatDate(ev.date)}{ev.place ? `, ${ev.place}` : ''}</> : 'Vielsesdato ikke fundet'}
                    </p>
                    <div className="fv-children">
                      <span className="fv-label">Børn</span>
                      {g && g.children.length ? (
                        <div className="fv-children-row">
                          {g.children.map(({ person: c, links }) => (
                            <div key={c.id} className="fv-child">
                              <PersonCard person={c} variant="family" onSelect={select} selected={selectedId === c.id} />
                              <button type="button" className="status-btn" onClick={() => onOpenRelation({ type: 'pc', ids: links.map((l) => l.id) })} aria-label={`Kilder til forældrerelationen for ${c.name}`}>
                                <StatusBadge status={weakest(links.map((l) => l.status))} compact prefix="Forældrerelation" />
                              </button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="empty-children">{emptyChildrenText([u.id])}</p>
                      )}
                    </div>
                  </article>
                );
              })}
              {singleGroup && (
                <article className="fv-union fv-union--single">
                  <header className="fv-union-head">
                    <span className="fv-union-title">Børn med kun én dokumenteret forælder</span>
                  </header>
                  <p className="small muted">Kun {person.name} er dokumenteret som forælder. Den anden forælder er ikke knyttet automatisk.</p>
                  <div className="fv-children-row">
                    {singleGroup.children.map(({ person: c, links }) => (
                      <div key={c.id} className="fv-child">
                        <PersonCard person={c} variant="family" onSelect={select} selected={selectedId === c.id} />
                        <button type="button" className="status-btn" onClick={() => onOpenRelation({ type: 'pc', ids: links.map((l) => l.id) })} aria-label={`Kilder til forældrerelationen for ${c.name}`}>
                          <StatusBadge status={weakest(links.map((l) => l.status))} compact prefix="Forældrerelation" />
                        </button>
                      </div>
                    ))}
                  </div>
                </article>
              )}
            </div>
          </section>
        )}
        <p className="fv-hint hide-sm">Klik på en forælder for at gå bagud til anerne, på et barn for at gå frem. Piletaster flytter mellem kortene.</p>
      </div>
    </div>
  );
}
