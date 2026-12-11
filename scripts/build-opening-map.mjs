// Builds src/data/openingMap.json: the tree of opening moves with how often each one is played and
// Stockfish's evaluation, for the openings map and for the opponent's deviations in the courses.
//
// How often: the CC0 Lichess puzzle database (https://database.lichess.org/#puzzles) tags every
// puzzle with the opening of the game it comes from (family and variation). Counting those tags
// over the whole file gives the popularity of each named variation, which is spread over the tree
// of the lichess-org/chess-openings lines (src/data/openingLines.json).
//
// Output: { "<sans joined by spaces>": [games, eco|null, name|null, evalForWhite], ... }
// Run: node scripts/build-opening-map.mjs   (MIN=0.00015 DEPTH=14 WORKERS=10; the tag counts are
// cached in node_modules/.cache/deepchess/opening-tags.json)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Readable } from 'node:stream';
import zlib from 'node:zlib';
import { Chess } from 'chess.js';
import { pool } from './engine.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const cacheDir = join(root, 'node_modules', '.cache', 'deepchess');
const cacheFile = join(cacheDir, 'opening-tags.json');
const MIN = Number(process.env.MIN ?? 0.00015); // share of all tagged games a node needs
const MAX_PLY = Number(process.env.MAX_PLY ?? 16);
const DEPTH = Number(process.env.DEPTH ?? 14);
const WORKERS = Number(process.env.WORKERS ?? 10);

// ------------------------------------------------------------------ 1. count the opening tags
async function countTags() {
  const res = await fetch('https://database.lichess.org/lichess_db_puzzle.csv.zst');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const input = Readable.fromWeb(res.body);
  const counts = {};
  let rest = '';
  let rows = 0;
  let col = -1;
  const consume = (text) => {
    const lines = (rest + text).split('\n');
    rest = lines.pop();
    for (const line of lines) {
      rows++;
      const cols = line.split(',');
      if (col < 0) {
        col = cols.indexOf('OpeningTags');
        if (col < 0) col = 9; // PuzzleId,FEN,Moves,Rating,RatingDeviation,Popularity,NbPlays,Themes,GameUrl,OpeningTags,…
        if (cols[0] === 'PuzzleId') continue;
      }
      const tags = (cols[col] ?? '').trim();
      if (!tags) continue;
      for (const tg of tags.split(' ')) counts[tg] = (counts[tg] ?? 0) + 1;
    }
  };
  let buf = Buffer.alloc(0);
  let frameLen = 0;
  for await (const chunk of input) {
    buf = buf.length ? Buffer.concat([buf, chunk]) : chunk;
    for (;;) {
      if (!frameLen) {
        if (buf.length < 12) break;
        const magic = buf.readUInt32LE(0);
        if ((magic & 0xfffffff0) !== 0x184d2a50) throw new Error('Unexpected stream layout');
        const size = buf.readUInt32LE(4);
        if (size !== 4) {
          if (buf.length < 8 + size) break;
          buf = buf.subarray(8 + size);
          continue;
        }
        frameLen = buf.readUInt32LE(8);
        buf = buf.subarray(12);
      }
      if (buf.length < frameLen) break;
      consume(zlib.zstdDecompressSync(buf.subarray(0, frameLen)).toString('utf8'));
      buf = buf.subarray(frameLen);
      frameLen = 0;
    }

  }
  console.log(`[map] ${rows} puzzle rows, ${Object.keys(counts).length} opening tags`);
  return counts;
}

let counts;
if (existsSync(cacheFile)) counts = JSON.parse(readFileSync(cacheFile, 'utf8'));
else {
  counts = await countTags();
  mkdirSync(cacheDir, { recursive: true });
  writeFileSync(cacheFile, JSON.stringify(counts));
}

// ------------------------------------------------------------------ 2. spread them over the tree
const lines = JSON.parse(readFileSync(join(root, 'src', 'data', 'openingLines.json'), 'utf8'));
const names = JSON.parse(readFileSync(join(root, 'src', 'data', 'openings.json'), 'utf8'));
const key = (s) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/['’.]/g, '')
    .replace(/[:,]/g, '')
    .trim()
    .replace(/\s+/g, '_');

// The shortest line of each family and of each "family: variation".
const base = new Map();
const familyKeys = new Set();
for (const [, name, moves] of lines) {
  const [family, rest] = name.split(':');
  familyKeys.add(key(family));
  const variation = rest?.split(',')[0].trim();
  for (const k of [key(family), variation ? key(`${family} ${variation}`) : null]) {
    if (!k) continue;
    const cur = base.get(k);
    const n = moves.split(' ').length;
    if (!cur || n < cur.n) base.set(k, { n, moves });
  }
}

const tree = new Map(); // sans path -> own count
const add = (path, c) => tree.set(path, (tree.get(path) ?? 0) + c);
let matched = 0;
let unmatched = 0;
const families = new Map(); // family tag -> sum of its variation tags
for (const [tag, c] of Object.entries(counts)) {
  const b = base.get(tag);
  if (!b) {
    unmatched += c;
    continue;
  }
  // A variation tag also counts for its family: remember it so the family is not counted twice.
  let fam = '';
  for (const k of familyKeys) if (k.length > fam.length && tag.startsWith(`${k}_`)) fam = k;
  if (fam) families.set(fam, (families.get(fam) ?? 0) + c);
}
for (const [tag, c] of Object.entries(counts)) {
  const b = base.get(tag);
  if (!b) continue;
  const own = c - (families.get(tag) ?? 0);
  if (own > 0) {
    add(b.moves, own);
    matched += own;
  }
}
console.log(`[map] matched ${matched} tagged games, ${unmatched} with unknown tags`);

// Subtree totals for every prefix.
const total = new Map();
for (const [path, c] of tree) {
  const sans = path.split(' ');
  for (let i = 0; i <= sans.length; i++) {
    const p = sans.slice(0, i).join(' ');
    total.set(p, (total.get(p) ?? 0) + c);
  }
}
const all = total.get('') ?? 1;
const keep = [...total.entries()].filter(([p, c]) => p === '' || (c >= all * MIN && p.split(' ').length <= MAX_PLY));
console.log(`[map] ${keep.length} positions above ${MIN * 100}%`);

// ------------------------------------------------------------------ 3. names and evaluations
const epd = (fen) => fen.split(' ').slice(0, 4).join(' ');
const out = {};
const jobs = [];
for (const [path, c] of keep) {
  const g = new Chess();
  for (const san of path ? path.split(' ') : []) g.move(san);
  const named = names[epd(g.fen())];
  out[path] = [c, named?.[0] ?? null, named?.[1] ?? null, null];
  jobs.push({ path, fen: g.fen(), white: g.turn() === 'w' });
}
await pool(jobs, WORKERS, async (e, job) => {
  const s = await e.score(job.fen, undefined, DEPTH);
  out[job.path][3] = job.white ? s : -s;
}, 'eval ');
writeFileSync(join(root, 'src', 'data', 'openingMap.json'), JSON.stringify(out));
console.log(`[map] wrote ${Object.keys(out).length} positions`);
process.exit(0);
