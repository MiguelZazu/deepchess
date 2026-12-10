// Builds src/data/openingPuzzles.json: puzzles from games of each opening course, taken from the
// CC0 Lichess puzzle database (https://database.lichess.org/#puzzles) through its OpeningTags column.
// Streams the .zst file and stops once every course has enough puzzles.
// Output: { courseId: [[id, fen, moves, rating, themes], ...] }
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Readable } from 'node:stream';
import zlib from 'node:zlib';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const URL = 'https://database.lichess.org/lichess_db_puzzle.csv.zst';
const PER = Number(process.env.PER ?? 30);

// Course id -> Lichess opening tags (family or variation) whose puzzles belong to it.
const TAGS = {
  italian: ['Italian_Game'],
  'ruy-lopez': ['Ruy_Lopez'],
  scotch: ['Scotch_Game'],
  london: ['London_System', 'Queens_Pawn_Game_London_System', 'Indian_Defense_London_System'],
  'queens-gambit': ['Queens_Gambit_Declined', 'Queens_Gambit_Accepted', 'Queens_Gambit_Refused'],
  sicilian: ['Sicilian_Defense_Najdorf_Variation', 'Sicilian_Defense_Smith-Morra_Gambit', 'Sicilian_Defense_Alapin_Variation', 'Sicilian_Defense'],
  french: ['French_Defense'],
  'caro-kann': ['Caro-Kann_Defense'],
  scandinavian: ['Scandinavian_Defense'],
  'kings-indian': ['Kings_Indian_Defense'],
  'qgd-black': ['Queens_Gambit_Declined'],
  english: ['English_Opening'],
  catalan: ['Catalan_Opening'],
  'kings-gambit': ['Kings_Gambit_Accepted', 'Kings_Gambit_Declined', 'Kings_Gambit'],
  vienna: ['Vienna_Game', 'Vienna_Gambit'],
  reti: ['Reti_Opening', 'Zukertort_Opening'],
  kia: ['Kings_Indian_Attack'],
  trompowsky: ['Trompowsky_Attack'],
  slav: ['Slav_Defense', 'Semi-Slav_Defense'],
  nimzo: ['Nimzo-Indian_Defense'],
  'queens-indian': ['Queens_Indian_Defense', 'Bogo-Indian_Defense'],
  grunfeld: ['Grunfeld_Defense', 'Neo-Grunfeld_Defense'],
  dutch: ['Dutch_Defense'],
  benoni: ['Benoni_Defense'],
  benko: ['Benko_Gambit', 'Benko_Gambit_Accepted', 'Benko_Gambit_Declined'],
  pirc: ['Pirc_Defense', 'Modern_Defense'],
  alekhine: ['Alekhine_Defense'],
  petrov: ['Petrovs_Defense'],
  qga: ['Queens_Gambit_Accepted'],
  'four-knights': ['Four_Knights_Game'],
  colle: ['Queens_Pawn_Game_Colle_System', 'Indian_Defense_Colle_System', 'Colle_System'],
  torre: ['Queens_Pawn_Game_Torre_Attack', 'Indian_Defense_Torre_Attack', 'Torre_Attack'],
  jobava: ['Rapport-Jobava_System', 'Queens_Pawn_Game_Rapport-Jobava_System', 'Indian_Defense_Rapport-Jobava_System'],
  bird: ['Bird_Opening'],
  larsen: ['Nimzo-Larsen_Attack'],
  bdg: ['Blackmar-Diemer_Gambit', 'Blackmar-Diemer_Gambit_Accepted', 'Blackmar-Diemer_Gambit_Declined'],
  'vs-sicilian-alapin': ['Sicilian_Defense_Alapin_Variation'],
  'vs-french-advance': ['French_Defense_Advance_Variation'],
  'vs-caro-advance': ['Caro-Kann_Defense_Advance_Variation'],
  dragon: ['Sicilian_Defense_Dragon_Variation'],
  sveshnikov: ['Sicilian_Defense_Lasker-Pelikan_Variation'],
  taimanov: ['Sicilian_Defense_Taimanov_Variation', 'Sicilian_Defense_Kan_Variation'],
  'accelerated-dragon': ['Sicilian_Defense_Accelerated_Dragon', 'Sicilian_Defense_Hyperaccelerated_Dragon'],
  berlin: ['Ruy_Lopez_Berlin_Defense'],
  marshall: ['Ruy_Lopez_Marshall_Attack'],
  philidor: ['Philidor_Defense'],
  tarrasch: ['Tarrasch_Defense'],
  budapest: ['Indian_Defense_Budapest_Defense', 'Budapest_Defense'],
  albin: ['Queens_Gambit_Declined_Albin_Countergambit', 'Albin_Countergambit'],
  chigorin: ['Queens_Gambit_Declined_Chigorin_Defense', 'Chigorin_Defense'],
};
const byTag = new Map();
for (const [id, tags] of Object.entries(TAGS)) for (const tg of tags) byTag.set(tg, [...(byTag.get(tg) ?? []), id]);
const out = Object.fromEntries(Object.keys(TAGS).map((k) => [k, []]));
const full = () => Object.values(out).every((b) => b.length >= PER);

const res = await fetch(URL);
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const ac = new AbortController();
const input = Readable.fromWeb(res.body, { signal: ac.signal });
input.on('error', () => undefined);

let rest = '';
let rows = 0;
function consume(text) {
  const lines = (rest + text).split('\n');
  rest = lines.pop();
  for (const line of lines) {
    rows++;
    // PuzzleId,FEN,Moves,Rating,RatingDeviation,Popularity,NbPlays,Themes,GameUrl,OpeningTags
    const c = line.split(',');
    if (c.length < 10 || c[0] === 'PuzzleId' || !c[9]) continue;
    const rating = Number(c[3]);
    if (rating < 700 || rating > 2400 || Number(c[4]) > 90 || Number(c[5]) < 80 || Number(c[6]) < 200) continue;
    const ids = new Set(c[9].trim().split(' ').flatMap((tg) => byTag.get(tg) ?? []));
    for (const id of ids) if (out[id].length < PER) out[id].push([c[0], c[1], c[2], rating, c[7]]);
  }
}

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
  if (full()) {
    ac.abort();
    break;
  }
}
for (const b of Object.values(out)) b.sort((a, b2) => a[3] - b2[3]);
writeFileSync(join(root, 'src', 'data', 'openingPuzzles.json'), JSON.stringify(out));
console.log(`[opening puzzles] scanned ${rows} rows`);
for (const [k, b] of Object.entries(out)) if (b.length < PER) console.log(`  ${k}: ${b.length}`);
