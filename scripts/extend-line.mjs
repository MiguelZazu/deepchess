// Helper for writing courses: extends each given start of a line, the opponent playing the most
// popular move (openingMap.json) and the learner the most popular move within 30 cp of Stockfish's
// best (or the best). Prints the lines with the evaluation at the end.
// Run: node scripts/extend-line.mjs white "e4 d5 exd5 Qxd5 Nc3 Qa5" "e4 d6 d4 Nf6 Nc3 g6 Be3" ...
//      (PLIES=16 total length, DEPTH=16)
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Chess } from 'chess.js';
import { Engine } from './engine.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const map = JSON.parse(readFileSync(join(root, 'src', 'data', 'openingMap.json'), 'utf8'));
const PLIES = Number(process.env.PLIES ?? 16);
const DEPTH = Number(process.env.DEPTH ?? 16);
const [side, ...starts] = process.argv.slice(2);
const learner = side === 'white' ? 'w' : 'b';
const kids = (path) => {
  const pre = path ? `${path} ` : '';
  const d = path ? path.split(' ').length + 1 : 1;
  return Object.entries(map)
    .filter(([p]) => p && p.startsWith(pre) && p.split(' ').length === d)
    .map(([p, v]) => ({ san: p.split(' ').pop(), games: v[0] }))
    .sort((a, b) => b.games - a.games);
};

const engines = await Promise.all(starts.map(() => new Engine().init()));
const out = await Promise.all(
  starts.map(async (start, n) => {
    const e = engines[n];
    const g = new Chess();
    const sans = start.split(' ');
    for (const s of sans) g.move(s);
    while (sans.length < PLIES && !g.isGameOver()) {
      const options = kids(sans.join(' '));
      let san;
      if (g.turn() === learner) {
        const lines = await e.analyse(g.fen(), { depth: DEPTH, multipv: 3 });
        const best = lines[0]?.score ?? 0;
        for (const o of options.slice(0, 4)) {
          const mv = g.moves({ verbose: true }).find((m) => m.san === o.san);
          if (!mv) continue;
          const l = lines.find((x) => x.pv[0] === mv.lan);
          const s = l ? l.score : await e.score(g.fen(), mv.lan, DEPTH);
          if (best - s <= 30) {
            san = o.san;
            break;
          }
        }
        if (!san) {
          const u = lines[0].pv[0];
          san = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }).san;
          g.undo();
        }
      } else if (options.length) san = options[0].san;
      else {
        const [l] = await e.analyse(g.fen(), { depth: DEPTH - 2 });
        const u = l.pv[0];
        san = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }).san;
        g.undo();
      }
      g.move(san);
      sans.push(san);
    }
    const s = await e.score(g.fen(), undefined, DEPTH);
    const forLearner = g.turn() === learner ? s : -s;
    return `${sans.join(' ')}   [${forLearner > 0 ? '+' : ''}${forLearner}]`;
  }),
);
engines.forEach((e) => e.quit());
console.log(out.join('\n'));
process.exit(0);
