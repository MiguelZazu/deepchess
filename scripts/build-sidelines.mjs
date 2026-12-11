// Builds src/data/sidelines.json: for every hand-written course, the opponent's most common moves
// that leave the course (from src/data/openingMap.json), each with the recommended answer and a few
// moves more. The learner's moves are the most popular good move (within 30 cp of Stockfish's best)
// or Stockfish's best; the opponent plays the most popular move.
//
// Output: { courseId: [{ id, moves, at, book, share, eco, name, link }] }
// Run after build-opening-map: node scripts/build-sidelines.mjs   (DEPTH=16 WORKERS=10)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Chess } from 'chess.js';
import { COURSES } from '../src/data/courses.ts';
import { MORE_COURSES } from '../src/data/coursesMore.ts';
import { Engine } from './engine.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const DEPTH = Number(process.env.DEPTH ?? 16);
const WORKERS = Number(process.env.WORKERS ?? 10);
const SHARE = Number(process.env.SHARE ?? 0.05); // share of the games at that position
const MIN_GAMES = Number(process.env.MIN_GAMES ?? 0.0004); // of all games
const PER_COURSE = Number(process.env.PER_COURSE ?? 8);
const AFTER = 8; // plies after the deviation
const MAX_AT = 12; // only deviations in the first moves

const map = JSON.parse(readFileSync(join(root, 'src', 'data', 'openingMap.json'), 'utf8'));
const names = JSON.parse(readFileSync(join(root, 'src', 'data', 'openings.json'), 'utf8'));
const ALL = [...COURSES, ...MORE_COURSES];
const allGames = map[''][0];
const epd = (fen) => fen.split(' ').slice(0, 4).join(' ');
const kids = (path) => {
  const pre = path ? `${path} ` : '';
  const d = path ? path.split(' ').length + 1 : 1;
  return Object.entries(map)
    .filter(([p]) => p && p.startsWith(pre) && p.split(' ').length === d)
    .map(([p, v]) => ({ path: p, san: p.split(' ').pop(), games: v[0] }))
    .sort((a, b) => b.games - a.games);
};
const sansOf = (l) => (typeof l.moves === 'string' ? l.moves.split(' ') : l.moves.map((m) => m[0]));
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ------------------------------------------------------------------ candidate deviations
const tasks = [];
for (const c of ALL) {
  const own = c.lines.filter((l) => !l.trap);
  const tree = new Map(); // path -> set of next moves
  const positions = new Map(); // position -> id of the first line that reaches it
  for (const l of own) {
    const sans = sansOf(l);
    const g = new Chess();
    sans.forEach((san, i) => {
      const p = sans.slice(0, i).join(' ');
      if (!tree.has(p)) tree.set(p, new Set());
      tree.get(p).add(san);
      g.move(san);
      if (!positions.has(epd(g.fen()))) positions.set(epd(g.fen()), l.id);
    });
  }
  const opponentAt = (i) => (i % 2 === 0) !== (c.side === 'white');
  const found = [];
  for (const [path, next] of tree) {
    const i = path ? path.split(' ').length : 0;
    if (!opponentAt(i) || i < 1 || i > MAX_AT) continue;
    if (c.side === 'white' && i < 3) continue; // 1.e4 c5 / 1.e4 e6 is the repertoire's choice, not a deviation
    const options = kids(path);
    const total = options.reduce((s, o) => s + o.games, 0);
    // Without the course's own moves in the data there is nothing to compare the deviation with.
    if (!options.some((o) => next.has(o.san))) continue;
    for (const o of options) {
      if (next.has(o.san) || o.games / total < SHARE || o.games < allGames * MIN_GAMES) continue;
      const g = new Chess();
      for (const s of o.path.split(' ')) g.move(s);
      if (positions.has(epd(g.fen()))) continue; // transposes back into the course
      found.push({ course: c, at: i, path: o.path, book: [...next], share: Math.round((o.games / total) * 100), games: o.games });
    }
  }
  found.sort((a, b) => b.games - a.games);
  // One deviation per move: the same position can be reached from several course branches.
  const seen = new Set();
  for (const f of found) {
    if (seen.has(f.path) || seen.size >= PER_COURSE) continue;
    seen.add(f.path);
    f.positions = positions;
    tasks.push(f);
  }
}
console.log(`[sidelines] ${tasks.length} deviations in ${ALL.length} courses`);

// ------------------------------------------------------------------ continue each one
const engines = await Promise.all(Array.from({ length: WORKERS }, () => new Engine().init()));
const out = {};
let done = 0;
const queue = [...tasks];
await Promise.all(
  engines.map(async (e) => {
    for (let t = queue.shift(); t; t = queue.shift()) {
      const c = t.course;
      const sans = t.path.split(' ');
      const g = new Chess();
      for (const s of sans) g.move(s);
      const learner = c.side === 'white' ? 'w' : 'b';
      while (sans.length < t.at + 1 + AFTER && !g.isGameOver()) {
        const path = sans.join(' ');
        const options = kids(path);
        let san;
        if (g.turn() === learner) {
          const lines = await e.analyse(g.fen(), { depth: DEPTH, multipv: 3 });
          const best = lines[0]?.score ?? 0;
          for (const o of options.slice(0, 4)) {
            const mv = g.moves({ verbose: true }).find((m) => m.san === o.san);
            const l = lines.find((x) => x.pv[0] === mv?.lan);
            const s = l ? l.score : await e.score(g.fen(), mv?.lan, DEPTH);
            if (best - s <= 30) {
              san = o.san;
              break;
            }
          }
          if (!san && lines[0]) san = g.move({ from: lines[0].pv[0].slice(0, 2), to: lines[0].pv[0].slice(2, 4), promotion: lines[0].pv[0][4] }).san, g.undo();
        } else if (options.length) san = options[0].san;
        else {
          // Out of the book: the opponent plays Stockfish's move, and we stop once the idea is clear.
          if (sans.length >= t.at + 1 + 6) break;
          const [l] = await e.analyse(g.fen(), { depth: DEPTH - 2 });
          if (!l) break;
          san = g.move({ from: l.pv[0].slice(0, 2), to: l.pv[0].slice(2, 4), promotion: l.pv[0][4] }).san;
          g.undo();
        }
        if (!san) break;
        g.move(san);
        sans.push(san);
      }
      // A move order that comes back into the course within a few moves ends there: the line
      // teaches that it transposes into a variation you know.
      const back = new Chess();
      let into = null;
      for (let i = 0; i < sans.length; i++) {
        back.move(sans[i]);
        const id = i > t.at && i <= t.at + 6 ? t.positions.get(epd(back.fen())) : undefined;
        if (id) {
          into = id;
          sans.length = i + 1;
          break;
        }
      }
      // The deepest named position along the line.
      let eco = null;
      let name = null;
      const r = new Chess();
      for (const s of sans) {
        r.move(s);
        const n = names[epd(r.fen())];
        if (n) [eco, name] = n;
      }
      // A course for the other side that plays this opening.
      const dev = t.path.split(' ');
      const link = ALL.find((o) => o.side !== c.side && o.lines.some((l) => !l.trap && dev.every((s, i) => sansOf(l)[i] === s)))?.id ?? null;
      (out[c.id] ??= []).push({ id: `sl-${slug(dev.slice(t.at).join(' '))}-${t.at}`, moves: sans.join(' '), at: t.at, book: t.book, share: t.share, eco, name, link, into });
      if (++done % 20 === 0) process.stderr.write(`  ${done}/${tasks.length}\n`);
    }
  }),
);
engines.forEach((e) => e.quit());
for (const k of Object.keys(out)) out[k].sort((a, b) => a.at - b.at || b.share - a.share);
writeFileSync(join(root, 'src', 'data', 'sidelines.json'), JSON.stringify(out));
console.log(`[sidelines] wrote ${done} lines`);
process.exit(0);
