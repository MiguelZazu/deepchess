// Parts of the openings trainer: the variation tree, the «why?» questions, playing on from the end
// of a line against Stockfish, the puzzles of an opening and the analysis of the player's own games.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Chess } from 'chess.js';
import { ArrowLeft, ArrowRight, Bot, Check, Eye, Lightbulb, Loader2, RefreshCw, RotateCcw, Target, X } from 'lucide-react';
import { Board } from '../../components/Board';
import { FitBoard, MScreen, useIsMobile } from '../../components/mobile';
import { useLook } from '../../lib/look';
import { hexA } from '../../lib/appearance';
import { t, tr } from '../../i18n';
import { isDue, lineKey, type Course, type CourseLine, type Progress } from '../../lib/openingCourses';
import { buildTree, matchGames, pgnMoves, type CourseStats, type MyGame, type Question, type TreeNode } from '../../lib/openingTools';
import { localSan } from '../../lib/useCourseDrill';
import { liveEngine } from '../../engine/instances';
import { usePuzzleGame } from '../../lib/usePuzzleGame';
import type { Puzzle } from '../../lib/puzzles';
import type { GameSummary } from '../../lib/types';
import { loadAccounts } from '../../lib/storage';
import { chesscomArchiveGames, chesscomArchives, lichessGames } from '../../lib/api';

const moveLabel = (node: TreeNode, first: boolean) => {
  const n = Math.ceil(node.ply / 2);
  const white = node.ply % 2 === 1;
  return `${white ? `${n}.` : first ? `${n}…` : ''}${localSan(node.san)}`;
};

// ------------------------------------------------------------------ variation tree

export function TreeView({
  course,
  progress,
  active,
  onPick,
}: {
  course: Course;
  progress: Progress;
  active: CourseLine;
  onPick: (line: CourseLine) => void;
}) {
  const tree = useMemo(() => buildTree(course), [course]);
  const status = (l: CourseLine) => {
    const p = progress[lineKey(l)];
    if (isDue(p)) return <span className="tv-tag due">{t('repasar')}</span>;
    if (p?.learned) return <span className="tv-tag ok">✓{p.understood ? ' 💡' : ''}</span>;
    return <span className="tv-tag new">{t('nueva')}</span>;
  };
  const pick = (node: TreeNode) => onPick(node.lines.includes(active) ? active : node.lines[0]);

  /** One branch: moves while there is a single continuation, then the sub-branches. */
  const branch = (start: TreeNode, key: string): ReactNode => {
    const seq: TreeNode[] = [];
    let node = start;
    seq.push(node);
    while (node.children.length === 1) {
      node = node.children[0];
      seq.push(node);
    }
    const onActive = node.lines.includes(active);
    return (
      <div className={`tv-branch ${onActive ? 'on' : ''}`} key={key}>
        <div className="tv-moves">
          {seq.map((n, i) => (
            <button key={i} className={`tv-move mono ${active.moves[n.ply - 1]?.san === n.san && n.lines.includes(active) ? 'cur' : ''}`} onClick={() => pick(n)}>
              {moveLabel(n, i === 0)}
            </button>
          ))}
          {node.children.length === 0 && (
            <span className="tv-leaf">
              {node.lines.map((l) => (
                <button key={l.id} className="tv-name" onClick={() => onPick(l)}>
                  {l.trap ? '⚠ ' : l.sideline ? '↪ ' : ''}
                  {tr(l.name)} {status(l)}
                </button>
              ))}
            </span>
          )}
        </div>
        {node.children.length > 1 && <div className="tv-children">{node.children.map((c, i) => branch(c, `${key}-${i}`))}</div>}
      </div>
    );
  };
  return (
    <div className="tree-view">
      <p className="fine-print">{t('Todas las variantes del curso en forma de árbol. Pulsa una jugada para practicar esa rama.')}</p>
      {tree.children.length === 1 ? branch(tree.children[0], 'r') : tree.children.map((c, i) => branch(c, `r${i}`))}
    </div>
  );
}

// ------------------------------------------------------------------ «why?» questions

export function QuizPanel({
  questions,
  onBoard,
  onDone,
  onClose,
}: {
  questions: Question[];
  onBoard: (ply: number | null) => void; // which move of the line to show
  onDone: (allRight: boolean) => void;
  onClose: () => void;
}) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [right, setRight] = useState(0);
  const finished = idx >= questions.length;
  const q = questions[idx];
  useEffect(() => {
    onBoard(finished ? null : q.ply);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, finished]);
  const reported = useRef(false);
  useEffect(() => {
    if (finished && !reported.current) {
      reported.current = true;
      onDone(right === questions.length);
    }
  }, [finished, right, questions.length, onDone]);

  if (finished) {
    const all = right === questions.length;
    return (
      <div className="quiz">
        <h4>{all ? t('¡Lo has entendido! 💡') : t('{n} de {total} correctas', { n: right, total: questions.length })}</h4>
        <p className="muted">
          {all ? t('Sabes no solo las jugadas, sino también por qué se juegan.') : t('Vuelve a leer las explicaciones de la variante y repite las preguntas.')}
        </p>
        <button className="btn primary" onClick={onClose}>
          {t('Volver a la variante')}
        </button>
      </div>
    );
  }
  return (
    <div className="quiz">
      <div className="quiz-head">
        <b>{t('¿Por qué {san}?', { san: localSan(q.san) })}</b>
        <span className="muted mono">
          {idx + 1}/{questions.length}
        </span>
      </div>
      <p className="muted fine-print">{t('La flecha azul marca la jugada. Elige la explicación correcta.')}</p>
      <div className="quiz-opts">
        {q.options.map((o, i) => (
          <button
            key={i}
            className={`quiz-opt ${picked === null ? '' : i === q.answer ? 'right' : i === picked ? 'wrong' : 'dim'}`}
            disabled={picked !== null}
            onClick={() => {
              setPicked(i);
              if (i === q.answer) setRight((r) => r + 1);
            }}
          >
            {picked !== null && i === q.answer && <Check size={15} />}
            {picked === i && i !== q.answer && <X size={15} />}
            <span>{tr(o)}</span>
          </button>
        ))}
      </div>
      <div className="puzzle-actions">
        <button className="btn ghost" onClick={onClose}>
          {t('Salir')}
        </button>
        {picked !== null && (
          <button
            className="btn primary"
            onClick={() => {
              setPicked(null);
              setIdx(idx + 1);
            }}
          >
            {t('Siguiente')} <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ play on against Stockfish

export function PlayFromHere({ fen: start, side, title, onBack }: { fen: string; side: 'white' | 'black'; title: string; onBack: () => void }) {
  const [game, setGame] = useState(() => new Chess(start));
  const [fen, setFen] = useState(start);
  const [last, setLast] = useState<{ from: string; to: string }>();
  const [thinking, setThinking] = useState(false);
  const mobile = useIsMobile();
  const me = side[0];
  const over = game.isGameOver();

  // Stockfish answers with one of its best moves (a little variety, still strong).
  useEffect(() => {
    if (over || game.turn() === me) return;
    const ac = new AbortController();
    setThinking(true);
    const at = Date.now();
    liveEngine()
      .analyze(fen, { depth: 12, multipv: 3, signal: ac.signal })
      .then((res) => {
        if (ac.signal.aborted || !res) return;
        const best = res.lines[0];
        const ok = res.lines.filter((l) => l.score.type === best.score.type && Math.abs(l.score.value - best.score.value) <= 40 && l.pv[0]);
        const uci = (ok[Math.floor(Math.random() * ok.length)] ?? best)?.pv[0] ?? res.bestMove;
        if (!uci) return;
        window.setTimeout(() => {
          if (ac.signal.aborted) return;
          const g = new Chess(fen);
          const m = g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
          setGame(g);
          setFen(g.fen());
          setLast({ from: m.from, to: m.to });
          setThinking(false);
        }, Math.max(0, 350 - (Date.now() - at)));
      })
      .catch(() => setThinking(false));
    return () => ac.abort();
  }, [fen, me, over, game]);

  const onMove = (from: string, to: string, promotion?: string) => {
    if (game.turn() !== me || over) return false;
    const g = new Chess(fen);
    try {
      g.move({ from, to, promotion: promotion ?? 'q' });
    } catch {
      return false;
    }
    setGame(g);
    setFen(g.fen());
    setLast({ from, to });
    return true;
  };
  const restart = () => {
    const g = new Chess(start);
    setGame(g);
    setFen(start);
    setLast(undefined);
  };
  const result = over
    ? game.isCheckmate()
      ? game.turn() === me
        ? t('Stockfish te ha dado mate.')
        : t('¡Has dado mate a Stockfish!')
      : t('Tablas.')
    : thinking
      ? t('Stockfish está pensando…')
      : t('Te toca. Sigue el plan de la apertura.');

  const board = <Board id="play-board" fen={fen} orientation={side} lastMove={last} onMove={!over && game.turn() === me ? onMove : undefined} premove />;
  const panel = (
    <div className="card ctc">
      <div className="ct-head">
        <span className="ct-avatar">
          <Bot size={18} />
        </span>
        <div className="ct-who">
          <b>{t('Juega desde aquí')}</b>
          <span className="muted">{title}</span>
        </div>
      </div>
      <p className="play-status">{result}</p>
      <p className="fine-print">{t('Stockfish juega con el otro bando a un nivel fuerte. Es la mejor forma de practicar los planes del medio juego de esta apertura.')}</p>
      <div className="puzzle-actions">
        <button className="btn" onClick={onBack}>
          <ArrowLeft size={16} /> {t('Volver a la variante')}
        </button>
        <button className="btn ghost" onClick={restart}>
          <RotateCcw size={16} /> {t('Reiniciar')}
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

// ------------------------------------------------------------------ puzzles of an opening

type PuzzleRow = [string, string, string, number, string];
let puzzleCache: Promise<Record<string, PuzzleRow[]>> | null = null;
export function loadOpeningPuzzles() {
  puzzleCache ??= import('../../data/openingPuzzles.json').then((m) => m.default as unknown as Record<string, PuzzleRow[]>);
  return puzzleCache;
}
const toPuzzle = ([id, fen, moves, rating, themes]: PuzzleRow): Puzzle => ({ id, fen, moves: moves.split(' '), rating, themes: themes ? themes.split(' ') : [] });

export function OpeningPuzzles({ course, onBack }: { course: Course; onBack: () => void }) {
  const [rows, setRows] = useState<PuzzleRow[] | null>(null);
  const [i, setI] = useState(0);
  const [score, setScore] = useState({ ok: 0, done: 0 });
  const look = useLook();
  const mobile = useIsMobile();
  useEffect(() => {
    loadOpeningPuzzles().then((all) => setRows(all[course.id] ?? []));
  }, [course.id]);
  const puzzle = useMemo(() => (rows && rows[i] ? toPuzzle(rows[i]) : null), [rows, i]);
  const game = usePuzzleGame(puzzle, { onResult: (ok) => setScore((s) => ({ ok: s.ok + (ok ? 1 : 0), done: s.done + 1 })) });

  if (!rows) return <div className="empty-hint"><Loader2 size={18} className="spin" /></div>;
  const done = game.status === 'solved' || game.status === 'shown';
  const status =
    game.status === 'intro'
      ? t('Mira la jugada del rival…')
      : game.status === 'solved'
        ? game.failed
          ? t('Resuelto, pero con ayuda')
          : t('¡Correcto! 🎉')
        : game.status === 'shown'
          ? t('Esta era la solución')
          : game.status === 'wrong'
            ? t('No es esa ✗')
            : t('Te toca con {side}', { side: game.solverColor === 'white' ? t('BLANCAS') : t('NEGRAS') });
  const board = (
    <Board
      id="opening-puzzle-board"
      fen={game.fen}
      orientation={game.solverColor}
      lastMove={game.lastMove}
      badge={game.badge}
      arrows={game.hintMove ? [{ ...game.hintMove, color: hexA(look.bestArrow, 0.9) }] : []}
      highlights={game.hintSquare ? { [game.hintSquare]: hexA(look.highlight, 0.75) } : undefined}
      onMove={game.status === 'play' ? game.onMove : undefined}
      premove
    />
  );
  const panel = (
    <div className="card ctc">
      <div className="ct-head">
        <span className="ct-avatar">
          <Target size={18} />
        </span>
        <div className="ct-who">
          <b>{`${t('Problemas')}: ${tr(course.name)}`}</b>
          <span className="muted">
            {t('Problema {n} de {total}', { n: i + 1, total: rows.length })} · {puzzle?.rating}
          </span>
        </div>
        <span className="chip mono">
          {score.ok}/{score.done}
        </span>
      </div>
      <p className="play-status">{status}</p>
      <p className="fine-print">{t('Posiciones reales de partidas de Lichess que empezaron con esta apertura: así se ve la táctica típica que aparece después.')}</p>
      <div className="puzzle-actions">
        <button className="btn ghost" onClick={onBack}>
          <ArrowLeft size={16} /> {t('Volver')}
        </button>
        {!done ? (
          <>
            <button className="btn" onClick={game.hint} disabled={game.status !== 'play' || !!game.hintMove}>
              <Lightbulb size={16} /> {t('Pista')}
            </button>
            <button className="btn" onClick={game.showSolution}>
              <Eye size={16} /> {t('Solución')}
            </button>
          </>
        ) : (
          <button className="btn primary" onClick={() => setI((i + 1) % rows.length)}>
            {t('Siguiente')} <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
  if (!rows.length) return <div className="empty-hint">{t('Todavía no hay problemas de esta apertura.')}</div>;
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

// ------------------------------------------------------------------ the player's own games

const MKEY = 'dc:my-games';
interface Stored {
  at: number;
  user: string;
  games: MyGame[];
}
function loadStored(): Stored | null {
  try {
    return JSON.parse(localStorage.getItem(MKEY) ?? 'null');
  } catch {
    return null;
  }
}

async function fetchMyGames(): Promise<Stored | null> {
  const acc = loadAccounts()[0];
  if (!acc) return null;
  const user = acc.username.toLowerCase();
  let list: GameSummary[] = [];
  if (acc.platform === 'chesscom') {
    const arch = await chesscomArchives(acc.username, true);
    for (let i = 0; i < arch.length && list.length < 150 && i < 4; i++) list.push(...(await chesscomArchiveGames(arch[i], i === 0)));
  } else list = await lichessGames(acc.username, undefined, 150, true);
  const games: MyGame[] = list.slice(0, 200).map((g) => ({
    id: g.id,
    color: g.white.name.toLowerCase() === user ? 'white' : 'black',
    sans: pgnMoves(g.pgn, 24),
    url: g.url,
    end: g.endTime,
  }));
  const st: Stored = { at: Date.now(), user: `${acc.platform}/${user}`, games };
  try {
    localStorage.setItem(MKEY, JSON.stringify(st));
  } catch {
    /* ignore */
  }
  return st;
}

export function MyOpenings({ courses, onOpen }: { courses: Course[]; onOpen: (course: Course, line: CourseLine) => void }) {
  const acc = loadAccounts()[0];
  const [data, setData] = useState<Stored | null>(() => {
    const s = loadStored();
    return s && acc && s.user === `${acc.platform}/${acc.username.toLowerCase()}` ? s : null;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const refresh = async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await fetchMyGames());
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (acc && !data) void refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const stats: CourseStats[] = useMemo(() => (data ? matchGames(courses, data.games) : []), [courses, data]);

  if (!acc)
    return (
      <div className="card drill-end">
        <h3>{t('Vincula tu cuenta')}</h3>
        <p className="muted">{t('Vincula tu cuenta de Chess.com o Lichess en Inicio y aquí verás qué aperturas juegas y dónde te sales de la teoría.')}</p>
      </div>
    );
  const total = data?.games.length ?? 0;
  const matched = stats.reduce((a, s) => a + s.games, 0);
  const openLine = (course: Course, sans: string[], san: string) => {
    const l = course.lines.find((x) => [...sans, san].every((s, i) => x.moves[i]?.san === s)) ?? course.lines[0];
    onOpen(course, l);
  };
  const games = (n: number) => (n === 1 ? t('1 partida') : t('{n} partidas', { n }));
  /** The last moves before a position, numbered ("4.Cc3 dxe4"). */
  const tail = (sans: string[]) => {
    const from = Math.max(0, sans.length - 6);
    return (from ? '… ' : '') + sans
      .slice(from)
      .map((s, k) => {
        const ply = from + k;
        return ply % 2 === 0 ? `${ply / 2 + 1}.${localSan(s)}` : k === 0 ? `${Math.floor(ply / 2) + 1}…${localSan(s)}` : localSan(s);
      })
      .join(' ');
  };
  const numbered = (sans: string[], san: string) => {
    const ply = sans.length;
    return `${Math.floor(ply / 2) + 1}${ply % 2 === 0 ? '.' : '…'}${localSan(san)}`;
  };
  return (
    <div className="my-openings">
      <div className="mo-head">
        <div>
          <h3>{t('Tus aperturas')}</h3>
          <p className="muted">
            {loading
              ? t('Leyendo tus partidas…')
              : t('{n} de tus últimas {total} partidas siguen una apertura del catálogo.', { n: matched, total })}
          </p>
        </div>
        <button className="btn ghost small" onClick={refresh} disabled={loading}>
          <RefreshCw size={15} className={loading ? 'spin' : undefined} /> {t('Actualizar')}
        </button>
      </div>
      {error && <div className="card error-card">{error}</div>}
      {stats.map((st) => {
        const pct = Math.round((st.inBook / st.games) * 100);
        return (
          <div key={st.course.id} className="card mo-card">
            <div className="mo-top">
              <span className={`piece-dot ${st.course.side}`} />
              <b>{tr(st.course.name)}</b>
              <span className="muted">{games(st.games)}</span>
              <span className={`mo-pct ${pct >= 70 ? 'good' : pct >= 40 ? 'mid' : 'bad'}`} title={t('Partidas en las que seguiste la teoría hasta que se acabó o el rival se salió')}>
                {t('{n}% en teoría', { n: pct })}
              </span>
              <button className="btn small" onClick={() => onOpen(st.course, st.course.lines[0])}>
                {t('Abrir curso')}
              </button>
            </div>
            {st.deviations.slice(0, 4).map((d, k) => (
              <div key={k} className="mo-dev">
                <span>
                  {t('Tras {moves}, jugaste {played} en lugar de {book}', {
                    moves: tail(d.sans),
                    played: numbered(d.sans, d.played),
                    book: d.book.map((b) => numbered(d.sans, b)).join(' / '),
                  })}{' '}
                  <span className="muted">({games(d.count)})</span>
                </span>
                <button className="btn ghost small" onClick={() => openLine(st.course, d.sans, d.book[0])}>
                  {t('Practicar esa rama')} <ArrowRight size={14} />
                </button>
              </div>
            ))}
            {!st.deviations.length && <div className="mo-dev muted">{t('Nunca te has salido de la teoría del curso. ¡Muy bien!')}</div>}
          </div>
        );
      })}
      {!loading && data && !stats.length && <div className="empty-hint">{t('Ninguna de tus últimas partidas coincide con las aperturas del catálogo.')}</div>}
    </div>
  );
}
