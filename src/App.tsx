import { useCallback, useEffect, useState } from 'react';
import { personById } from './data/people';
import { FamilyTree } from './components/FamilyTree/FamilyTree';
import { FamilyView } from './components/FamilyView/FamilyView';
import { Legend } from './components/Legend';
import { NameHistory } from './components/NameHistory/NameHistory';
import { PersonPanel } from './components/PersonPanel/PersonPanel';
import { RelationDialog, type RelationRef } from './components/RelationDialog';
import { Research } from './components/Research/Research';
import { Search } from './components/Search';
import { StoryPlayer } from './components/StoryPlayer/StoryPlayer';
import { FamilyTimeline } from './components/Timeline/Timeline';
import { DEFAULT_FILTERS, ROOT_ID, type Filters } from './lib/graph';

type View = 'overblik' | 'familie' | 'tidslinje' | 'navnet' | 'forskning';
interface Route {
  view: View;
  id?: string;
}

const VIEWS: { key: View; label: string; long?: string }[] = [
  { key: 'overblik', label: 'Overblik' },
  { key: 'familie', label: 'Familie' },
  { key: 'tidslinje', label: 'Tidslinje' },
  { key: 'navnet', label: 'Navnet', long: ' Bjeld' },
  { key: 'forskning', label: 'Forskning', long: ' og kilder' },
];

const MOBILE_Q = '(max-width: 760px)';
const isMobile = () => window.matchMedia(MOBILE_Q).matches;

function parseHash(): Route | null {
  const m = /^#\/(overblik|familie|tidslinje|navnet|forskning)(?:\/([^?]+))?/.exec(window.location.hash);
  if (!m) return null;
  return { view: m[1] as View, id: m[2] ? decodeURIComponent(m[2]) : undefined };
}

const toHash = (r: Route) => `#/${r.view}${r.id ? `/${encodeURIComponent(r.id)}` : ''}`;

function useMobile() {
  const [m, setM] = useState(isMobile);
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_Q);
    const fn = () => setM(mq.matches);
    mq.addEventListener('change', fn);
    return () => mq.removeEventListener('change', fn);
  }, []);
  return m;
}

type Theme = 'system' | 'light' | 'dark';
function readTheme(): Theme {
  try {
    const t = localStorage.getItem('bjeld-theme');
    return t === 'light' || t === 'dark' ? t : 'system';
  } catch {
    return 'system';
  }
}

export default function App() {
  const mobile = useMobile();
  const [route, setRoute] = useState<Route>(() => parseHash() ?? { view: isMobile() ? 'familie' : 'overblik', id: ROOT_ID });
  const [selectedId, setSelectedId] = useState<string>(() => {
    const r = parseHash();
    return r?.id && personById.has(r.id) ? r.id : ROOT_ID;
  });
  const [panelOpen, setPanelOpen] = useState(() => !isMobile());
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [highlight, setHighlight] = useState<Set<string>>(new Set());
  const [focusRequest, setFocusRequest] = useState<{ id: string; nonce: number } | null>(null);
  const [relation, setRelation] = useState<RelationRef | null>(null);
  const [legendOpen, setLegendOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(readTheme);
  const [storyOpen, setStoryOpen] = useState(false);

  useEffect(() => {
    if (theme === 'system') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('bjeld-theme', theme);
    } catch {
      /* lagring ikke tilgængelig */
    }
  }, [theme]);

  // Hash-routing: browserens tilbage-knap navigerer også mellem personer
  useEffect(() => {
    if (!parseHash()) window.history.replaceState(null, '', toHash(route));
    const onHash = () => {
      const r = parseHash();
      if (!r) return;
      setRoute(r);
      if (r.id && personById.has(r.id)) setSelectedId(r.id);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const navigate = useCallback((r: Route, replace = false) => {
    const h = toHash(r);
    if (replace) window.history.replaceState(null, '', h);
    else if (window.location.hash !== h) window.history.pushState(null, '', h);
    setRoute(r);
  }, []);

  const familyFocus = route.view === 'familie' && route.id && personById.has(route.id) ? route.id : selectedId;

  const selectInTree = useCallback(
    (id: string) => {
      setSelectedId(id);
      setPanelOpen(true);
      navigate({ view: 'overblik', id }, true);
    },
    [navigate],
  );

  const focusFamily = useCallback(
    (id: string) => {
      setSelectedId(id);
      navigate({ view: 'familie', id });
    },
    [navigate],
  );

  const openPanel = useCallback((id: string) => {
    setSelectedId(id);
    setPanelOpen(true);
  }, []);

  const selectFromAnywhere = useCallback(
    (id: string) => {
      if (route.view === 'overblik') {
        selectInTree(id);
        setFocusRequest({ id, nonce: Date.now() });
      } else if (route.view === 'familie') {
        focusFamily(id);
        if (!mobile) setPanelOpen(true);
      } else {
        openPanel(id);
      }
    },
    [route.view, selectInTree, focusFamily, openPanel, mobile],
  );

  const showInTree = useCallback(
    (id: string) => {
      setSelectedId(id);
      navigate({ view: 'overblik', id });
      setFocusRequest({ id, nonce: Date.now() });
      if (mobile) setPanelOpen(false);
    },
    [navigate, mobile],
  );

  const openResearch = useCallback(
    (anchor?: string) => {
      navigate({ view: 'forskning', id: anchor });
      if (mobile) setPanelOpen(false);
    },
    [navigate, mobile],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !storyOpen && !relation && panelOpen && !(e.target as HTMLElement).closest('.search')) setPanelOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [relation, panelOpen, storyOpen]);

  const themeLabel = theme === 'system' ? 'Tema: system' : theme === 'light' ? 'Tema: lyst' : 'Tema: mørkt';

  return (
    <div className={`app view-${route.view}${panelOpen ? ' has-panel' : ''}`}>
      <a href="#main" className="skip-link">Spring til indhold</a>
      <header className="masthead">
        <div className="brand">
          <span className="brand-title">Bjeld-familiens arkiv</span>
          <span className="brand-sub">Undersøgt kandidatgren · bibliotekaren Sigurd Bjeld (1918–1997)</span>
        </div>
        <nav className="tabs" aria-label="Visninger">
          {VIEWS.map((v) => (
            <button
              key={v.key}
              type="button"
              className={`tab${route.view === v.key ? ' is-active' : ''}`}
              aria-current={route.view === v.key ? 'page' : undefined}
              onClick={() => navigate({ view: v.key, id: v.key === 'overblik' || v.key === 'familie' ? selectedId : undefined })}
            >
              {v.label}
              {v.long && <span className="hide-sm">{v.long}</span>}
            </button>
          ))}
        </nav>
        <div className="masthead-tools">
          <Search
            onPick={(r) => (r.kind === 'afvist' ? openResearch(r.id) : selectFromAnywhere(r.id))}
            onQueryChange={route.view === 'overblik' ? setHighlight : undefined}
          />
          <button type="button" className="btn play-btn" onClick={() => setStoryOpen(true)} aria-label="Afspil familiehistorien som film med musik">
            <span aria-hidden="true">▶</span>
            <span className="hide-sm"> Afspil</span>
          </button>
          <button
            type="button"
            className="icon-btn theme-btn"
            onClick={() => setTheme(theme === 'system' ? 'light' : theme === 'light' ? 'dark' : 'system')}
            aria-label={`${themeLabel}. Skift tema`}
            title={themeLabel}
          >
            <span aria-hidden="true">{theme === 'dark' ? '☾' : theme === 'light' ? '☀' : '◐'}</span>
          </button>
        </div>
      </header>

      <div className="caveat" role="note">
        <strong>Kandidatgren – ikke bekræftet som brugerens aner.</strong>{' '}
        <span>
          <span className="caveat-detail">Bibliotekaren Sigurd Bjeld (f. 1918) og Sigurd Bjeld fra Viby ved Aarhus er endnu ikke forbundet sikkert. </span>
          <button type="button" className="link" onClick={() => openResearch('q1')}>Læs om forbeholdet</button>
        </span>
      </div>

      <div className="workspace">
        <main id="main" className="main" tabIndex={-1}>
          {route.view === 'overblik' && (
            <>
              <div className="overview-controls">
                <label className="switch">
                  <input type="checkbox" checked={filters.showSideBranches} onChange={(e) => setFilters({ ...filters, showSideBranches: e.target.checked })} />
                  <span>Sidegrene</span>
                </label>
                <label className="switch">
                  <input type="checkbox" checked={filters.showPrinted} onChange={(e) => setFilters({ ...filters, showPrinted: e.target.checked })} />
                  <span><span className="hide-sm">Relationer kun fra </span><span className="show-sm">Kun </span>trykte slægtshistorier</span>
                </label>
                <button type="button" className="btn btn--ghost" aria-expanded={legendOpen} aria-controls="legend-pop" onClick={() => setLegendOpen((o) => !o)}>
                  <span className="hide-sm">Signaturforklaring</span>
                  <span className="show-sm">Signatur</span>
                </button>
              </div>
              {legendOpen && (
                <div id="legend-pop" className="legend-pop" role="region" aria-label="Signaturforklaring">
                  <button type="button" className="icon-btn dialog-close" onClick={() => setLegendOpen(false)} aria-label="Luk signaturforklaring">×</button>
                  <Legend compact />
                </div>
              )}
              <FamilyTree
                filters={filters}
                selectedId={panelOpen ? selectedId : null}
                highlightIds={highlight}
                focusRequest={focusRequest}
                onSelect={selectInTree}
                onOpenRelation={setRelation}
              />
            </>
          )}
          {route.view === 'familie' && (
            <FamilyView
              focusId={familyFocus}
              selectedId={panelOpen ? selectedId : null}
              onFocus={(id) => {
                focusFamily(id);
                if (panelOpen && !mobile) setSelectedId(id);
              }}
              onOpenPanel={openPanel}
              onOpenRelation={setRelation}
            />
          )}
          {route.view === 'tidslinje' && <FamilyTimeline onSelectPerson={openPanel} />}
          {route.view === 'navnet' && <NameHistory onSelectPerson={openPanel} />}
          {route.view === 'forskning' && <Research anchor={route.id} onSelectPerson={openPanel} />}
        </main>
        {panelOpen && (
          <PersonPanel
            personId={selectedId}
            onClose={() => setPanelOpen(false)}
            onSelectPerson={selectFromAnywhere}
            onShowFamily={(id) => {
              focusFamily(id);
              if (mobile) setPanelOpen(false);
            }}
            onShowInTree={showInTree}
            onOpenRelation={setRelation}
            onOpenResearch={openResearch}
            onOpenNameHistory={() => {
              navigate({ view: 'navnet' });
              if (mobile) setPanelOpen(false);
            }}
          />
        )}
      </div>
      <RelationDialog relation={relation} onClose={() => setRelation(null)} onSelectPerson={selectFromAnywhere} />
      {storyOpen && <StoryPlayer onClose={() => setStoryOpen(false)} onSelectPerson={selectFromAnywhere} />}
    </div>
  );
}
