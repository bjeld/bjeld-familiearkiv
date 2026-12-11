import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { buildStory, sceneDuration, type StoryScene } from '../../lib/story';
import { StoryMusic } from '../../lib/storyMusic';
import { StatusBadge } from '../common/StatusBadge';
import './StoryPlayer.css';

interface Props {
  onClose: () => void;
  onSelectPerson: (id: string) => void;
}

/**
 * Filmisk afspilning af familiehistorien. Scenerne bygges fra arkivets
 * data, hver gang afspilleren åbnes, så nye fund kommer med af sig selv.
 */
export function StoryPlayer({ onClose, onSelectPerson }: Props) {
  const scenes = useMemo<StoryScene[]>(() => buildStory(), []);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const music = useRef<StoryMusic | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const scene = scenes[index];
  const duration = sceneDuration(scene);
  const atEnd = index === scenes.length - 1;

  // Musikken startes af klikket, der åbnede afspilleren.
  useEffect(() => {
    const m = new StoryMusic();
    music.current = m;
    m.start(scenes[0].mood);
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      m.stop();
      document.body.style.overflow = prevOverflow;
    };
  }, [scenes]);

  useEffect(() => {
    music.current?.setMood(scene.mood);
  }, [scene]);

  useEffect(() => {
    if (playing) music.current?.resume();
    else music.current?.pause();
  }, [playing]);

  useEffect(() => {
    music.current?.setMuted(muted);
  }, [muted]);

  // Fremdrift i den aktuelle scene (ref'en undgår sideeffekter i state-opdateringer).
  const elapsedRef = useRef(0);
  useEffect(() => {
    elapsedRef.current = 0;
    setElapsed(0);
  }, [index]);
  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      elapsedRef.current += now - last;
      last = now;
      if (elapsedRef.current >= duration) {
        if (atEnd) {
          elapsedRef.current = duration;
          setElapsed(duration);
          setPlaying(false);
          return;
        }
        setIndex((i) => i + 1);
        return;
      }
      setElapsed(elapsedRef.current);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, duration, atEnd, index]);

  // Sæt på pause, når fanen skjules.
  useEffect(() => {
    const fn = () => document.hidden && setPlaying(false);
    document.addEventListener('visibilitychange', fn);
    return () => document.removeEventListener('visibilitychange', fn);
  }, []);

  const go = useCallback((i: number) => setIndex(Math.max(0, Math.min(scenes.length - 1, i))), [scenes.length]);

  const restart = () => {
    setIndex(0);
    setElapsed(0);
    setPlaying(true);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(index + 1);
      else if (e.key === 'ArrowLeft') go(index - 1);
      else if (e.key === 'm' || e.key === 'M') setMuted((m) => !m);
      else if (e.key === ' ' && !(e.target instanceof HTMLButtonElement)) {
        e.preventDefault();
        setPlaying((p) => !p);
      } else return;
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, index, onClose]);

  const progress = (index + Math.min(1, elapsed / duration)) / scenes.length;

  return (
    <div className="story" role="dialog" aria-modal="true" aria-label="Filmisk afspilning af familiehistorien">
      <div className={`story-stage mood-${scene.mood} kind-${scene.kind}`} key={scene.id}>
        {scene.portrait ? (
          <div className="story-photo" aria-hidden="true">
            <img src={scene.portrait.file} alt="" style={{ objectPosition: scene.portrait.focus }} />
          </div>
        ) : (
          scene.backdropYear && (
            <div className="story-year" aria-hidden="true">
              {scene.backdropYear}
            </div>
          )
        )}
        <div className="story-text" aria-live="polite">
          {scene.kicker && <p className="story-kicker">{scene.kicker}</p>}
          {scene.subject && <p className="story-subject">{scene.subject}</p>}
          <h2 className="story-title">{scene.title}</h2>
          {scene.lines.map((l, i) => (
            <p key={i} className="story-line" style={{ animationDelay: `${1.1 + i * 0.9}s` }}>
              {l}
            </p>
          ))}
          {(scene.status || scene.focusId) && (
            <div className="story-meta">
              {scene.status && <StatusBadge status={scene.status} />}
              {scene.focusId && (
                <button
                  type="button"
                  className="story-link"
                  onClick={() => {
                    onSelectPerson(scene.focusId!);
                    onClose();
                  }}
                >
                  Se i arkivet
                </button>
              )}
            </div>
          )}
          {scene.portrait && <p className="story-credit">{scene.portrait.credit}</p>}
        </div>
      </div>

      <div className="story-grain" aria-hidden="true" />

      <div className="story-controls">
        <div className="story-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
        <div className="story-buttons">
          <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Forrige scene">⏮</button>
          {atEnd && !playing ? (
            <button type="button" onClick={restart} aria-label="Afspil forfra">↺</button>
          ) : (
            <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause' : 'Afspil'}>
              {playing ? '❚❚' : '▶'}
            </button>
          )}
          <button type="button" onClick={() => go(index + 1)} disabled={atEnd} aria-label="Næste scene">⏭</button>
          <span className="story-count" aria-live="off">
            {index + 1} / {scenes.length}
          </span>
          <button type="button" onClick={() => setMuted((m) => !m)} aria-pressed={muted} aria-label={muted ? 'Slå lyd til' : 'Slå lyd fra'}>
            {muted ? '🔇' : '🔊'}
          </button>
          <button type="button" ref={closeRef} onClick={onClose} aria-label="Luk afspilningen">✕</button>
        </div>
      </div>
    </div>
  );
}
