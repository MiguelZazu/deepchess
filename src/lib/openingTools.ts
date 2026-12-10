// Tools on top of the opening courses: the variation tree, the arrows and squares that illustrate
// each explanation, review scheduling, «why?» questions and matching the player's own games.
import { Chess, type Color, type Square } from 'chess.js';
import type { Text } from '../data/courses';
import { isDue, lineKey, type Course, type CourseLine, type Progress } from './openingCourses';

// ------------------------------------------------------------------ variation tree

export interface TreeNode {
  san: string;
  ply: number; // number of moves played to reach this node (root = 0)
  sans: string[]; // moves from the start
  children: TreeNode[];
  lines: CourseLine[]; // lines that go through this node
}

/** Merges the lines of a course into one tree: the common trunk is shown (and learned) once. */
export function buildTree(course: Course): TreeNode {
  const root: TreeNode = { san: '', ply: 0, sans: [], children: [], lines: [...course.lines] };
  for (const line of course.lines) {
    let node = root;
    line.moves.forEach((m, i) => {
      let next = node.children.find((c) => c.san === m.san);
      if (!next) {
        next = { san: m.san, ply: i + 1, sans: [...node.sans, m.san], children: [], lines: [] };
        node.children.push(next);
      }
      next.lines.push(line);
      node = next;
    });
  }
  return root;
}

/** Lines that start with `sans` and continue with `san` (used to accept another book move). */
export function linesThrough(course: Course, sans: string[]) {
  return course.lines.filter((l) => sans.every((s, i) => l.moves[i]?.san === s) && l.moves.length > sans.length);
}

// ------------------------------------------------------------------ arrows and squares

export interface Drawing {
  arrows: { from: string; to: string }[];
  squares: string[];
}
const EMPTY: Drawing = { arrows: [], squares: [] };
const ES_PIECE: Record<string, string> = { C: 'n', A: 'b', T: 'r', D: 'q', R: 'k' };
const EN_PIECE: Record<string, string> = { N: 'n', B: 'b', R: 'r', Q: 'q', K: 'k' };

/** Pieces of `type` and `color` that can move to `to` in the position (ignoring whose turn it is). */
function originsOf(fen: string, color: Color, type: string, to: string): string[] {
  try {
    const parts = fen.split(' ');
    parts[1] = color;
    parts[3] = '-';
    const c = new Chess(parts.join(' '), { skipValidation: true });
    return c
      .moves({ verbose: true })
      .filter((m) => m.to === to && m.piece === type)
      .map((m) => m.from);
  } catch {
    return [];
  }
}

/**
 * The drawing for an explanation. `explicit` ("c4f7 f7") wins; otherwise squares and moves named in
 * the text are drawn: "...c5" or "Ac4" become arrows from the piece that would make them, "f4-f5" an
 * arrow, and a plain square ("presiona f7") is highlighted.
 */
export function drawingFor(text: string, fenAfter: string, mover: Color, explicit?: string, lang: 'es' | 'en' = 'es'): Drawing {
  if (explicit) {
    const out: Drawing = { arrows: [], squares: [] };
    for (const tok of explicit.split(/[\s,]+/)) {
      if (/^[a-h][1-8][a-h][1-8]$/.test(tok)) out.arrows.push({ from: tok.slice(0, 2), to: tok.slice(2) });
      else if (/^[a-h][1-8]$/.test(tok)) out.squares.push(tok);
    }
    return out;
  }
  if (!text) return EMPTY;
  const letters = lang === 'es' ? ES_PIECE : EN_PIECE;
  const pieceClass = lang === 'es' ? 'CATDR' : 'NBRQK';
  const board = new Chess(fenAfter.split(' ').length === 6 ? fenAfter : new Chess().fen(), { skipValidation: true });
  const out: Drawing = { arrows: [], squares: [] };
  const seen = new Set<string>();
  const addArrow = (from: string, to: string) => {
    const k = from + to;
    if (from === to || seen.has(k) || out.arrows.length >= 3) return;
    seen.add(k);
    out.arrows.push({ from, to });
  };
  const addSquare = (sq: string) => {
    if (seen.has(sq) || out.squares.length >= 3) return;
    seen.add(sq);
    out.squares.push(sq);
  };
  const other: Color = mover === 'w' ? 'b' : 'w';
  // Chains such as "Cb1-d2-f1-g3", "f4-f5" or "b4-b5".
  const chain = new RegExp(`(?:^|[^\\w.])([${pieceClass}])?([a-h][1-8])((?:-[a-h][1-8])+)(?![\\w])`, 'g');
  let mm: RegExpExecArray | null;
  const used: [number, number][] = [];
  while ((mm = chain.exec(text))) {
    const squares = [mm[2], ...mm[3].split('-').filter(Boolean)];
    for (let i = 0; i + 1 < squares.length; i++) addArrow(squares[i], squares[i + 1]);
    used.push([mm.index, mm.index + mm[0].length]);
  }
  const single = new RegExp(`(\\.\\.\\.)?(?:(\\d+)\\.)?([${pieceClass}])?([a-h1-8])?(x)?([a-h][1-8])(?![\\w-])`, 'g');
  while ((mm = single.exec(text))) {
    const at = mm.index;
    if (used.some(([a, b]) => at >= a && at < b)) continue;
    const prev = at > 0 ? text[at - 1] : ' ';
    if (/[\p{L}\d]/u.test(prev) && !mm[1]) continue; // part of a word
    const [, dots, num, letter, , , to] = mm;
    const isMove = !!dots || !!letter || !!num;
    const occupant = board.get(to as Square);
    if (!isMove) {
      // A plain square ("controla d5", "el punto f7") is a square the idea is about: highlight it.
      addSquare(to);
      continue;
    }
    const type = letter ? letters[letter] : 'p';
    const colors: Color[] = dots ? ['b'] : num ? ['w'] : [mover, other];
    let drawn = false;
    for (const col of colors) {
      if (occupant && occupant.color === col && occupant.type === type) break; // already there: just mark it
      const from = originsOf(fenAfter, col, type, to);
      if (from.length) {
        addArrow(from[0], to);
        drawn = true;
        break;
      }
    }
    if (!drawn) addSquare(to);
  }
  return out;
}

// ------------------------------------------------------------------ review and practice

export type Item = { course: Course; line: CourseLine };

export function dueItems(items: Item[], progress: Progress, now = Date.now()) {
  return items
    .filter((x) => isDue(progress[lineKey(x.line)], now))
    .sort((a, b) => (progress[lineKey(a.line)]?.due ?? 0) - (progress[lineKey(b.line)]?.due ?? 0));
}

/** Next line to practise: the most overdue one, otherwise a random learned line. */
export function pickNext(items: Item[], progress: Progress, avoid?: CourseLine): Item | null {
  if (!items.length) return null;
  const due = dueItems(items, progress).filter((x) => x.line !== avoid);
  if (due.length) return due[0];
  const pool = items.length > 1 && avoid ? items.filter((x) => x.line !== avoid) : items;
  return pool[Math.floor(Math.random() * pool.length)];
}

// ------------------------------------------------------------------ «why?» questions

export interface Question {
  ply: number; // the move asked about is line.moves[ply]
  san: string;
  options: Text[];
  answer: number;
}

const shuffle = <T,>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

/**
 * Up to `n` multiple-choice questions about the learner's explained moves in a line: the right
 * explanation against two explanations of other moves of the same opening (or of others).
 */
export function questionsFor(course: Course, line: CourseLine, all: Course[], n = 3): Question[] {
  const mine = (i: number) => (i % 2 === 0) === (line.side === 'white');
  const asked = line.moves.map((m, i) => ({ m, i })).filter(({ m, i }) => mine(i) && m.text && i > 1);
  if (!asked.length) return [];
  // Prefer the deeper moves (the ideas specific to this variation), keep the line order.
  const src = asked.slice(-n * 2);
  const step = src.length / Math.min(n, src.length);
  const chosen = Array.from({ length: Math.min(n, src.length) }, (_, k) => src[Math.floor(k * step)]);
  const pool = (cs: Course[]) => {
    const seen = new Set<string>();
    const out: Text[] = [];
    for (const c of cs)
      for (const l of c.lines)
        l.moves.forEach((m, i) => {
          if (!m.text || (i % 2 === 0) !== (l.side === 'white') || seen.has(m.text.es)) return;
          seen.add(m.text.es);
          out.push(m.text);
        });
    return out;
  };
  const near = pool([course]);
  const far = pool(all.filter((c) => c.guided && c.id !== course.id && c.side === course.side));
  return chosen.map(({ m, i }) => {
    const right = m.text!;
    const lineTexts = new Set(line.moves.map((x) => x.text?.es));
    const pick = (src: Text[]) => shuffle(src.filter((x) => !lineTexts.has(x.es)));
    const wrong = [...pick(near), ...pick(far)].slice(0, 2);
    const options = shuffle([right, ...wrong]);
    return { ply: i, san: m.san, options, answer: options.indexOf(right) };
  });
}

// ------------------------------------------------------------------ the player's own games

export interface MyGame {
  id: string;
  color: 'white' | 'black';
  sans: string[]; // first moves
  url?: string;
  end: number;
}
export interface Deviation {
  sans: string[]; // position before the move
  played: string;
  book: string[];
  count: number;
}
export interface CourseStats {
  course: Course;
  games: number;
  inBook: number; // games where the player never left the course before the opponent did
  deviations: Deviation[];
}

/** Moves that define the opening (the course's characteristic first moves): a game counts only once it got there. */
function definingLength(course: Course) {
  return Math.max(2, Math.min(course.first.split(' ').filter(Boolean).length, 6));
}

/** Which course each game followed, and where the player left the theory. */
export function matchGames(courses: Course[], games: MyGame[]): CourseStats[] {
  const trees = courses.filter((c) => c.guided).map((c) => ({ c, tree: buildTree(c), need: definingLength(c) }));
  const stats = new Map<string, CourseStats>();
  for (const g of games) {
    let best: { c: Course; node: TreeNode; depth: number } | null = null;
    for (const { c, tree, need } of trees) {
      if (c.side !== g.color) continue;
      let node = tree;
      let d = 0;
      while (d < g.sans.length) {
        const next = node.children.find((x) => x.san === g.sans[d]);
        if (!next) break;
        node = next;
        d++;
      }
      if (d >= need && (!best || d > best.depth)) best = { c, node, depth: d };
    }
    if (!best) continue;
    const st = stats.get(best.c.id) ?? { course: best.c, games: 0, inBook: 0, deviations: [] };
    st.games++;
    const myTurn = (best.depth % 2 === 0) === (g.color === 'white');
    if (myTurn && best.node.children.length && best.depth < g.sans.length) {
      const played = g.sans[best.depth];
      const key = best.node.sans.join(' ');
      const dev = st.deviations.find((x) => x.sans.join(' ') === key && x.played === played);
      if (dev) dev.count++;
      else st.deviations.push({ sans: best.node.sans, played, book: best.node.children.map((x) => x.san), count: 1 });
    } else st.inBook++;
    stats.set(best.c.id, st);
  }
  for (const st of stats.values()) st.deviations.sort((a, b) => b.count - a.count);
  return [...stats.values()].sort((a, b) => b.games - a.games);
}

/** First moves of a PGN (SAN), without parsing the whole game. */
export function pgnMoves(pgn: string, max = 24): string[] {
  const body = pgn.replace(/\[[^\]]*\]/g, ' ').replace(/\{[^}]*\}/g, ' ').replace(/\([^)]*\)/g, ' ');
  const out: string[] = [];
  for (const tok of body.split(/\s+/)) {
    if (!tok || /^\d+\.+$/.test(tok) || /^(1-0|0-1|1\/2-1\/2|\*)$/.test(tok) || tok.startsWith('$')) continue;
    const san = tok.replace(/^\d+\.+/, '').replace(/[!?]+$/, '');
    if (!san) continue;
    out.push(san);
    if (out.length >= max) break;
  }
  return out;
}
