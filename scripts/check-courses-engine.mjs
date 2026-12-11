// Checks the hand-written courses with Stockfish: every move the learner is taught must be close to
// the engine's best move, and no line may end in a clearly worse position for the learner.
// Run: node scripts/check-courses-engine.mjs [courseId…]   (DEPTH=16 WORKERS=6 LOSS=80 to tune)
import { Chess } from 'chess.js';
import { COURSES } from '../src/data/courses.ts';
import { MORE_COURSES } from '../src/data/coursesMore.ts';
import { pool } from './engine.mjs';

const DEPTH = Number(process.env.DEPTH ?? 16);
const WORKERS = Number(process.env.WORKERS ?? 6);
const LOSS = Number(process.env.LOSS ?? 80); // centipawns lost by a taught move
const END = Number(process.env.END ?? -150); // final evaluation for the learner
const only = new Set(process.argv.slice(2));
// Gambits whose defining move is objectively dubious but is the point of the course.
const ALLOW = new Set([
  'bdg:d4 d5 e4',
  'kings-gambit:e4 e5 f4',
  'monchess:d4 d5 e4',
  'monchess:d4 d5 e4 dxe4 f3',
  'alien:e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7',
  'alien:e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng5 Bg6 N1f3 h6 Ne6',
]);
// Sacrifice courses whose lines end a piece down by design (the point is the practical attack).
const UNSOUND = new Set(['alien']);

// Every learner move of every line, once per position.
const jobs = [];
const seen = new Set();
for (const c of [...COURSES, ...MORE_COURSES]) {
  if (only.size && !only.has(c.id)) continue;
  for (const line of c.lines) {
    const sans = typeof line.moves === 'string' ? line.moves.split(' ') : line.moves.map((m) => m[0]);
    const side = line.side ?? c.side;
    const g = new Chess();
    sans.forEach((san, i) => {
      const fen = g.fen();
      const m = g.move(san);
      const mine = (i % 2 === 0) === (side === 'white');
      const key = `${fen}|${m.lan}`;
      if (mine && !line.trap && !seen.has(key) && !ALLOW.has(`${c.id}:${sans.slice(0, i + 1).join(' ')}`)) {
        seen.add(key);
        jobs.push({ kind: 'move', where: `${c.id}/${line.id}`, ply: i, san, fen, uci: m.lan });
      }
    });
    if (!line.trap && !UNSOUND.has(c.id)) jobs.push({ kind: 'end', where: `${c.id}/${line.id}`, fen: g.fen(), learnerToMove: (g.turn() === 'w') === (side === 'white') });
  }
}

const problems = [];
await pool(jobs, WORKERS, async (e, job) => {
  if (job.kind === 'move') {
    const best = await e.score(job.fen, undefined, DEPTH);
    const played = await e.score(job.fen, job.uci, DEPTH);
    const loss = best - played;
    if (loss > LOSS) problems.push(`${job.where}: ${Math.floor(job.ply / 2) + 1}${job.ply % 2 ? '...' : '.'}${job.san} loses ${loss} cp (best ${best}, move ${played})`);
  } else {
    const s = await e.score(job.fen, undefined, DEPTH);
    const forLearner = job.learnerToMove ? s : -s;
    if (forLearner < END) problems.push(`${job.where}: ends at ${forLearner} cp for the learner`);
  }
});
problems.sort();
console.log(problems.join('\n') || 'no problems');
console.log(`${jobs.length} positions checked at depth ${DEPTH}, ${problems.length} problems`);
process.exit(0);
