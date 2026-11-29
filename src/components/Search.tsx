import { useId, useMemo, useRef, useState } from 'react';
import { people } from '../data/people';
import { rejectedConfusions } from '../data/research-notes';
import { formatDate } from '../lib/dates';
import { lifespan } from '../lib/graph';

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

interface Result {
  key: string;
  kind: 'person' | 'afvist';
  id: string;
  title: string;
  sub: string;
}

interface Props {
  onPick: (r: { kind: 'person' | 'afvist'; id: string }) => void;
  onQueryChange?: (matchingIds: Set<string>) => void;
}

export function Search({ onPick, onQueryChange }: Props) {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [alignRight, setAlignRight] = useState(false);
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo<Result[]>(() => {
    const n = norm(q.trim());
    if (!n) return [];
    const terms = n.split(/\s+/);
    const match = (hay: string) => terms.every((t) => norm(hay).includes(t));
    const ps: Result[] = people
      .filter((p) => match([p.name, p.fullName, p.nameNote ?? '', p.epithet ?? '', ...p.variants.map((v) => v.value)].join(' ')))
      .map((p) => ({
        key: p.id,
        kind: 'person',
        id: p.id,
        title: p.fullName,
        sub: [p.epithet, lifespan(p.id)].filter(Boolean).join(' · '),
      }));
    const rej: Result[] = rejectedConfusions.flatMap((r) =>
      r.people
        .filter((p) => match(p.name))
        .map((p) => ({ key: p.id, kind: 'afvist' as const, id: r.id, title: p.name, sub: `Afvist navneforveksling${p.birth ? ` · f. ${formatDate(p.birth)}` : ''}` })),
    );
    return [...ps, ...rej].slice(0, 12);
  }, [q]);

  /** Lås listen til den side af feltet, hvor der er plads – så den ikke skæres af ved skærmkanten. */
  const measure = () => {
    const el = inputRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const listW = Math.min(360, window.innerWidth - 24);
    setAlignRight(r.left + listW > window.innerWidth - 12);
  };

  const update = (v: string) => {
    measure();
    setQ(v);
    setOpen(true);
    setActive(0);
    if (onQueryChange) {
      const n = norm(v.trim());
      onQueryChange(new Set(n ? people.filter((p) => norm(`${p.fullName} ${p.variants.map((x) => x.value).join(' ')}`).includes(n)).map((p) => p.id) : []));
    }
  };

  const pick = (r: Result) => {
    onPick({ kind: r.kind, id: r.id });
    setOpen(false);
    setQ('');
    onQueryChange?.(new Set());
    inputRef.current?.blur();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') (e.preventDefault(), setOpen(true), setActive((a) => Math.min(a + 1, results.length - 1)));
    else if (e.key === 'ArrowUp') (e.preventDefault(), setActive((a) => Math.max(a - 1, 0)));
    else if (e.key === 'Enter' && results[active]) (e.preventDefault(), pick(results[active]));
    else if (e.key === 'Escape') (setOpen(false), update(''));
  };

  const showList = open && q.trim().length > 0;
  return (
    <div className="search">
      <label htmlFor={`${listId}-input`} className="sr-only">Søg efter personnavn</label>
      <input
        ref={inputRef}
        id={`${listId}-input`}
        type="search"
        placeholder="Søg efter navn …"
        autoComplete="off"
        role="combobox"
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={showList && results[active] ? `${listId}-${results[active].key}` : undefined}
        value={q}
        onChange={(e) => update(e.target.value)}
        onFocus={() => (measure(), setOpen(true))}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={onKeyDown}
      />
      {showList && (
        <ul id={listId} role="listbox" className={`search-results${alignRight ? ' search-results--right' : ''}`} aria-label="Søgeresultater">
          {results.length === 0 && <li className="search-empty" role="option" aria-selected="false" aria-disabled="true">Ingen personer matcher “{q}”</li>}
          {results.map((r, i) => (
            <li
              key={r.key}
              id={`${listId}-${r.key}`}
              role="option"
              aria-selected={i === active}
              className={`search-result${i === active ? ' is-active' : ''}${r.kind === 'afvist' ? ' is-rejected' : ''}`}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => pick(r)}
              onMouseEnter={() => setActive(i)}
            >
              <span className="search-title">{r.title}</span>
              <span className="search-sub">{r.sub}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
