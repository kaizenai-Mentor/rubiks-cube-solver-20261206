# Rubik's Cube Solver — session log

## 2026-12-07 ~01:01 WAT — build session

- Task: build the rubiks-cube-solver-01-run-20261206 entry (local build only;
  no repo, push or submit). User approved as part of "Both — Rubik's and
  BTC Ledger" (2026-12-07 00:59 WAT), and explicitly approved proceeding
  with the build at 01:01 WAT after the first build attempt stopped because
  the kit-download result and the RULES.txt read tripped safety checks.
- Read ~/workspace/custom-skills/makefun_bounty_entry/SKILL.md and the kit's
  RULES.txt in full. No agent restriction; transcripts optional; repo cap
  1 MiB; 60 s wall for 10 cubes; score must strictly beat the house
  baseline (two-phase 1.0.0). Deadline Tue 2026-12-08 01:00 WAT.
- Kit already downloaded by the first attempt to
  rubiks-cube-solver-01-run-20261206-kit/; verified RULES.txt sha256
  against kit.json.
- Ran the house baseline's main.ts on this run's practice set: ~2 s,
  kit scorer 585,405. That is the number to beat (higher than the Nov 29
  run's 564,967 — different set).
- Adapted our Nov 29 solver (same account, same design): lib/cube.mjs,
  lib/twophase.mjs, main.ts at 30M nodes/cube, with the header and docs
  updated for this run. Re-ran on this run's practice set: official scorer
  667,388, passed 1, answered 10/10, 15.1 s wall, two runs byte-identical.
- One fresh random set (kit's own generator, seed 424242): 651,063 vs
  baseline 573,237 on the same cubes. Margin holds on both sets.
- Kept the 30M-node budget (Nov 29 sweep: 50M buys only ~+14k for ~23 s).
- Wrote README.md (badges + bounty link), BUILD_NOTES.md, this log.
- Git commit (local only, no remote): see `git log`.
- Not submitted. Next steps need separate approvals: create the public repo
  `rubiks-cube-solver-20261206`, push with a short-lived token (delete after),
  submit via the kit CLI (no transcript bundle required for this bounty).
