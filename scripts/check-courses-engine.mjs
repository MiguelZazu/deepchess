// Checks the hand-written courses with Stockfish: every move the learner is taught must be close to
// the engine's best move, and no line may end in a clearly worse position for the learner.
// Run: node scripts/check-courses-engine.mjs [courseId…]   (DEPTH=16 WORKERS=6 LOSS=80 to tune)
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { Chess } from 'chess.js';
import { COURSES } from '../src/data/courses.ts';
import { MORE_COURSES } from '../src/data/coursesMore.ts';

const require = createRequire(import.meta.url);
const ENGINE = require('stockfish').findEngine('lite-single');
const DEPTH = Number(process.env.DEPTH ?? 16);
const WORKERS = Number(process.env.WORKERS ?? 6);
const LOSS = Number(process.env.LOSS ?? 80); // centipawns lost by a taught move
const END = Number(process.env.END ?? -150); // final evaluation for the learner
const only = new Set(process.argv.slice(2));
// Gambits whose defining move is objectively dubious but is the point of the course.
const ALLOW = new Set(['bdg:d4 d5 e4', 'kings-gambit:e4 e5 f4']);

class Engine {
  constructor() {
    this.p = spawn(process.execPath, [ENGINE], { stdio: 'pipe' });
    this.buf = '';
    this.wait = null;
    this.p.stdout.on('data', (d) => {
      this.buf += d.toString();
      let i;
      while ((i = this.buf.indexOf('\n')) >= 0) {
        const line = this.buf.slice(0, i).trim();
        this.buf = this.buf.slice(i + 1);
        this.wait?.(line);
      }
    });
  }
  send(cmd) {
    this.p.stdin.write(cmd + '\n');
  }
  until(test) {
    return new Promise((resolve) => {
      this.wait = (line) => {
        if (test(line)) {
          this.wait = null;
          resolve(line);
        }
      };
    });
  }
  async init() {
    this.send('uci');
    await this.until((l) => l === 'uciok');
    this.send('setoption name Hash value 32');
    this.send('isready');
    await this.until((l) => l === 'readyok');
  }
  /** Score (cp, side to move) of the best move, or of `move` if given. Mates count as ±10000. */
  async score(fen, move) {
    let last = null;
    const done = new Promise((resolve) => {
      this.wait = (line) => {
        const m = line.match(/ score (cp|mate) (-?\d+)/);
        if (m && line.includes(' pv ')) last = m[1] === 'cp' ? Number(m[2]) : Math.sign(Number(m[2]) || -1) * 10000;
        if (line.startsWith('bestmove')) {
          this.wait = null;
          resolve(last ?? 0);
        }
      };
    });
    this.send(`position fen ${fen}`);
    this.send(`go depth ${DEPTH}${move ? ` searchmoves ${move}` : ''}`);
    return done;
  }
  quit() {
    this.send('quit');
    setTimeout(() => this.p.kill(), 200);
  }
}

// Every learner move of every line, once per position.
const jobs = [];
const ends = [];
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
        jobs.push({ where: `${c.id}/${line.id}`, ply: i, san, fen, uci: m.lan });
      }
    });
    if (!line.trap) ends.push({ where: `${c.id}/${line.id}`, fen: g.fen(), learnerToMove: (g.turn() === 'w') === (side === 'white') });
  }
}

const engines = await Promise.all(
  Array.from({ length: WORKERS }, async () => {
    const e = new Engine();
    await e.init();
    return e;
  }),
);
const problems = [];
let done = 0;
const total = jobs.length + ends.length;
async function run(e) {
  for (;;) {
    const job = jobs.shift();
    if (job) {
      const best = await e.score(job.fen);
      const played = await e.score(job.fen, job.uci);
      const loss = best - played;
      if (loss > LOSS) problems.push(`${job.where}: ${Math.floor(job.ply / 2) + 1}${job.ply % 2 ? '...' : '.'}${job.san} loses ${loss} cp (best ${best}, move ${played})`);
    } else {
      const end = ends.shift();
      if (!end) return;
      const s = await e.score(end.fen);
      const forLearner = end.learnerToMove ? s : -s;
      if (forLearner < END) problems.push(`${end.where}: ends at ${forLearner} cp for the learner`);
    }
    if (++done % 50 === 0) process.stderr.write(`  ${done}/${total}\n`);
  }
}
await Promise.all(engines.map(run));
engines.forEach((e) => e.quit());
problems.sort();
console.log(problems.join('\n') || 'no problems');
console.log(`${jobs.length + ends.length === 0 ? total : total} positions checked at depth ${DEPTH}, ${problems.length} problems`);
process.exit(0);
