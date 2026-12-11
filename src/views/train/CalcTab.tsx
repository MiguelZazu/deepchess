// Calculation training: the board stays still while the player works the whole line out in their
// head (calculation), with the first moves only written down (visualisation), with no pieces on the
// board (blind) or judging who is better (evaluation, checked by Stockfish).
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Chess, type Square } from 'chess.js';
import { ArrowRight, Brain, Check, Eye, EyeOff, Flame, Loader2, Scale, Trash2, Undo2, X } from 'lucide-react';
import { Board } from '../../components/Board';
import { FitBoard, MScreen, TopBarSlot, useIsMobile } from '../../components/mobile';
import { useLook } from '../../lib/look';
import { hexA } from '../../lib/appearance';
import { t } from '../../i18n';
import { loadPuzzles, type Puzzle } from '../../lib/puzzles';
import { localSan } from '../../lib/useCourseDrill';
import { liveEngine } from '../../engine/instances';

type Mode = 'calc' | 'visual' | 'blind' | 'eval';
type Level = 'easy' | 'medium' | 'hard';
const LEVELS: Record<Level, [number, number]> = { easy: [600, 1300], medium: [1300, 1800], hard: [1800, 2600] };
const EMPTY = '8/8/8/8/8/8/8/8 w - - 0 1';
const SKEY = 'dc:calc';

interface Score {
  ok: number;
  total: number;
  streak: number;
  best: number;
}
type Scores = Partial<Record<Mode, Score>>;
const loadScores = (): Scores => {
  try {
    return JSON.parse(localStorage.getItem(SKEY) ?? '{}');
  } catch {
    return {};
  }
};

/** Applies UCI moves to a FEN and returns the positions and SAN moves. */
function play(fen: string, ucis: string[]) {
  const g = new Chess(fen);
  const sans: string[] = [];
  for (const u of ucis) sans.push(g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }).san);
  return { fen: g.fen(), sans, game: g };
}

/** "1.Cxe5 Dxe5 2.Ad4" from SAN moves played from `fen`. */
function numbered(fen: string, sans: string[]) {
  const parts = fen.split(' ');
  let n = Number(parts[5]) || 1;
  let white = parts[1] === 'w';
  return sans
    .map((s, i) => {
      const label = white ? `${n}.${localSan(s)}` : i === 0 ? `${n}…${localSan(s)}` : localSan(s);
      if (!white) n++;
      white = !white;
      return label;
    })
    .join(' ');
}

/** The pieces of each side, written out ("Rg1 Dd1 Tf1 … peones a2 b2"). */
function pieceList(fen: string) {
  const g = new Chess(fen);
  const out: Record<'w' | 'b', string[]> = { w: [], b: [] };
  const order = 'kqrbnp';
  const items: { c: 'w' | 'b'; t: string; sq: string }[] = [];
  for (const row of g.board()) for (const p of row) if (p) items.push({ c: p.color, t: p.type, sq: p.square });
  items.sort((a, b) => order.indexOf(a.t) - order.indexOf(b.t) || a.sq.localeCompare(b.sq));
  for (const c of ['w', 'b'] as const) {
    const mine = items.filter((x) => x.c === c);
    const pieces = mine.filter((x) => x.t !== 'p').map((x) => localSan(x.t.toUpperCase()) + x.sq);
    const pawns = mine.filter((x) => x.t === 'p').map((x) => x.sq);
    out[c] = [...pieces, ...(pawns.length ? [`${t('peones')} ${pawns.join(' ')}`] : [])];
  }
  return out;
}

export function CalcTab() {
  const [mode, setMode] = useState<Mode>(() => (localStorage.getItem('dc:calc-mode') as Mode) || 'calc');
  const [level, setLevel] = useState<Level>(() => (localStorage.getItem('dc:calc-level') as Level) || 'easy');
  const [all, setAll] = useState<Puzzle[] | null>(null);
  const [scores, setScores] = useState<Scores>(loadScores);
  const [n, setN] = useState(0); // changes to draw a new exercise
  const mobile = useIsMobile();
  useEffect(() => {
    loadPuzzles().then(setAll);
  }, []);
  const choose = (m: Mode) => {
    setMode(m);
    localStorage.setItem('dc:calc-mode', m);
    setN((x) => x + 1);
  };
  const chooseLevel = (l: Level) => {
    setLevel(l);
    localStorage.setItem('dc:calc-level', l);
    setN((x) => x + 1);
  };
  const record = useCallback(
    (ok: boolean) => {
      const cur = loadScores();
      const s = cur[mode] ?? { ok: 0, total: 0, streak: 0, best: 0 };
      const streak = ok ? s.streak + 1 : 0;
      const next = { ...cur, [mode]: { ok: s.ok + (ok ? 1 : 0), total: s.total + 1, streak, best: Math.max(s.best, streak) } };
      localStorage.setItem(SKEY, JSON.stringify(next));
      setScores(next);
    },
    [mode],
  );

  // A puzzle that suits the mode: enough moves to calculate, short enough to do without pieces.
  const puzzle = useMemo(() => {
    if (!all) return null;
    const [lo, hi] = LEVELS[level];
    const fits = (p: Puzzle) => {
      if (p.rating < lo || p.rating >= hi) return false;
      if (mode === 'calc') return p.moves.length >= 4 && p.moves.length <= 8;
      if (mode === 'visual') return p.moves.length >= 6 && p.moves.length <= 8;
      if (mode === 'blind') return p.moves.length >= 2 && p.moves.length <= 4;
      return true;
    };
    const pool = all.filter(fits);
    return pool[Math.floor(Math.random() * pool.length)] ?? null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, mode, level, n]);

  const modes: [Mode, string, typeof Brain, string][] = [
    ['calc', t('Cálculo'), Brain, t('El tablero no se mueve: calcula toda la línea (tus jugadas y las del rival) y envíala entera.')],
    ['visual', t('Visualización'), Eye, t('Las primeras jugadas solo están escritas: imagínalas y sigue la línea desde ahí.')],
    ['blind', t('Sin piezas'), EyeOff, t('El tablero está vacío: solo tienes la lista de piezas. Encuentra la solución.')],
    ['eval', t('Evaluación'), Scale, t('¿Quién está mejor y por cuánto? Lo comprueba Stockfish.')],
  ];
  const sc = scores[mode] ?? { ok: 0, total: 0, streak: 0, best: 0 };
  const header = (
    <>
      {mobile ? (
        <TopBarSlot>
          <select value={mode} onChange={(e) => choose(e.target.value as Mode)} aria-label={t('Modo')}>
            {modes.map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </TopBarSlot>
      ) : (
        <div className="calc-modes">
          {modes.map(([id, label, Icon]) => (
            <button key={id} className={mode === id ? 'active' : ''} onClick={() => choose(id)}>
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>
      )}
    </>
  );
  const info = (
    <div className="calc-info">
      {!mobile && header}
      <p className="fine-print">{modes.find((m) => m[0] === mode)![3]}</p>
      <div className="calc-meta">
        <div className="chip-group">
          {(
            [
              ['easy', t('Fácil')],
              ['medium', t('Medio')],
              ['hard', t('Difícil')],
            ] as const
          ).map(([id, label]) => (
            <button key={id} className={`chip ${level === id ? 'active' : ''}`} onClick={() => chooseLevel(id)}>
              {label}
            </button>
          ))}
        </div>
        <span className="chip mono" title={t('Aciertos')}>
          <Check size={13} /> {sc.ok}/{sc.total}
        </span>
        <span className="chip mono" title={t('Racha (mejor)')}>
          <Flame size={13} className="flame" /> {sc.streak} ({sc.best})
        </span>
      </div>
    </div>
  );

  if (!all)
    return (
      <div className="empty-hint">
        <Loader2 size={18} className="spin" /> {t('Cargando problemas…')}
      </div>
    );
  const next = () => setN((x) => x + 1);
  return (
    <div className={`calc ${mobile ? 'm-pad' : ''}`}>
      {mobile && header}
      {puzzle &&
        (mode === 'eval' ? (
          <EvalExercise key={`${puzzle.id}-${n}`} puzzle={puzzle} info={info} onResult={record} onNext={next} />
        ) : (
          <LineExercise key={`${puzzle.id}-${n}-${mode}`} puzzle={puzzle} mode={mode} info={info} onResult={record} onNext={next} />
        ))}
    </div>
  );
}

// ------------------------------------------------------------------ enter a whole line

function LineExercise({
  puzzle,
  mode,
  info,
  onResult,
  onNext,
}: {
  puzzle: Puzzle;
  mode: Mode;
  info: React.ReactNode;
  onResult: (ok: boolean) => void;
  onNext: () => void;
}) {
  const look = useLook();
  const mobile = useIsMobile();
  // Moves given in writing (not shown on the board) before the player takes over.
  const given = mode === 'visual' ? 3 : 1;
  const shownFen = mode === 'visual' ? puzzle.fen : play(puzzle.fen, puzzle.moves.slice(0, 1)).fen;
  const startFen = play(puzzle.fen, puzzle.moves.slice(0, given)).fen; // where the player's line starts
  const givenText = mode === 'visual' ? numbered(puzzle.fen, play(puzzle.fen, puzzle.moves.slice(0, given)).sans) : '';
  const lastGiven = play(puzzle.fen, puzzle.moves.slice(0, 1));
  const solution = puzzle.moves.slice(given);
  const solver = new Chess(startFen).turn() === 'w' ? 'white' : 'black';
  const [line, setLine] = useState<string[]>([]); // UCI moves entered
  const [sel, setSel] = useState<string | null>(null);
  const [msg, setMsg] = useState('');
  const [result, setResult] = useState<null | { ok: boolean; wrongAt: number }>(null);
  const [replay, setReplay] = useState<number | null>(null); // plies of the solution shown after submitting

  const virtual = useMemo(() => play(startFen, line), [startFen, line]);
  const solutionSans = useMemo(() => play(startFen, solution).sans, [startFen, solution]);

  const onSquare = (sq: string) => {
    if (result) return;
    setMsg('');
    const g = virtual.game;
    const piece = g.get(sq as Square);
    if (!sel) {
      if (piece && piece.color === g.turn()) setSel(sq);
      else setMsg(piece ? t('Ahora mueve el otro bando.') : t('En esa casilla no hay ninguna pieza (en la posición que llevas calculada).'));
      return;
    }
    if (sq === sel) return setSel(null);
    if (piece && piece.color === g.turn()) return setSel(sq);
    const from = g.get(sel as Square);
    const promo = from?.type === 'p' && (sq[1] === '8' || sq[1] === '1') ? 'q' : '';
    const legal = g.moves({ square: sel as Square, verbose: true }).some((m) => m.to === sq);
    setSel(null);
    if (!legal) return setMsg(t('Esa jugada no es legal en la posición que llevas calculada.'));
    setLine([...line, sel + sq + promo]);
  };

  const submit = () => {
    if (!line.length) return;
    let wrongAt = -1;
    for (let i = 0; i < solution.length; i++) {
      if (line[i] === solution[i]) continue;
      // The last move may be another mate.
      const isLast = i === solution.length - 1 && i === line.length - 1;
      if (isLast) {
        const after = play(startFen, line);
        if (after.game.isCheckmate()) continue;
      }
      wrongAt = i;
      break;
    }
    if (wrongAt < 0 && line.length > solution.length) wrongAt = solution.length;
    const ok = wrongAt < 0;
    setResult({ ok, wrongAt });
    onResult(ok);
    setReplay(0);
  };

  // After submitting, the solution plays itself on the board.
  useEffect(() => {
    if (replay === null || replay >= solution.length) return;
    const id = window.setTimeout(() => setReplay(replay + 1), replay === 0 ? 500 : 900);
    return () => clearTimeout(id);
  }, [replay, solution.length]);

  const boardFen = mode === 'blind' && !result ? EMPTY : result ? play(startFen, solution.slice(0, replay ?? 0)).fen : shownFen;
  const replayLast = result && replay ? play(startFen, solution.slice(0, replay - 1)).game.move({ from: solution[replay - 1].slice(0, 2), to: solution[replay - 1].slice(2, 4), promotion: solution[replay - 1][4] }) : null;
  const pieces = mode === 'blind' ? pieceList(shownFen) : null;
  const hl: Record<string, string> = {};
  if (sel) hl[sel] = hexA(look.highlight, 0.65);

  const board = (
    <Board
      id="calc-board"
      fen={boardFen}
      orientation={solver}
      lastMove={result ? (replayLast ? { from: replayLast.from, to: replayLast.to } : undefined) : mode !== 'visual' ? { from: lastGiven.game.history({ verbose: true })[0].from, to: lastGiven.game.history({ verbose: true })[0].to } : undefined}
      highlights={hl}
      onSquare={result ? undefined : onSquare}
    />
  );
  const yourMoves = Math.ceil(solution.length / 2);
  const panel = (
    <div className="card ctc calc-panel">
      {info}
      <div className="calc-task">
        <span className={`piece-dot ${solver}`} />
        <b>{solver === 'white' ? t('Juegan blancas') : t('Juegan negras')}</b>
        <span className="muted">
          · {yourMoves === 1 ? t('1 jugada tuya') : t('{n} jugadas tuyas', { n: yourMoves })} · {puzzle.rating}
        </span>
      </div>
      {mode !== 'visual' && <p className="calc-last">{t('Última jugada del rival')}: <b className="mono">{numbered(puzzle.fen, lastGiven.sans)}</b></p>}
      {mode === 'visual' && (
        <p className="calc-last">
          {t('Desde la posición del tablero se juega')}: <b className="mono">{givenText}</b>. {t('Continúa tú.')}
        </p>
      )}
      {pieces && (
        <div className="calc-pieces">
          <div>
            <span className="piece-dot white" /> {pieces.w.join(', ')}
          </div>
          <div>
            <span className="piece-dot black" /> {pieces.b.join(', ')}
          </div>
        </div>
      )}
      <div className={`calc-line mono ${result ? (result.ok ? 'good' : 'bad') : ''}`}>
        {line.length ? numbered(startFen, virtual.sans) : <span className="muted">{t('Pulsa la pieza y luego la casilla de destino, también para las jugadas del rival.')}</span>}
      </div>
      {msg && <p className="calc-msg">{msg}</p>}
      {result && (
        <div className={`calc-result ${result.ok ? 'good' : 'bad'}`}>
          {result.ok ? <Check size={16} /> : <X size={16} />}{' '}
          {result.ok
            ? t('¡Correcto! Has calculado la línea entera.')
            : result.wrongAt >= line.length
              ? t('Bien hasta donde llegaste, pero la línea sigue.')
              : t('Fallo en la jugada {n}.', { n: result.wrongAt + 1 })}
          <div className="mono">
            {t('Solución')}: {numbered(startFen, solutionSans)}
          </div>
        </div>
      )}
      <div className="puzzle-actions">
        {!result ? (
          <>
            <button className="btn" onClick={() => setLine(line.slice(0, -1))} disabled={!line.length}>
              <Undo2 size={16} /> {t('Deshacer')}
            </button>
            <button className="btn ghost" onClick={() => setLine([])} disabled={!line.length}>
              <Trash2 size={16} /> {t('Borrar')}
            </button>
            <button className="btn primary" onClick={submit} disabled={!line.length}>
              <Check size={16} /> {t('Enviar')}
            </button>
          </>
        ) : (
          <button className="btn primary" onClick={onNext}>
            {t('Siguiente')} <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
  if (mobile)
    return (
      <MScreen className="m-drill">
        <div className="m-ct">{panel}</div>
        <FitBoard>{board}</FitBoard>
      </MScreen>
    );
  return (
    <div className="train-layout">
      <section className="board-col">{board}</section>
      <aside className="panel ct-panel">{panel}</aside>
    </div>
  );
}

// ------------------------------------------------------------------ evaluation

const BANDS: { id: number; label: () => string; min: number; max: number }[] = [
  { id: 0, label: () => t('Ganan negras'), min: -Infinity, max: -250 },
  { id: 1, label: () => t('Mejor negras'), min: -250, max: -80 },
  { id: 2, label: () => t('Igualdad'), min: -80, max: 80 },
  { id: 3, label: () => t('Mejor blancas'), min: 80, max: 250 },
  { id: 4, label: () => t('Ganan blancas'), min: 250, max: Infinity },
];
const band = (cp: number) => BANDS.find((b) => cp >= b.min && cp < b.max)!.id;

function EvalExercise({ puzzle, info, onResult, onNext }: { puzzle: Puzzle; info: React.ReactNode; onResult: (ok: boolean) => void; onNext: () => void }) {
  const mobile = useIsMobile();
  // Half of the positions are just after the opponent's mistake, half just before it.
  const [fen] = useState(() => (Math.random() < 0.5 ? puzzle.fen : play(puzzle.fen, puzzle.moves.slice(0, 1)).fen));
  const [pick, setPick] = useState<number | null>(null);
  const [res, setRes] = useState<{ cp: number; line: string } | null>(null);
  const [err, setErr] = useState(false);
  const side = new Chess(fen).turn() === 'w' ? 'white' : 'black';

  useEffect(() => {
    const ac = new AbortController();
    liveEngine()
      .analyze(fen, { depth: 16, signal: ac.signal })
      .then((r) => {
        if (!r || ac.signal.aborted) return;
        const l = r.lines[0];
        if (!l) return setErr(true);
        const raw = l.score.type === 'mate' ? (l.score.value > 0 ? 10000 : -10000) : l.score.value;
        const cp = side === 'white' ? raw : -raw;
        setRes({ cp, line: numbered(fen, play(fen, l.pv.slice(0, 6)).sans) });
      })
      .catch(() => setErr(true));
    return () => ac.abort();
  }, [fen, side]);

  const answered = pick !== null && res;
  useEffect(() => {
    if (pick !== null && res) onResult(band(res.cp) === pick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pick !== null && !!res]);

  const truth = res ? band(res.cp) : null;
  const show = (cp: number) => (Math.abs(cp) >= 10000 ? (cp > 0 ? '+M' : '−M') : `${cp > 0 ? '+' : ''}${(cp / 100).toFixed(1)}`);
  const board = <Board id="eval-board" fen={fen} orientation={side} />;
  const panel = (
    <div className="card ctc calc-panel">
      {info}
      <div className="calc-task">
        <span className={`piece-dot ${side}`} />
        <b>{side === 'white' ? t('Juegan blancas') : t('Juegan negras')}</b>
        <span className="muted">· {t('¿Quién está mejor?')}</span>
      </div>
      <div className="eval-opts">
        {BANDS.map((b) => (
          <button
            key={b.id}
            className={`quiz-opt ${answered ? (b.id === truth ? 'right' : b.id === pick ? 'wrong' : 'dim') : pick === b.id ? 'on' : ''}`}
            disabled={pick !== null}
            onClick={() => setPick(b.id)}
          >
            {b.label()}
          </button>
        ))}
      </div>
      {pick !== null && !res && !err && (
        <p className="muted">
          <Loader2 size={14} className="spin" /> {t('Stockfish está pensando…')}
        </p>
      )}
      {err && <p className="calc-msg">{t('No se pudo evaluar la posición.')}</p>}
      {answered && (
        <div className={`calc-result ${truth === pick ? 'good' : 'bad'}`}>
          {truth === pick ? <Check size={16} /> : <X size={16} />} {t('Stockfish')}: <b className="mono">{show(res.cp)}</b>
          <div className="mono">
            {t('Mejor línea')}: {res.line}
          </div>
        </div>
      )}
      <div className="puzzle-actions">
        <button className="btn primary" onClick={onNext} disabled={pick !== null && !answered && !err}>
          {t('Siguiente')} <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
  if (mobile)
    return (
      <MScreen className="m-drill">
        <div className="m-ct">{panel}</div>
        <FitBoard>{board}</FitBoard>
      </MScreen>
    );
  return (
    <div className="train-layout">
      <section className="board-col">{board}</section>
      <aside className="panel ct-panel">{panel}</aside>
    </div>
  );
}
