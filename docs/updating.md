# Monthly Content Refresh Procedure

Run this checklist once a month (or ask a coding session in this repo to "run the monthly refresh per `docs/updating.md`").

## 1. Find stale method files

Check every file in `src/data/methods/*.yaml` whose `lastChecked` (or `status.checked`) is older than 1 month.

## 2. Verify clinical and regulatory updates

For each stale method (starting with `medication`, `surgery`, and `endoscopic-device`):

1. **Regulatory status (`status.fda` and `status.ema`)**: Check official FDA and EMA announcements for new approvals, label expansions (such as new ages or heart/kidney indications), safety alerts, or withdrawals. Update `status.checked` to `YYYY-MM`.
2. **New trial results (`effect`, `research`)**: Check recent phase 3 trials or major meta-analyses. Add significant studies to `research` with a verified `https://` source link and update `effect` if needed.
3. **Safety and condition rules (`safety`, `conditions`, `cautions`, `sideEffects`)**: Check for new boxed warnings, contraindications, or guideline updates (ADA, NICE, AAP, Endocrine Society, ASMBS). Keep every rule sourced, and rate unclear evidence `careful`, never `best`. Never include drug doses.
4. **Approximate prices (`price`)**: Update USD ranges and `drivers` if new generics, self-pay programs, or list price changes appear.

## 3. Add newly emerging methods

Search for newly filed, late-stage (Phase 3), or newly approved weight-loss drugs, devices, or procedures. Add a new YAML file per method following `src/lib/schema.ts` and `docs/safety-rubric.md`, and set `isNew: true` for recent additions (and `isNew: false` once a method is well established).

Update the homepage "What's new this month" summary in `src/pages/index.astro` if new highlights changed.

## 4. Validate, build, and review

Run tests and build locally:

```bash
npm test
npm run build
```

(On filesystems without symlink support where `node_modules/.bin` is absent, run `node node_modules/vitest/vitest.mjs run` and `node node_modules/astro/bin/astro.mjs build && node node_modules/pagefind/lib/runner/bin.cjs --site dist`.)

Review `git diff` carefully—especially all safety scores, condition fits, and `kids` rules—before committing and pushing to `main`.
