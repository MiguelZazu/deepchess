// The map of openings (explore every popular move from the start: how often it is played, how good
// it is and what opening it is) and the repertoire (the courses you play, the opponent's replies
// they cover and the holes they leave).
import { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import { ArrowLeft, BookOpen, ChevronRight, Dices, GraduationCap, Home, Info, Loader2, Plus, Shield, Star, X } from 'lucide-react';
import { Board } from '../../components/Board';
import { FitBoard, MScreen, Sheet, useIsMobile } from '../../components/mobile';
import { getLang, t, tr } from '../../i18n';
import { familyName } from '../../lib/repertoire';
import type { Course, Side } from '../../lib/openingCourses';
import { childrenOf, coursesAt, loadMap, nameAt, STYLE, type MapNode } from '../../lib/openingMap';
import { localSan } from '../../lib/useCourseDrill';

type OpenMap = Map<string, MapNode>;

export function useOpeningMap() {
  const [map, setMap] = useState<OpenMap | null>(null);
  useEffect(() => {
    loadMap().then(setMap);
  }, []);
  return map;
}

const label = (san: string, ply: number) => `${Math.floor(ply / 2) + 1}${ply % 2 ? '…' : '.'}${localSan(san)}`;
const numbered = (sans: string[]) => sans.map((s, i) => (i % 2 === 0 ? `${i / 2 + 1}.${localSan(s)}` : localSan(s))).join(' ');
const pawns = (cp: number) => (Math.abs(cp) >= 9000 ? (cp > 0 ? '+M' : '−M') : `${cp > 0 ? '+' : cp < 0 ? '−' : ''}${Math.abs(cp / 100).toFixed(1)}`);
const famOf = (name: string) => name.split(':')[0].trim();
/** Lichess opening name with the family in Spanish when the app is in Spanish. */
const nice = (name: string) => {
  if (getLang() !== 'es') return name;
  const i = name.indexOf(':');
  return i < 0 ? familyName(name) : `${familyName(name.slice(0, i).trim())}:${name.slice(i + 1)}`;
};
const STYLE_LABEL: Record<string, () => string> = {
  aggressive: () => t('agresiva'),
  theory: () => t('mucha teoría'),
  solid: () => t('sólida'),
  strategic: () => t('estratégica'),
  simple: () => t('fácil de aprender'),
  hypermodern: () => t('hipermoderna'),
  counter: () => t('contraataque'),
  provocative: () => t('provocativa'),
  classical: () => t('clásica'),
  open: () => t('abierta'),
  gambit: () => t('gambito'),
  surprise: () => t('sorpresa'),
  unbalanced: () => t('desequilibrada'),
  positional: () => t('posicional'),
  flexible: () => t('flexible'),
  system: () => t('sistema'),
  active: () => t('activa'),
  dubious: () => t('dudosa'),
};

// ------------------------------------------------------------------ map

export function OpeningMapView({ courses, onOpen }: { courses: Course[]; onOpen: (c: Course) => void }) {
  const map = useOpeningMap();
  const [path, setPath] = useState<string[]>([]);
  const [info, setInfo] = useState(false);
  const mobile = useIsMobile();
  const key = path.join(' ');
  const game = useMemo(() => {
    const g = new Chess();
    for (const s of path) g.move(s);
    return g;
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!map)
    return (
      <div className="empty-hint">
        <Loader2 size={18} className="spin" /> {t('Cargando el mapa…')}
      </div>
    );

  const node = map.get(key);
  const kids = childrenOf(map, key);
  const total = kids.reduce((s, k) => s + k.games, 0);
  const named = nameAt(map, key);
  const white = game.turn() === 'w';
  const forMover = (cp: number) => (white ? cp : -cp);
  const popular = kids.filter((k) => k.games / total >= 0.05);
  const best = popular.length ? popular.reduce((a, b) => (forMover(b.evalW) > forMover(a.evalW) ? b : a)) : null;
  const at = coursesAt(courses, key);
  const theoryCourse = [...at.white, ...at.black].find((c) => c.theory && path.length >= Math.min(c.first.split(' ').length, 6));
  const style = named?.name ? (STYLE[famOf(named.name)] ?? []) : [];
  const last = game.history({ verbose: true }).at(-1);
  const go = (p: string[]) => setPath(p);

  const board = (
    <Board
      id="map-board"
      fen={game.fen()}
      orientation="white"
      lastMove={last ? { from: last.from, to: last.to } : undefined}
      arrows={popular.slice(0, 3).map((k) => {
        const m = new Chess(game.fen()).move(k.san);
        return { from: m.from, to: m.to, color: k === best ? 'rgba(96, 178, 84, 0.8)' : 'rgba(66, 135, 245, 0.6)' };
      })}
      onMove={(from, to, promotion) => {
        try {
          const m = new Chess(game.fen()).move({ from, to, promotion });
          setPath([...path, m.san]);
          return true;
        } catch {
          return false;
        }
      }}
    />
  );

  const crumbs = (
    <div className="map-crumbs">
      <button className="icon-btn" onClick={() => go([])} title={t('Posición inicial')} aria-label={t('Posición inicial')}>
        <Home size={16} />
      </button>
      <button className="icon-btn" onClick={() => go(path.slice(0, -1))} disabled={!path.length} title={t('Atrás')} aria-label={t('Atrás')}>
        <ArrowLeft size={16} />
      </button>
      <div className="map-path mono">
        {path.length ? (
          path.map((s, i) => (
            <button key={i} className={i === path.length - 1 ? 'cur' : ''} onClick={() => go(path.slice(0, i + 1))}>
              {i % 2 === 0 ? `${i / 2 + 1}.` : ''}
              {localSan(s)}
            </button>
          ))
        ) : (
          <span className="muted">{t('Posición inicial')}</span>
        )}
      </div>
    </div>
  );

  const head = (
    <div className="map-head">
      <div className="map-name">
        {named?.name ? (
          <>
            <b>{nice(named.name)}</b> <span className="eco">{named.eco}</span>
          </>
        ) : (
          <b>{path.length ? t('Sin nombre') : t('Posición inicial')}</b>
        )}
      </div>
      <div className="map-tags">
        {style.map((s) => (
          <span key={s} className="chip">
            {STYLE_LABEL[s]?.() ?? s}
          </span>
        ))}
        {node && (
          <span className="chip mono" title={t('Valoración de Stockfish (positivo = ventaja blanca)')}>
            {pawns(node.evalW)}
          </span>
        )}
        {node && <span className="chip mono" title={t('Partidas en la muestra')}>{node.games.toLocaleString()}</span>}
      </div>
    </div>
  );

  const moves = (
    <div className="map-moves">
      {kids.length === 0 && <p className="muted">{t('Pocas partidas llegan aquí: fuera del mapa. Puedes seguir moviendo piezas en el tablero.')}</p>}
      {kids.map((k) => {
        const share = k.games / total;
        const ownName = k.name && k.name !== named?.name ? nice(k.name) : '';
        return (
          <button key={k.san} className="map-move" onClick={() => go([...path, k.san])}>
            <span className="mm-san mono">{label(k.san, path.length)}</span>
            <span className="mm-bar">
              <i style={{ width: `${Math.max(2, share * 100)}%` }} />
              <em>{Math.round(share * 100)}%</em>
            </span>
            <span className={`mm-eval mono ${forMover(k.evalW) > 60 ? 'good' : forMover(k.evalW) < -60 ? 'bad' : ''}`}>{pawns(k.evalW)}</span>
            <span className="mm-name">
              {k === best && <Star size={12} className="mm-best" />}
              {ownName}
            </span>
            <ChevronRight size={14} className="muted" />
          </button>
        );
      })}
    </div>
  );

  const advice = popular.length > 1 && (
    <div className="map-advice">
      <h4>{white ? t('Para las blancas, aquí conviene…') : t('Para las negras, aquí conviene…')}</h4>
      <ul>
        {[...popular]
          .sort((a, b) => forMover(b.evalW) - forMover(a.evalW))
          .slice(0, 3)
          .map((k) => {
            const cs = coursesAt(courses, [...path, k.san].join(' '))[white ? 'white' : 'black'];
            return (
              <li key={k.san}>
                <button className="link" onClick={() => go([...path, k.san])}>
                  <b className="mono">{label(k.san, path.length)}</b>
                </button>{' '}
                <span className="muted">
                  {pawns(k.evalW)} · {Math.round((k.games / total) * 100)}%{k.name ? ` · ${nice(k.name)}` : ''}
                </span>
                {cs.slice(0, 2).map((c) => (
                  <button key={c.id} className="chip course-chip" onClick={() => onOpen(c)}>
                    <GraduationCap size={12} /> {tr(c.name)}
                  </button>
                ))}
              </li>
            );
          })}
      </ul>
      <p className="fine-print">{t('Ordenadas por la valoración de Stockfish entre las jugadas que se juegan en al menos el 5% de las partidas. La estrella marca la mejor.')}</p>
    </div>
  );

  const coursesEl = (at.white.length > 0 || at.black.length > 0) && (
    <div className="map-courses">
      <h4>{t('Cursos de esta apertura')}</h4>
      <div className="chip-group">
        {[...at.white, ...at.black].map((c) => (
          <button key={c.id} className="chip course-chip" onClick={() => onOpen(c)}>
            <span className={`piece-dot ${c.side}`} /> {tr(c.name)}
          </button>
        ))}
      </div>
    </div>
  );

  const theoryEl = theoryCourse?.theory && (
    <div className="map-theory">
      <h4>
        <BookOpen size={14} /> {tr(theoryCourse.name)}{' '}
        <span className="muted">({theoryCourse.side === 'white' ? t('desde el lado blanco') : t('desde el lado negro')})</span>
      </h4>
      <p>{tr(theoryCourse.theory.summary)}</p>
      <div className="map-sw">
        <div>
          <b className="good">{t('Puntos fuertes')}</b>
          <ul>
            {theoryCourse.theory.strengths.map((s, i) => (
              <li key={i}>{tr(s)}</li>
            ))}
          </ul>
        </div>
        <div>
          <b className="bad">{t('Puntos débiles')}</b>
          <ul>
            {theoryCourse.theory.weaknesses.map((s, i) => (
              <li key={i}>{tr(s)}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );

  const intro = !path.length && (
    <p className="fine-print">
      {t('Explora las aperturas desde la primera jugada. Cada barra es el porcentaje de partidas de Lichess en que se juega esa jugada; el número, la valoración de Stockfish (positivo = mejor para blancas). Pulsa una jugada o mueve en el tablero.')}
    </p>
  );

  if (mobile)
    return (
      <MScreen className="m-map">
        {crumbs}
        <div className="m-map-head">
          {head}
          <button className="icon-btn" onClick={() => setInfo(true)} aria-label={t('Información')} title={t('Información')}>
            <Info size={18} />
          </button>
        </div>
        <FitBoard>{board}</FitBoard>
        <div className="m-map-moves">{moves}</div>
        <Sheet open={info} title={named?.name ? nice(named.name) : t('Posición inicial')} onClose={() => setInfo(false)}>
          {intro}
          {advice}
          {coursesEl}
          {theoryEl}
        </Sheet>
      </MScreen>
    );
  return (
    <div className="train-layout map-layout">
      <section className="board-col">{board}</section>
      <aside className="panel map-panel">
        <div className="card">
          {crumbs}
          {head}
          {intro}
          {moves}
        </div>
        {(advice || coursesEl || theoryEl) && (
          <div className="card">
            {advice}
            {coursesEl}
            {theoryEl}
          </div>
        )}
      </aside>
    </div>
  );
}

// ------------------------------------------------------------------ repertoire

export type Repertoire = Record<Side, string[]>;
const RKEY = 'dc:repertoire';
export function loadRepertoire(): Repertoire | null {
  try {
    const r = JSON.parse(localStorage.getItem(RKEY) ?? 'null');
    return r && Array.isArray(r.white) && Array.isArray(r.black) ? r : null;
  } catch {
    return null;
  }
}
export function saveRepertoire(r: Repertoire) {
  localStorage.setItem(RKEY, JSON.stringify(r));
}

export interface Hole {
  path: string[];
  weight: number; // share of your games that reach this move
  name: string | null;
}

/**
 * How much of the opponent's play the chosen courses cover: walks the map from the start, following
 * the courses' moves on your turns and every popular reply on the opponent's.
 */
export function coverage(map: OpenMap, chosen: Course[], side: Side) {
  const lines = chosen.flatMap((c) => c.lines.filter((l) => !l.trap).map((l) => l.moves.map((m) => m.san)));
  const holes: Hole[] = [];
  let covered = 0;
  const rec = (sans: string[], weight: number) => {
    const ply = sans.length;
    const through = lines.filter((l) => l.length > ply && sans.every((s, i) => l[i] === s));
    if (!through.length || ply >= 14) {
      covered += weight; // the course has led you here: from now on you play the position
      return;
    }
    const mine = (ply % 2 === 0) === (side === 'white');
    if (mine) {
      // Your move: the one your courses play (if they disagree, the weight is shared).
      const next = [...new Set(through.map((l) => l[ply]))];
      for (const s of next) rec([...sans, s], weight / next.length);
      return;
    }
    const kids = childrenOf(map, sans.join(' '));
    const total = kids.reduce((s, k) => s + k.games, 0);
    if (!total) {
      covered += weight;
      return;
    }
    const known = new Set(through.map((l) => l[ply]));
    for (const k of kids) {
      const w = (weight * k.games) / total;
      if (known.has(k.san)) rec([...sans, k.san], w);
      else holes.push({ path: [...sans, k.san], weight: w, name: nameAt(map, k.path)?.name ?? null });
    }
  };
  rec([], 1);
  holes.sort((a, b) => b.weight - a.weight);
  return { covered, holes };
}

export function RepertoireView({
  courses,
  progressCourses,
  onOpen,
  onPractice,
}: {
  courses: Course[];
  progressCourses: Record<Side, string[]>; // courses you have started, for the first suggestion
  onOpen: (c: Course, lineId?: string) => void;
  onPractice: (side: Side) => void;
}) {
  const map = useOpeningMap();
  const [rep, setRep] = useState<Repertoire>(() => loadRepertoire() ?? progressCourses);
  const update = (r: Repertoire) => {
    setRep(r);
    saveRepertoire(r);
  };
  if (!map)
    return (
      <div className="empty-hint">
        <Loader2 size={18} className="spin" /> {t('Cargando el mapa…')}
      </div>
    );
  return (
    <div className="repertoire">
      <p className="fine-print">
        {t('Elige las aperturas que juegas con cada color (con teoría o de la base de datos). Verás qué parte de las respuestas del rival cubren (según su frecuencia en Lichess) y los huecos que quedan, con el curso o el desvío que los cubre. La práctica del repertorio elige las variantes según lo que más se juega.')}
      </p>
      <div className="rep-cols">
        {(['white', 'black'] as const).map((side) => (
          <RepSide
            key={side}
            side={side}
            map={map}
            courses={courses}
            chosen={rep[side]}
            onChange={(ids) => update({ ...rep, [side]: ids })}
            onOpen={onOpen}
            onPractice={() => onPractice(side)}
          />
        ))}
      </div>
    </div>
  );
}

function RepSide({
  side,
  map,
  courses,
  chosen,
  onChange,
  onOpen,
  onPractice,
}: {
  side: Side;
  map: OpenMap;
  courses: Course[];
  chosen: string[];
  onChange: (ids: string[]) => void;
  onOpen: (c: Course, lineId?: string) => void;
  onPractice: () => void;
}) {
  const mine = chosen.map((id) => courses.find((c) => c.id === id)).filter((c): c is Course => !!c);
  const { covered, holes } = useMemo(() => coverage(map, mine, side), [map, chosen.join(','), side]); // eslint-disable-line react-hooks/exhaustive-deps
  const options = courses.filter((c) => c.side === side && !chosen.includes(c.id));
  const byName = (a: Course, b: Course) => tr(a.name).localeCompare(tr(b.name));
  const guidedOpts = options.filter((c) => c.guided);
  const dbOpts = options.filter((c) => !c.guided).sort(byName);
  const big = holes.filter((h) => h.weight >= 0.004).slice(0, 12);
  const pct = Math.round(covered * 100);
  return (
    <div className="card rep-side">
      <h3>
        <span className={`piece-dot ${side}`} /> {side === 'white' ? t('Con blancas') : t('Con negras')}
      </h3>
      <div className="chip-group">
        {mine.map((c) => (
          <span key={c.id} className="chip rep-chip">
            <button className="link" onClick={() => onOpen(c)}>
              {tr(c.name)}
            </button>
            <button className="icon-btn tiny" onClick={() => onChange(chosen.filter((x) => x !== c.id))} aria-label={t('Quitar')} title={t('Quitar')}>
              <X size={12} />
            </button>
          </span>
        ))}
        <label className="chip rep-add">
          <Plus size={12} />
          <select
            value=""
            onChange={(e) => e.target.value && onChange([...chosen, e.target.value])}
            aria-label={t('Añadir curso')}
          >
            <option value="">{t('Añadir curso')}</option>
            <optgroup label={t('Aperturas con teoría y explicaciones')}>
              {guidedOpts.map((c) => (
                <option key={c.id} value={c.id}>
                  {tr(c.name)}
                </option>
              ))}
            </optgroup>
            {dbOpts.length > 0 && (
              <optgroup label={t('Más aperturas de la base de datos')}>
                {dbOpts.map((c) => (
                  <option key={c.id} value={c.id}>
                    {`${tr(c.name)} · ${c.first
                      .split(' ')
                      .slice(0, 6)
                      .map((m, i) => (i % 2 === 0 ? `${i / 2 + 1}.${localSan(m)}` : localSan(m)))
                      .join(' ')}`}
                  </option>
                ))}
              </optgroup>
            )}
          </select>
        </label>
      </div>
      {mine.length > 0 && (
        <>
          <div className="rep-cov">
            <Shield size={16} />
            <div className="cc-bar">
              <i style={{ width: `${pct}%` }} />
            </div>
            <b className="mono">{pct}%</b>
          </div>
          <p className="fine-print">{t('de las partidas siguen tu repertorio hasta el final de sus variantes (o 7 jugadas).')}</p>
          <button className="btn primary small" onClick={onPractice}>
            <Dices size={15} /> {t('Practicar este repertorio')}
          </button>
          {big.length > 0 && (
            <>
              <h4>{t('Huecos: el rival juega…')}</h4>
              <ul className="rep-holes">
                {big.map((h) => {
                  const p = h.path.join(' ');
                  const fix = courses.filter(
                    (c) => c.guided && c.side === side && c.lines.some((l) => !l.trap && h.path.every((s, i) => l.moves[i]?.san === s)),
                  );
                  return (
                    <li key={p}>
                      <div>
                        <span className="mono">
                          {h.path.length > 1 ? `${numbered(h.path.slice(0, -1))} ` : ''}
                          <b>{label(h.path.at(-1)!, h.path.length - 1)}</b>
                        </span>{' '}
                        <span className="muted">
                          · {(h.weight * 100).toFixed(h.weight >= 0.1 ? 0 : 1)}%{h.name ? ` · ${nice(h.name)}` : ''}
                        </span>
                      </div>
                      {fix.length > 0 ? (
                        <div className="chip-group">
                          {fix.slice(0, 3).map((c) => {
                            const l = c.lines.find((x) => !x.trap && h.path.every((s, i) => x.moves[i]?.san === s))!;
                            return (
                              <button key={c.id} className="chip course-chip" onClick={() => (chosen.includes(c.id) ? onOpen(c, l.id) : onChange([...chosen, c.id]))}>
                                <Plus size={12} /> {tr(c.name)}
                                {l.sideline ? ` (${t('desvío')})` : ''}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="muted small">{t('Ningún curso cubre esta jugada todavía.')}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </>
          )}
          {!big.length && <p className="good">{t('¡Sin huecos importantes!')}</p>}
        </>
      )}
    </div>
  );
}

/** Weight of a line for the repertoire practice: how often the games reach its last known position. */
export function lineWeight(map: OpenMap, sans: string[]) {
  let w = 1;
  for (let i = 1; i <= sans.length; i++) {
    const n = map.get(sans.slice(0, i).join(' '));
    if (!n) break;
    w = n.games;
  }
  return w;
}
