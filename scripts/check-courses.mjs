// Checks every hand-written course: legal moves, unique ids, and that every move note belongs to a
// position some line actually reaches. Run: node scripts/check-courses.mjs
import { Chess } from 'chess.js';
import { COURSES } from '../src/data/courses.ts';
import { MORE_COURSES } from '../src/data/coursesMore.ts';
import { THEORY, THEORY_NOTES } from '../src/data/theory.ts';

const ALL = [...COURSES, ...MORE_COURSES];
let bad = 0;
let total = 0;
const prefixes = new Set();
const courseIds = new Set();
for (const c of ALL) {
  if (courseIds.has(c.id)) {
    console.log(`duplicate course id ${c.id}`);
    bad++;
  }
  courseIds.add(c.id);
  if (!c.theory && !THEORY[c.id]) console.log(`${c.id}: no theory`);
  const ids = new Set();
  for (const line of c.lines) {
    total++;
    if (ids.has(line.id)) {
      console.log(`${c.id}: duplicate line id ${line.id}`);
      bad++;
    }
    ids.add(line.id);
    const sans = typeof line.moves === 'string' ? line.moves.split(' ') : line.moves.map((m) => m[0]);
    const g = new Chess();
    for (let i = 0; i < sans.length; i++) {
      try {
        g.move(sans[i]);
      } catch {
        console.log(`${c.id}/${line.id}: illegal move #${i + 1} ${sans[i]} in ${g.fen()}`);
        bad++;
        break;
      }
      prefixes.add(sans.slice(0, i + 1).join(' '));
    }
    if (sans.length < 6) console.log(`${c.id}/${line.id}: very short (${sans.length})`);
  }
}
// Lines that are a prefix of (or almost the same as) another line of the same course.
for (const c of ALL) {
  const ls = c.lines.map((l) => (typeof l.moves === 'string' ? l.moves : l.moves.map((m) => m[0]).join(' ')));
  ls.forEach((a, i) =>
    ls.forEach((b, j) => {
      if (i !== j && b.startsWith(a + ' ')) console.log(`${c.id}: line ${c.lines[i].id} is a prefix of ${c.lines[j].id}`);
    }),
  );
}
const notes = [...Object.keys(THEORY_NOTES), ...ALL.flatMap((c) => Object.keys(c.notes ?? {}))];
// Notes are shared by every course: the same position must not be explained twice.
const owner = new Map(Object.keys(THEORY_NOTES).map((k) => [k, 'theory']));
for (const c of ALL)
  for (const k of Object.keys(c.notes ?? {})) {
    if (owner.has(k)) {
      console.log(`note "${k}" defined in ${owner.get(k)} and ${c.id}`);
      bad++;
    }
    owner.set(k, c.id);
  }
for (const k of notes)
  if (!prefixes.has(k)) {
    console.log(`note never shown (no line reaches it): "${k}"`);
    bad++;
  }
console.log(`${ALL.length} courses, ${total} lines, ${notes.length} notes, ${bad} problems`);
process.exit(bad ? 1 : 0);
