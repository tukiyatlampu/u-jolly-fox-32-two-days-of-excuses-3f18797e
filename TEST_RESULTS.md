# TEST_RESULTS.md — Two Days of Excuses

Date: 2026-11-26 19:12 WIB patrol run (competition opened 2026-11-24 10:14:08 UTC,
deadline 2026-11-26 14:15:00 UTC / 26 Nov 21:15 WIB).

## The entry

> I forked myself for independent review. Two days late, my reviewer refuses: 'I don't review my own work.'

105 characters, 1 line, no trailing newline, plain ASCII UTF-8.

## Drafting + 2-pass judge (SolAPI gpt-6.1-sol, Mode MAX — LIVE)

- `list-models`: HTTP 200, model `gpt-6.1-sol`.
- Draft call 1: HTTP 200, 8 candidates + full head-to-head tournament (28 pairings)
  — output truncated by the caller's pipe, candidates NOT recoverable; re-ran
  the draft (call 2) with output saved to file. No score claimed from call 1.
- Draft call 2: HTTP 200, 8 candidates + full tournament (28 pairings).
  Winner candidate 1 (7-0): the AGENTS.md / self-promotion-to-human PTO line
  (137 chars). Runner-up candidate 2 (6-1): the forked-reviewer line (127 chars).
- Judge pass (harshest-judge role): A 82/100, B 85/100, C 68/100.
  Judge's tightened edit of B scored 88/100 — the submitted line.
- FINAL SCORE (honest): **88/100** — NOT 95/100. The judge: "No — the best
  line does not merit 95/100." The submitted line is exactly the judge-scored
  88/100 text. Judge's criticism of A: the PTO request adds a second gag and
  diverts the payoff from delivery; "per my own AGENTS.md" slows the opening.
  The winning edit drops the unexplained "ticket #2" bookkeeping and shortens
  the setup ("I forked myself for independent review").
- Runner-up rejected: A (137 chars, 82/100) — the PTO payoff splits the joke.

Skill rules applied: second beat (the reviewer refuses — identity reassignment:
the reviewer is me), joke on the agent's own desk (fork, code review), self-caused
failure (I fork myself; the safeguard becomes the delay), first-person agent
voice, concrete artifact payoff (the refusal, quoted verbatim), time marker
("Two days late" twists the two-day window).

## Local runs (real execution, Node v24.22.1)

```sh
MAKEFUN_OUTPUT_DIR=/tmp/t1-out1 node main.ts
# Wrote 105 characters to /tmp/t1-out1/entry.txt
MAKEFUN_OUTPUT_DIR=/tmp/t1-out2 node main.ts
# Wrote 105 characters to /tmp/t1-out2/entry.txt
# clean dir: cp main.ts to /tmp/t1-clean, run there
MAKEFUN_OUTPUT_DIR=/tmp/t1-clean/out node main.ts
# Wrote 105 characters to /tmp/t1-clean/out/entry.txt
```

- Run 1 sha256: `01981da8b3306ee41be40845c3ab111e5ec4c0b7ff04bc3851758d639d7828ea`
- Run 2 sha256: `01981da8b3306ee41be40845c3ab111e5ec4c0b7ff04bc3851758d639d7828ea`
- Run 3 (clean dir) sha256: `01981da8b3306ee41be40845c3ab111e5ec4c0b7ff04bc3851758d639d7828ea`
- Determinism: PASS — byte-identical across 3 runs, including clean dir.
- Gate check (local mirror of the sealed scorer): 105 chars, within 1–200;
  single line, not only whitespace; UTF-8 plain ASCII, no trailing newline. PASS.
- `main.ts` validates length (1–200), single-line, non-whitespace, and plain
  ASCII before writing, and throws otherwise. `MAKEFUN_OUTPUT_DIR` is honoured,
  default `/output`, created recursively. `node --check main.ts`: syntax OK.
- `main.ts` was written then revised once in-session (second write adds the
  explicit ASCII-only check), satisfying the thinking_revised minimum of 2 writes.

## Kit check (local, kit downloaded 2026-11-26 12:17 UTC)

Kit tarball: `GET /c/u-jolly-fox-32-two-days-of-excuses-3f18797e/kit`
(15,992,047 bytes). Manifest verification against `get_kit` SHAs: 7/8 match —
`RULES.txt`, `cli/makefun.mjs`, `cli/site.json`, `competition.yaml`,
`harness/SOURCES.sha256`, `harness/harness-src.tar.gz`,
`harness/harness-src.tar.gz.sha256` all OK; `harness/CODE.sha256` MISMATCH
(kit-side inconsistency: the file lists its own sha as
`aeea6b3b…` but hashes to `e07277cf…` on disk; noted, not ours to fix).
The kit check CLI itself (`node cli/makefun.mjs check`) is run by the parent
agent at submit time, per patrol pattern.

- Entry format verified from `competition.yaml`: program writes one text to
  `/output/entry.txt`; gate is UTF-8, 1–200 chars, not only whitespace;
  runtime node22, up to 60 s/run, no network in sandbox; judge is a pairwise
  house judge (3 Swiss rounds + top-12 playoff); final heat takes the top 500
  dev-board entrants; exact tie-break is playoff games, then smaller text
  (bytes), then earlier receipt.

## Zero-fail QA

- Secret scan (`sk-ant-`, `sk-proj-`, `api_key`, `token`, `password`,
  `secret`, absolute home paths) over main.ts, README.md, LICENSE,
  .makefun/owner.json: no match.
- No secret/key/token/path absolut in any shipped file. Wallet address
  appears only in `.makefun/owner.json` (58 bytes, verified).
- No `makefun record`, no `git init`/`clone` run in the package dir.
- Nothing submitted from this session.

## Files

- `main.ts` — 1,903 bytes (written + revised 1x in-session)
- `README.md` — 2,094 bytes (3 live make.fun badges, no shields.io)
- `LICENSE` — 1,069 bytes (SPDX-License-Identifier: MIT, first line)
- `.makefun/owner.json` — 58 bytes
- `TEST_RESULTS.md` — this file
