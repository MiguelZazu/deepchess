// Opening courses: hand-written guided courses (src/data/courses.ts) plus one automatic course for
// every opening family of the opening database, with per-move comments and learning progress.
import { Chess, type Move, type Square } from 'chess.js';
import { COURSES, type CourseData, type Text, type Theory } from '../data/courses';
import { MORE_COURSES } from '../data/coursesMore';
import { THEORY, THEORY_NOTES } from '../data/theory';
import { getLang, t } from '../i18n';
import { loadOpenings } from './openings';
import { epd } from './chess';
import { familyName } from './repertoire';

export type Side = 'white' | 'black';

export interface CourseStep {
  san: string;
  text?: Text;
  draw?: string; // explicit arrows / squares for the explanation ("c4f7 f7")
  lead?: Text; // said before the explanation (the generated deviation lines)
}
export interface CourseLine {
  id: string;
  courseId: string;
  name: Text;
  side: Side;
  trap?: boolean;
  extra?: boolean; // taken from the opening database
  /** The opponent leaves the course's theory: popular move at ply `at` instead of `book`. */
  sideline?: { at: number; share: number; book: string[]; link: string | null };
  intro?: Text;
  outro?: Text;
  moves: CourseStep[];
}
export interface Course {
  id: string;
  side: Side;
  name: Text;
  eco: string;
  level: 0 | 1 | 2 | 3; // 0 = automatic course
  guided: boolean;
  intro: Text;
  ideas: Text[];
  theory?: Theory;
  lines: CourseLine[];
  first: string; // first moves, for the card
}

/** Every hand-written course: the original ones plus the newer catalogue. */
export const ALL_COURSES: CourseData[] = [...COURSES, ...MORE_COURSES];

const same = (s: string): Text => ({ es: s, en: s });
const MAX_LINES = 12;
const MAX_PLIES = 24;

/** Groups "King's Gambit Accepted: X" and "London System, with Be2" into one family. */
export function familyOf(name: string) {
  let f = name.split(':')[0].split(',')[0].trim();
  if (!f.startsWith("Queen's Gambit")) f = f.replace(/ (Accepted|Declined)$/, '');
  return f;
}
const variationOf = (name: string) => name.split(':').slice(1).join(':').trim();
const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// Why each move is played, keyed by the moves from the start ("e4 c6 d4"). Shared by every course,
// so a position explained once is explained in every line that goes through it.
let NOTES: Map<string, { text: Text; draw?: string }> | null = null;
function note(sans: string[], i: number) {
  if (!NOTES) {
    NOTES = new Map();
    const add = (k: string, [es, en, draw]: readonly string[]) => NOTES!.set(k.trim().replace(/\s+/g, ' '), { text: { es, en }, draw });
    for (const [k, v] of Object.entries(THEORY_NOTES)) add(k, v);
    for (const c of ALL_COURSES) for (const [k, v] of Object.entries(c.notes ?? {})) add(k, v);
  }
  return NOTES.get(sans.slice(0, i + 1).join(' '));
}
// The same notes, but only those written for one side (a note in a course for the other side would
// speak with the wrong voice), for the generated lines of the opponent's deviations.
let SIDE_NOTES: Record<Side, Map<string, { text: Text; draw?: string }>> | null = null;
function sideNote(sans: string[], i: number, side: Side) {
  if (!SIDE_NOTES) {
    SIDE_NOTES = { white: new Map(), black: new Map() };
    for (const s of ['white', 'black'] as const) {
      const m = SIDE_NOTES[s];
      const add = (k: string, [es, en, draw]: readonly string[]) => m.set(k.trim().replace(/\s+/g, ' '), { text: { es, en }, draw });
      for (const [k, v] of Object.entries(THEORY_NOTES)) add(k, v);
      for (const c of ALL_COURSES) if (c.side === s) for (const [k, v] of Object.entries(c.notes ?? {})) add(k, v);
    }
  }
  return SIDE_NOTES[side].get(sans.slice(0, i + 1).join(' '));
}
/** A move with its note: the one written for `side` if there is one, otherwise any. */
const step = (sans: string[], i: number, side?: Side): CourseStep => {
  const n = (side && sideNote(sans, i, side)) || note(sans, i);
  return { san: sans[i], text: n?.text, draw: n?.draw };
};

let cache: Promise<Course[]> | null = null;

export interface SidelineData {
  id: string;
  moves: string;
  at: number;
  book: string[];
  share: number;
  eco: string | null;
  name: string | null;
  link: string | null;
  into?: string | null; // id of the course line it transposes into
}

export function loadCourses(): Promise<Course[]> {
  cache ??= Promise.all([import('../data/openingLines.json'), import('../data/sidelines.json')]).then(([m, s]) =>
    build(m.default as unknown as [string, string, string][], s.default as unknown as Record<string, SidelineData[]>),
  );
  return cache;
}

const SAN_ES: Record<string, string> = { K: 'R', Q: 'D', R: 'T', B: 'A', N: 'C' };
const sanEs = (s: string) => s.replace(/^[KQRBN]/, (c) => SAN_ES[c]).replace(/=([QRBN])/, (_, c) => `=${SAN_ES[c]}`);
/** "3…Bc5" / "4.d4": a move with its number, ply counted from 0. */
const moveLabel = (san: string, ply: number, es: boolean) => `${Math.floor(ply / 2) + 1}${ply % 2 ? '…' : '.'}${es ? sanEs(san) : san}`;

/** The opponent's popular deviations from a course, as lines of the course (scripts/build-sidelines.mjs). */
function sidelineLines(c: CourseData, data: SidelineData[], all: CourseData[]): CourseLine[] {
  return data.map((d) => {
    const sans = d.moves.split(' ');
    const dev = sans[d.at];
    const reply = sans[d.at + 1];
    const label = (es: boolean) => moveLabel(dev, d.at, es);
    const books = (es: boolean) => d.book.map((b) => moveLabel(b, d.at, es)).join(es ? ' o ' : ' or ');
    // Another opening is named by its family ("Defensa Philidor"); one of this course, by its variation.
    const fam = d.name ? familyOf(d.name) : '';
    const opening = !d.name ? '' : c.families.includes(fam) ? variationOf(d.name).split(',')[0].trim() || familyName(fam) : familyName(fam);
    const link = d.link ? all.find((x) => x.id === d.link) : undefined;
    const before = (es: boolean) => numbered(sans.slice(0, d.at).map((x) => (es ? sanEs(x) : x)));
    const name: Text = {
      es: `${label(true)}${opening ? ` · ${opening}` : ''}`,
      en: `${label(false)}${opening ? ` · ${opening}` : ''}`,
    };
    const fullName = d.name ? ` (${d.name})` : '';
    const into = d.into ? c.lines.find((l) => l.id === d.into)?.name : undefined;
    // A move order that comes back to a position of the course: the line says which one.
    const outro: Text | undefined = into && {
      es: `¡Transposición! Por otro orden de jugadas hemos llegado a la misma posición que en «${into.es}». A partir de aquí ya conoces el plan.`,
      en: `A transposition! By another move order we have reached the same position as in «${into.en}». From here on you already know the plan.`,
    };
    const intro: Text = {
      es: `Desvío del rival. Después de ${before(true)}, lo que estudias en este curso es ${books(true)}, pero en el ${d.share}% de las partidas el rival juega ${label(true)}${fullName}.\n\nAquí aprendes la respuesta recomendada (la más jugada entre las que Stockfish considera buenas) y los planes de las jugadas siguientes.${link ? `\n\nSi quieres conocer esta apertura desde el otro lado, tienes el curso «${link.name.es}».` : ''}`,
      en: `Opponent's deviation. After ${before(false)}, what this course studies is ${books(false)}, but in ${d.share}% of the games the opponent plays ${label(false)}${fullName}.\n\nHere you learn the recommended answer (the most played among those Stockfish considers good) and the plans of the next moves.${link ? `\n\nTo see this opening from the other side, there is the «${link.name.en}» course.` : ''}`,
    };
    const moves = sans.map((san, i): CourseStep => {
      const n = sideNote(sans, i, c.side);
      // The deviation and the answer are announced; the explanation is the note, or the automatic one.
      if (i === d.at)
        return {
          san,
          text: n?.text,
          draw: n?.draw,
          lead: {
            es: `¡Desvío! El rival juega ${label(true)} en lugar de ${books(true)} (${d.share}% de las partidas).`,
            en: `A deviation! The opponent plays ${label(false)} instead of ${books(false)} (${d.share}% of the games).`,
          },
        };
      if (i === d.at + 1 && reply)
        return {
          san,
          text: n?.text,
          draw: n?.draw,
          lead: { es: `Respuesta recomendada: ${moveLabel(reply, i, true)}.`, en: `Recommended answer: ${moveLabel(reply, i, false)}.` },
        };
      return { san, text: n?.text, draw: n?.draw };
    });
    return {
      id: d.id,
      courseId: c.id,
      name,
      side: c.side,
      intro,
      sideline: { at: d.at, share: d.share, book: d.book, link: d.link },
      outro,
      moves,
    };
  });
}

function build(rows: [string, string, string][], sidelines: Record<string, SidelineData[]>): Course[] {
  type Row = { eco: string; name: string; moves: string[] };
  const fams = new Map<string, Row[]>();
  for (const [eco, name, moves] of rows) {
    const f = familyOf(name);
    if (!fams.has(f)) fams.set(f, []);
    fams.get(f)!.push({ eco, name, moves: moves.split(' ').slice(0, MAX_PLIES) });
  }

  const sideOf = (rs: Row[]): Side => {
    const shortest = rs.reduce((a, b) => (b.moves.length < a.moves.length ? b : a));
    return shortest.moves.length % 2 === 1 ? 'white' : 'black';
  };

  /**
   * Database variations of an opening without a hand-written course. Only distinct lines are kept:
   * one per named variation, and none that just repeats another one with a move or two more or
   * less, or that reaches the same position.
   */
  const pickLines = (rs: Row[], side: Side, courseId: string): CourseLine[] => {
    const keys = rs.map((r) => r.moves.join(' '));
    const leaves = rs.filter((_, i) => !keys.some((k, j) => (j !== i && k.startsWith(keys[i] + ' ')) || (j < i && k === keys[i])));
    const byVar = new Map<string, Row>();
    for (const r of leaves) {
      const v = variationOf(r.name).split(',')[0].trim() || '—';
      const cur = byVar.get(v);
      if (!cur || r.moves.length > cur.moves.length) byVar.set(v, r);
    }
    const mineOf = (r: Row) => r.moves.filter((_, i) => (i % 2 === 0) === (side === 'white')).length;
    const cands = [...byVar.values()].filter((r) => mineOf(r) > 0).sort((a, b) => b.moves.length - a.moves.length);
    const kept: Row[] = [];
    const ends = new Set<string>();
    const common = (a: string[], b: string[]) => {
      let i = 0;
      while (i < a.length && i < b.length && a[i] === b[i]) i++;
      return i;
    };
    for (const r of cands) {
      if (kept.some((k) => common(k.moves, r.moves) >= r.moves.length - 2)) continue; // nearly a repeat
      let end = '';
      try {
        const c = new Chess();
        for (const m of r.moves) c.move(m);
        end = epd(c.fen());
      } catch {
        continue;
      }
      if (ends.has(end)) continue; // transposes into a line we already have
      ends.add(end);
      kept.push(r);
    }
    // Prefer real variations (several moves deep) over one-move sidelines when there are many.
    const deep = kept.filter((r) => r.moves.length >= 6);
    const chosen = (deep.length >= 4 ? deep : kept).sort((a, b) => a.moves.length - b.moves.length).slice(0, MAX_LINES);
    return chosen
      .map((r) => {
        const v = variationOf(r.name);
        return {
          id: slug(r.moves.join(' ')) || 'line',
          courseId,
          name: v ? same(v) : { es: 'Línea principal', en: 'Main line' },
          side,
          extra: true,
          moves: r.moves.map((_, i) => step(r.moves, i)),
        };
      })
      .sort((a, b) => a.name.en.localeCompare(b.name.en));
  };

  const covered = new Set(ALL_COURSES.flatMap((c) => c.families));
  const guided: Course[] = ALL_COURSES.map((c) => {
    const lines: CourseLine[] = c.lines.map((l) => {
      const moves = typeof l.moves === 'string' ? l.moves.split(' ').map((san) => [san] as [string, string?, string?, string?]) : l.moves;
      const sans = moves.map((m) => m[0]);
      return {
        id: l.id,
        courseId: c.id,
        name: l.name,
        side: l.side ?? c.side,
        trap: l.trap,
        intro: l.intro,
        outro: l.outro,
        moves: moves.map(([san, es, en, draw], i) => (es ? { san, text: { es, en: en ?? es }, draw } : step(sans, i, c.side))),
      };
    });
    return {
      id: c.id,
      side: c.side,
      name: c.name,
      eco: c.eco,
      level: c.level,
      guided: true,
      intro: c.intro ?? guidedIntro(c),
      ideas: c.ideas,
      theory: c.theory ?? THEORY[c.id],
      lines: [...lines, ...sidelineLines(c, sidelines[c.id] ?? [], ALL_COURSES)],
      first: defining(lines, c.side),
    };
  });

  const auto: Course[] = [];
  for (const [fam, rs] of fams) {
    if (covered.has(fam)) continue;
    const side = sideOf(rs);
    const id = 'db-' + slug(fam);
    const lines = pickLines(rs, side, id);
    if (!lines.length) continue;
    const shortest = rs.reduce((a, b) => (b.moves.length < a.moves.length ? b : a));
    const ecos = [...new Set(rs.map((r) => r.eco))].sort();
    const name = { es: familyName(fam), en: fam };
    auto.push({
      id,
      side,
      name,
      eco: ecos.length > 1 ? `${ecos[0]}–${ecos[ecos.length - 1]}` : ecos[0],
      level: 0,
      guided: false,
      intro: autoIntro(name, side, shortest.moves, lines.length),
      ideas: [],
      lines,
      first: shortest.moves.join(' '),
    });
  }
  auto.sort((a, b) => (fams.get(b.name.en)?.length ?? 0) - (fams.get(a.name.en)?.length ?? 0));
  return [...guided, ...auto];
}

/** The moves every variation of the course shares (what defines the opening), for its card. */
function defining(lines: CourseLine[], side: Side) {
  const own = lines.filter((l) => !l.trap).map((l) => l.moves.map((m) => m.san));
  let n = 0;
  while (n < 8 && own.every((m) => m[n] && m[n] === own[0][n])) n++;
  if (n < 2) n = side === 'white' ? 5 : 4;
  return own[0].slice(0, n).join(' ');
}

/** Introduction of a course that only has theory: its summary plus how the course works. */
function guidedIntro(c: CourseData): Text {
  const sum = c.theory?.summary ?? c.name;
  return {
    es: `${sum.es}

Juegas con ${c.side === 'white' ? 'BLANCAS' : 'NEGRAS'}. Elige una variante arriba; en la pestaña «Teoría» tienes los planes, puntos fuertes y débiles de la apertura. Yo te explicaré el porqué de cada jugada.`,
    en: `${sum.en}

You play ${c.side === 'white' ? 'WHITE' : 'BLACK'}. Pick a variation above; the «Theory» tab has the plans, strengths and weaknesses of the opening. I will explain the reason behind every move.`,
  };
}

function autoIntro(name: Text, side: Side, moves: string[], n: number): Text {
  const num = numbered(moves);
  return {
    es: `¡Hola! En este curso vamos a aprender la ${name.es}${name.es !== name.en ? ` (${name.en})` : ''}. Juegas con ${side === 'white' ? 'BLANCAS' : 'NEGRAS'}.\n\nLa apertura empieza con ${num}. He reunido ${n} variantes de la base de datos de aperturas: elige una arriba a la derecha.\n\nTú haces las jugadas de tu bando y yo respondo con las del rival. Si aciertas verás un ✓ y te explicaré la idea; si no, te avisaré para que lo intentes otra vez. Cuando completes una variante sin errores quedará como aprendida.\n\n¡Empecemos!`,
    en: `Hi! In this course we will learn the ${name.en}. You play ${side === 'white' ? 'WHITE' : 'BLACK'}.\n\nThe opening starts with ${num}. I have collected ${n} variations from the opening database: pick one at the top right.\n\nYou make the moves for your side and I answer with the opponent's. If you are right you will see a ✓ and I will explain the idea; if not, I will tell you so you can try again. Once you complete a variation without mistakes it is marked as learned.\n\nLet's start!`,
  };
}

export const lineKey = (l: CourseLine) => `${l.courseId}/${l.id}`;
export const userMoves = (l: CourseLine) => l.moves.filter((_, i) => (i % 2 === 0) === (l.side === 'white')).length;

/** "1. e4 c5 2. Nf3" */
export function numbered(moves: string[]) {
  return moves.map((m, i) => (i % 2 === 0 ? `${i / 2 + 1}.${m}` : m)).join(' ');
}

// ------------------------------------------------------------------ progress

export interface LineProgress {
  learned: boolean;
  at: number; // last completion
  perfect: number; // perfect runs
  tries: number;
  // Spaced repetition: the line comes back for review after `interval` days (1, 3, 7, 18, 45…).
  interval?: number;
  due?: number;
  understood?: boolean; // passed the «¿por qué?» questions
}
export type Progress = Record<string, LineProgress>;
const PKEY = 'dc:courses';

export function loadProgress(): Progress {
  try {
    return JSON.parse(localStorage.getItem(PKEY) ?? '{}');
  } catch {
    return {};
  }
}
export function saveProgress(p: Progress) {
  try {
    localStorage.setItem(PKEY, JSON.stringify(p));
  } catch {
    /* ignore */
  }
}
const DAY = 86_400_000;
/** When a learned line is due for review (older saves have no date: one day after the last run). */
export const dueAt = (lp: LineProgress) => lp.due ?? lp.at + DAY;
export const isDue = (lp: LineProgress | undefined, now = Date.now()) => !!lp?.learned && dueAt(lp) <= now;

export function recordRun(p: Progress, key: string, perfect: boolean): Progress {
  const cur = p[key] ?? { learned: false, at: 0, perfect: 0, tries: 0 };
  const now = Date.now();
  let interval = cur.interval ?? 0;
  let due = cur.due;
  if (perfect) {
    // A review done on time grows the interval; repeating a line early keeps it.
    if (!cur.learned || !interval) interval = 1;
    else if (dueAt(cur) <= now) interval = Math.min(180, Math.round(interval * 2.5));
    due = now + interval * DAY;
  } else if (cur.learned) {
    interval = 0; // failed: it stays due until it is played without mistakes
    due = now;
  }
  return {
    ...p,
    [key]: { ...cur, learned: cur.learned || perfect, at: now, perfect: cur.perfect + (perfect ? 1 : 0), tries: cur.tries + 1, interval, due },
  };
}
export function markUnderstood(p: Progress, key: string): Progress {
  const cur = p[key] ?? { learned: false, at: 0, perfect: 0, tries: 0 };
  return { ...p, [key]: { ...cur, understood: true } };
}

export function bestStreak() {
  return Number(localStorage.getItem('dc:course-streak') ?? 0) || 0;
}
export function saveBestStreak(n: number) {
  try {
    if (n > bestStreak()) localStorage.setItem('dc:course-streak', String(n));
  } catch {
    /* ignore */
  }
}

// ------------------------------------------------------------------ automatic comments

const PIECE_ES: Record<string, string> = { p: 'peón', n: 'caballo', b: 'alfil', r: 'torre', q: 'dama', k: 'rey' };
const PIECE_THE: Record<string, string> = { p: 'el peón', n: 'el caballo', b: 'el alfil', r: 'la torre', q: 'la dama', k: 'el rey' };

/** "Juega caballo a f3" / "Play knight to f3" style instruction. */
export function moveInstruction(m: Move) {
  if (m.san.startsWith('O-O-O')) return t('Enroca largo');
  if (m.san.startsWith('O-O')) return t('Enroca corto');
  const piece = t(PIECE_ES[m.piece]);
  if (m.captured) return t('Captura con {piece} en {sq}', { piece, sq: m.to });
  return t('Juega {piece} a {sq}', { piece, sq: m.to });
}

let names: Record<string, [string, string]> | null = null;
loadOpenings().then((m) => (names = m));

/** A short automatic explanation for a move without hand-written text. */
export function autoComment(m: Move, prev: Move | undefined, after: Chess, prevName?: string): { text: string; name?: string } {
  const parts: string[] = [];
  const piece = t(PIECE_ES[m.piece]);
  const back = m.color === 'w' ? '1' : '8';
  if (m.san.startsWith('O-O-O')) parts.push(t('Enroque largo: el rey se esconde en el flanco de dama y la torre llega a la columna d.'));
  else if (m.san.startsWith('O-O')) parts.push(t('Enroque corto: el rey queda a salvo y la torre entra en juego.'));
  else if (m.captured && prev?.captured && prev.to === m.to) parts.push(t('Recaptura en {sq} y recupera el material.', { sq: m.to }));
  else if (m.captured && prev && !prev.captured && m.piece === 'p' && ['d', 'e', 'c'].includes(m.to[0]))
    parts.push(t('Cambio de peones en el centro.'));
  else if (m.captured) parts.push(t('Captura en {sq}.', { sq: m.to }));
  else if (m.piece === 'p' && ['d4', 'e4', 'd5', 'e5'].includes(m.to)) parts.push(t('Peón al centro: lucha por las casillas centrales.'));
  else if (m.piece === 'p' && ['c4', 'c5', 'f4', 'f5'].includes(m.to)) parts.push(t('Peón lateral que presiona el centro.'));
  else if (m.piece === 'p' && ['g3', 'b3', 'g6', 'b6'].includes(m.to)) parts.push(t('Prepara el fianchetto del alfil.'));
  else if (m.piece === 'b' && ['g2', 'b2', 'g7', 'b7'].includes(m.to)) parts.push(t('Fianchetto: el alfil domina la gran diagonal.'));
  else if ((m.piece === 'n' || m.piece === 'b') && m.from[1] === back) parts.push(t('Desarrolla el {piece} a {sq}.', { piece, sq: m.to }));
  else if (m.piece === 'q') parts.push(t('La dama entra en juego en {sq}.', { sq: m.to }));
  else if (m.piece === 'p' && ['a3', 'h3', 'a6', 'h6'].includes(m.to)) parts.push(t('Jugada útil que controla casillas para las piezas rivales.'));
  else if (m.piece === 'p') parts.push(t('Avance de peón a {sq}.', { sq: m.to }));
  else parts.push(t('{piece} se coloca en {sq}.', { piece: cap(t(PIECE_THE[m.piece])), sq: m.to }));
  if (after.isCheckmate()) parts.push(t('¡Jaque mate!'));
  else if (after.inCheck()) parts.push(t('¡Jaque!'));
  else {
    const why = moveReason(m, after);
    if (why) parts.push(why);
  }

  const hit = names?.[epd(after.fen())];
  let name: string | undefined;
  if (hit && hit[1] !== prevName) {
    name = hit[1];
    const [fam, ...rest] = hit[1].split(':');
    const shown = getLang() === 'es' ? [familyName(fam.trim()), ...rest].join(':') : hit[1];
    parts.push(t('Esta posición se llama «{name}».', { name: shown }));
  }
  return { text: parts.join(' '), name: name ?? prevName };
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const VALUE: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
const FILES = 'abcdefgh';
const sqAt = (f: number, r: number) => (f >= 0 && f < 8 && r >= 0 && r < 8 ? ((FILES[f] + (r + 1)) as Square) : null);

/** The reason behind a move, when one is easy to see: a pin, an attack, a central challenge, castling readiness. */
function moveReason(m: Move, after: Chess): string | null {
  const them = m.color === 'w' ? 'b' : 'w';
  const f0 = FILES.indexOf(m.to[0]);
  const r0 = Number(m.to[1]) - 1;
  // Pin: a bishop, rook or queen lines up an enemy piece in front of a more valuable one.
  if ('brq'.includes(m.piece)) {
    const dirs = [
      ...(m.piece !== 'r' ? [[1, 1], [1, -1], [-1, 1], [-1, -1]] : []),
      ...(m.piece !== 'b' ? [[1, 0], [-1, 0], [0, 1], [0, -1]] : []),
    ];
    for (const [df, dr] of dirs) {
      let first: { sq: Square; type: string } | null = null;
      for (let k = 1; k < 8; k++) {
        const sq = sqAt(f0 + df * k, r0 + dr * k);
        if (!sq) break;
        const p = after.get(sq);
        if (!p) continue;
        if (p.color !== them) break;
        if (!first) {
          first = { sq, type: p.type };
          continue;
        }
        if (VALUE[p.type] > VALUE[first.type] && first.type !== 'k')
          return t('Clava el {piece} de {sq} contra {target}.', {
            piece: t(PIECE_ES[first.type]),
            sq: first.sq,
            target: t(PIECE_THE[p.type]),
          });
        break;
      }
    }
  }
  // Attack on a more valuable piece (or an undefended one) gains time.
  const attacked: { sq: Square; type: string }[] = [];
  for (let f = 0; f < 8; f++)
    for (let r = 0; r < 8; r++) {
      const sq = sqAt(f, r)!;
      const p = after.get(sq);
      if (!p || p.color !== them || p.type === 'k') continue;
      if (after.attackers(sq, m.color).includes(m.to as Square)) attacked.push({ sq, type: p.type });
    }
  const target = attacked
    .filter((a) => VALUE[a.type] > VALUE[m.piece] || (a.type !== 'p' && !after.isAttacked(a.sq, them)))
    .sort((a, b) => VALUE[b.type] - VALUE[a.type])[0];
  if (target) return t('Ataca {piece} de {sq} y gana tiempo.', { piece: t(PIECE_THE[target.type]), sq: target.sq });
  // A pawn that hits an enemy central pawn.
  if (m.piece === 'p' && !m.captured) {
    const hit = attacked.find((a) => a.type === 'p' && ['d4', 'e4', 'd5', 'e5', 'c4', 'c5', 'f4', 'f5'].includes(a.sq));
    if (hit) return t('Desafía el peón de {sq}.', { sq: hit.sq });
  }
  // Development that clears the way for castling.
  if ((m.piece === 'n' || m.piece === 'b') && !m.san.startsWith('O-O')) {
    const rank = m.color === 'w' ? '1' : '8';
    const rights = after.getCastlingRights(m.color);
    if (rights.k && !after.get(('f' + rank) as Square) && !after.get(('g' + rank) as Square) && (m.from === 'f' + rank || m.from === 'g' + rank))
      return t('Ahora el rey ya puede enrocar.');
  }
  return null;
}

/** Plays the line and returns the verbose moves (throws if a move is illegal). */
export function lineMoves(l: CourseLine) {
  const c = new Chess();
  return l.moves.map((s) => c.move(s.san));
}
