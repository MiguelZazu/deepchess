// Stockfish (the npm package, lite single-threaded build) for the data scripts.
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ENGINE = require('stockfish').findEngine('lite-single');
const MATE = 10000;

export class Engine {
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
    return this;
  }
  /**
   * Searches `fen` and returns the lines found ({ score, pv } with the score in centipawns for the
   * side to move; mates count as ±10000), best first.
   */
  async analyse(fen, { depth = 16, multipv = 1, searchmoves } = {}) {
    const lines = new Map();
    const done = new Promise((resolve) => {
      this.wait = (line) => {
        const m = line.match(/ multipv (\d+) score (cp|mate) (-?\d+).* pv (.+)$/);
        if (m) lines.set(Number(m[1]), { score: m[2] === 'cp' ? Number(m[3]) : Math.sign(Number(m[3]) || -1) * MATE, pv: m[4].split(' ') });
        if (line.startsWith('bestmove')) {
          this.wait = null;
          resolve([...lines.entries()].sort((a, b) => a[0] - b[0]).map(([, v]) => v));
        }
      };
    });
    this.send(`setoption name MultiPV value ${multipv}`);
    this.send(`position fen ${fen}`);
    this.send(`go depth ${depth}${searchmoves ? ` searchmoves ${searchmoves}` : ''}`);
    return done;
  }
  /** Score of the best move, or of `move` (UCI) if given. */
  async score(fen, move, depth = 16) {
    const [best] = await this.analyse(fen, { depth, searchmoves: move });
    return best?.score ?? 0;
  }
  quit() {
    this.send('quit');
    setTimeout(() => this.p.kill(), 200);
  }
}

/** Runs `work(engine, job)` over every job with `n` engines in parallel. */
export async function pool(jobs, n, work, label = '') {
  const queue = [...jobs];
  let done = 0;
  const engines = await Promise.all(Array.from({ length: Math.min(n, Math.max(1, queue.length)) }, () => new Engine().init()));
  await Promise.all(
    engines.map(async (e) => {
      for (let job = queue.shift(); job !== undefined; job = queue.shift()) {
        await work(e, job);
        if (++done % 100 === 0) process.stderr.write(`  ${label}${done}/${jobs.length}\n`);
      }
    }),
  );
  engines.forEach((e) => e.quit());
}
