# Rubik's Cube Solver — build notes

Bounty: [rubiks-cube-solver-01-run-20261206](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)
($150 total; 1st $30, 2nd $18, 3rd $12, 50 places paid).
Deadline: Tue 2026-12-08 01:00 WAT (2026-12-08T00:00:00Z).
Built: Mon 2026-12-07 (WAT), local build only — no repo, push, or submit yet.

## The task (from the kit's RULES.txt, read in full)

- Each instance is one scrambled 3x3x3 cube (`cube.txt`, 54-letter facelet
  string, Kociemba order U/R/F/D/L/B). Scrambles are 16–18 random face turns
  with no cancelling neighbours.
- `main.ts` at the repo root (Node 22) answers all 10 instances in one run,
  writing `/output/<id>/solution.txt` (≤1,024 bytes each).
- One 60-second wall budget for the whole set; the run must be
  deterministic (two executions byte-identical) — budget by work, never by
  the clock. No network; everything run must be in the repo.
- Scoring per instance: 200 points for solving, plus
  800 × min(1, par/moves)², where par is the scramble length less two
  (14–16). Score = 1,000 × mean points over 10, max 1,000,000.
- A reward needs a score **strictly above the house baseline**,
  make.fun's own two-phase 1.0.0 (derived from cubejs 1.3.2), on the scored
  set, and every instance answered.
- Repo ≤ 1 MiB (1,048,576 bytes) all files together.
- No agent restriction in the rules. Transcripts are optional for this
  competition (no transcript gate runs).

## What was built

- `lib/cube.mjs` — cubie model written for this entry: corner/edge
  positions and orientations, the six face turns, facelet strings
  (`fromFacelets`/`toFacelets`), move names and parsing.
- `lib/twophase.mjs` — Kociemba's two-phase algorithm, written for this
  entry: twist (2,187), flip (2,048), FRtoBR (11,880), URFtoDLF (20,160),
  URtoDF (20,160), URtoUL/UBtoDF (1,320 each) coordinates; move tables and
  breadth-first pruning tables built at startup (combined twist+slice,
  flip+slice, corner+slice+parity, edge+slice+parity); iterative-deepening
  phase-1 search with phase 2 for each phase-1 solution, keeping the
  shortest solution within a fixed node budget.
- `main.ts` — fresh, agent-authored entrypoint (reads the cube, solves it,
  writes the solution; refuses to run on an invalid cube). 30,000,000
  search nodes per cube, at most 22 moves per solution.

The solver adapts our entry from the Nov 29 run of the same bounty
(rubiks-cube-solver-01-run-20261129, same account, official scorer
662,198 vs that run's baseline 564,967): same design, re-verified on this
run's own practice set and re-tuned here. The house baseline's code was
read to understand what had to be beaten (first solution ≤ 22 moves) and
was not copied: the search driver, table code, and comments are this
entry's own. The cube's face-turn tables are the cube's definition,
shared by every Kociemba-style solver.

## Verification (all run locally, 2026-12-07)

### Baseline on this run's practice set

- The house baseline's own `main.ts` on the practice set took ~2 s and
  scored **585,405** (solutions 20–22 moves). That is the number to beat —
  higher than the Nov 29 run's 564,967, because this is a different set.

### Practice set (kit's own scorer, `program/scorer/score.ts`)

- `main.ts` run twice on `kit/practice/input`: outputs **byte-identical**
  (`diff -r` clean). Full run 15.1 s wall (init ~1.4 s + 10 cubes).
- Official scorer result: **score 667,388, passed 1, answered 10/10**.
  Per instance (points): i001 712000, i002 592000, i003 650000,
  i004 592000, i005 767313, i006 592000, i007 664399, i008 755556,
  i009 698615, i010 650000. Mean solution 19.8 moves vs the baseline's
  ~21.9.
- Margin over the house baseline on the same set: **+81,983** (+14%).

### Fresh random set (same scramble distribution, fixed seed 424242)

One extra set of 10 cubes was drawn with the kit's own generator
(`program/generator/subject/generate.mjs`) and solved at the same 30M-node
budget; the baseline was run on the same cubes for comparison:

| Set | This solver | House baseline | Margin |
| --- | --- | --- | --- |
| practice | 667,388 | 585,405 | +81,983 |
| fresh (seed 424242) | 651,063 | 573,237 | +77,826 |

All 20 cubes solved on both sets; no cube needed more than the budget
to find a solution.

### Budget decision

30M nodes/cube was kept from the Nov 29 run: ~15 s a run here, about a
quarter of the 60 s wall, leaving wide headroom for a harder final set
and a slower grading container. The Nov 29 sweep found 50M nodes buys
only ~+14k for ~23 s a run, so it was not chosen again.

## Repo size

Entry files only (kit/ is excluded via .gitignore and stays on disk):
main.ts, lib/cube.mjs, lib/twophase.mjs, README.md, LICENSE,
BUILD_NOTES.md, SESSION_LOG.md — about 37 KB total, far under the 1 MiB
cap. Verified with `git ls-files` size sum at commit time (see git log).

## Known limits

- Solutions average ~19–20 moves; the theoretical best (at or under par,
  14–16 moves) would score 1,000,000 but needs an optimal solver, which
  does not fit in 60 s for 10 cubes in plain JS. The two-phase search with
  a node budget is the practical optimum here.
- The scored set is drawn after the deadline (drand round 34628412), so
  these practice-set numbers are an estimate; the margin held on both
  independent sets, which is the best available evidence.
