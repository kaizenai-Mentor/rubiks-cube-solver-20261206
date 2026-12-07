// Rubik's Cube solver entry for rubiks-cube-solver-01-run-20261206.
//
// Reads every instance under /input/<id>/cube.txt (or MAKEFUN_INPUT_DIR) and
// writes /output/<id>/solution.txt for each: a move string that solves the
// cube, as short as the search finds within its node budget.
//
// The search is a two-phase solver (lib/twophase.mjs) over the kit's cubie
// model (lib/cube.mjs). Each cube gets the same fixed node budget, counted
// in search nodes and never by the clock, so two runs answer byte for byte
// alike. Nothing is read from the network, the environment (beyond the two
// documented directories), or any file outside the entry.
//
// Adapted for this run from our rubiks-cube-solver-01-run-20261129 entry
// (same account, same solver design): re-verified on this run's practice
// set, where the house baseline scores 585,405 and this solver 667,388.
// See BUILD_NOTES.md for the numbers.

// Node 22 runs this TypeScript as it is (erasable syntax only).
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './lib/cube.mjs';
import { solve } from './lib/twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Search nodes spent on each cube. The whole set shares one 60-second wall
// budget; this value was tuned on this run's practice set and one fresh
// random set so ten cubes plus table setup finish in about 15 seconds here
// (see BUILD_NOTES.md), leaving a wide margin for a slower grading
// container and a harder final set.
const NODES_PER_CUBE = 30000000;
const MAX_LENGTH = 22;

for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const { moves } = solve(cube, { maxLength: MAX_LENGTH, nodeBudget: NODES_PER_CUBE });
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
