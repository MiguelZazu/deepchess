// Prints Stockfish's top moves after a sequence of SAN moves: node scripts/engine-best.mjs "e4 c5 Nf3"
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { Chess } from 'chess.js';

const require = createRequire(import.meta.url);
const depth = Number(process.env.DEPTH ?? 20);
const g = new Chess();
for (const san of (process.argv[2] ?? '').split(' ').filter(Boolean)) g.move(san);
const p = spawn(process.execPath, [require('stockfish').findEngine('lite-single')], { stdio: 'pipe' });
const lines = new Map();
let buf = '';
p.stdout.on('data', (d) => {
  buf += d;
  let i;
  while ((i = buf.indexOf('\n')) >= 0) {
    const line = buf.slice(0, i).trim();
    buf = buf.slice(i + 1);
    const m = line.match(/ multipv (\d+) score (cp|mate) (-?\d+).* pv (.+)$/);
    if (m) lines.set(m[1], { score: `${m[2] === 'mate' ? '#' : ''}${m[3]}`, pv: m[4].split(' ').slice(0, 8) });
    if (line.startsWith('bestmove')) {
      for (const [k, v] of [...lines].sort((a, b) => a[0] - b[0])) {
        const c = new Chess(g.fen());
        const sans = v.pv.map((u) => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] })?.san);
        console.log(`${k}. ${v.score.padStart(5)}  ${sans.join(' ')}`);
      }
      p.kill();
    }
  }
});
p.stdin.write(`uci\nsetoption name MultiPV value ${process.env.N ?? 4}\nposition fen ${g.fen()}\ngo depth ${depth}\n`);
