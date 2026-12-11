// The map of openings: every popular position from the starting position, with how often each move
// is played (Lichess games, via the CC0 puzzle database) and Stockfish's evaluation.
// Built by scripts/build-opening-map.mjs into src/data/openingMap.json.
import type { Course } from './openingCourses';

export interface MapNode {
  path: string; // SAN moves from the start, joined by spaces ('' = start)
  san: string;
  games: number;
  eco: string | null;
  name: string | null; // name of this exact position, if it has one
  evalW: number; // centipawns for White
}

type Row = [number, string | null, string | null, number | null];
let cache: Promise<Map<string, MapNode>> | null = null;
export function loadMap() {
  cache ??= import('../data/openingMap.json').then((m) => {
    const out = new Map<string, MapNode>();
    for (const [path, [games, eco, name, ev]] of Object.entries(m.default as unknown as Record<string, Row>))
      out.set(path, { path, san: path.split(' ').pop() ?? '', games, eco, name, evalW: ev ?? 0 });
    return out;
  });
  return cache;
}

export function childrenOf(map: Map<string, MapNode>, path: string): MapNode[] {
  const depth = path ? path.split(' ').length + 1 : 1;
  const pre = path ? `${path} ` : '';
  const out: MapNode[] = [];
  for (const n of map.values()) if (n.path.startsWith(pre) && n.path && n.path.split(' ').length === depth) out.push(n);
  return out.sort((a, b) => b.games - a.games);
}

/** The closest named position at or before `path`. */
export function nameAt(map: Map<string, MapNode>, path: string): MapNode | null {
  const sans = path ? path.split(' ') : [];
  for (let i = sans.length; i > 0; i--) {
    const n = map.get(sans.slice(0, i).join(' '));
    if (n?.name) return n;
  }
  return null;
}

/** Courses that are about this position: their lines go through it, or it is on the way to them. */
export function coursesAt(courses: Course[], path: string) {
  const sans = path ? path.split(' ') : [];
  const match = (c: Course) =>
    c.guided &&
    c.lines.some((l) => !l.trap && !l.sideline && sans.length <= l.moves.length && sans.every((s, i) => l.moves[i].san === s)) &&
    // Too early to be about this opening: the course's defining moves must be (almost) reached.
    sans.length >= Math.min(c.first.split(' ').length, 2);
  return {
    white: courses.filter((c) => c.side === 'white' && match(c)),
    black: courses.filter((c) => c.side === 'black' && match(c)),
  };
}

/** Style of the main opening families (Lichess family names). */
export const STYLE: Record<string, string[]> = {
  'Sicilian Defense': ['aggressive', 'theory'],
  'French Defense': ['solid', 'strategic'],
  'Caro-Kann Defense': ['solid'],
  'Scandinavian Defense': ['simple'],
  'Pirc Defense': ['hypermodern', 'counter'],
  'Modern Defense': ['hypermodern', 'counter'],
  'Alekhine Defense': ['hypermodern', 'provocative'],
  'Italian Game': ['classical', 'simple'],
  'Ruy Lopez': ['classical', 'strategic', 'theory'],
  'Scotch Game': ['open', 'simple'],
  'Four Knights Game': ['classical', 'simple'],
  "King's Gambit": ['gambit', 'aggressive'],
  "King's Gambit Accepted": ['gambit', 'aggressive'],
  "King's Gambit Declined": ['gambit', 'aggressive'],
  'Vienna Game': ['aggressive', 'surprise'],
  "Petrov's Defense": ['solid'],
  'Philidor Defense': ['solid', 'simple'],
  "Queen's Gambit Declined": ['solid', 'classical'],
  "Queen's Gambit Accepted": ['classical', 'open'],
  'Slav Defense': ['solid'],
  'Semi-Slav Defense': ['solid', 'theory'],
  "King's Indian Defense": ['hypermodern', 'aggressive', 'counter'],
  'Grünfeld Defense': ['hypermodern', 'counter', 'theory'],
  'Nimzo-Indian Defense': ['strategic', 'solid'],
  "Queen's Indian Defense": ['solid', 'strategic'],
  'Bogo-Indian Defense': ['solid'],
  'Dutch Defense': ['aggressive', 'unbalanced'],
  'Benoni Defense': ['aggressive', 'unbalanced'],
  'Benko Gambit': ['gambit', 'strategic'],
  'Catalan Opening': ['strategic', 'positional'],
  'English Opening': ['flexible', 'positional'],
  'Réti Opening': ['hypermodern', 'flexible'],
  'Zukertort Opening': ['flexible'],
  "King's Indian Attack": ['system', 'simple'],
  'London System': ['system', 'solid', 'simple'],
  "Queen's Pawn Game": ['system', 'solid'],
  'Trompowsky Attack': ['surprise', 'unbalanced'],
  'Bird Opening': ['surprise', 'aggressive'],
  'Nimzo-Larsen Attack': ['hypermodern', 'surprise'],
  'Blackmar-Diemer Gambit': ['gambit', 'aggressive'],
  'Tarrasch Defense': ['open', 'active'],
  'Bishop\'s Opening': ['classical', 'flexible'],
  'Center Game': ['open', 'surprise'],
  'Nimzowitsch Defense': ['surprise'],
  'Owen Defense': ['surprise'],
  'Englund Gambit': ['gambit', 'dubious'],
  'Latvian Gambit': ['gambit', 'dubious'],
  'Elephant Gambit': ['gambit', 'dubious'],
  'Polish Opening': ['surprise'],
  'Grob Opening': ['dubious', 'surprise'],
};
