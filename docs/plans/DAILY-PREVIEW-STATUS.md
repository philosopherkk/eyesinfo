# EyesInfo 2000% — Daily Preview Status

> **PREVIEW ONLY — DO NOT MERGE OR PUBLISH.**
> For review by KK and the Grok Bot team. This integrator did not touch `main`.
> `origin/main` is `d8009e3` (`CONTENT_VERSION = 1.9`) after KK merged PR #139, then PR #143 and PR #144.
> Guarded files on this preview HEAD vs `origin/main`: `src/data/extra-topics.ts`, `src/data/procedure-day-topics.ts`, `src/lib/site.ts`, `src/data/topics.ts`, and `src/i18n/ui.ts` are empty (two-dot and three-dot). KK-approved `ui.ts` `影片說法與本站立場不同。` remains 7/7. `t-cataract` keeps `不能把飛秒寫成「標準升級」`.

- **Refreshed:** 2026-12-26 08:47 HKT
- **Queue snapshot:** 2026-12-23T02:44:55.953Z (`node ~/.eyesinfo-orchestrator/queue-tool.mjs status`)
- **Branch:** `feat/eyesinfo-daily-preview` (PR #139, **already merged** by KK at 2026-12-23 13:23 HKT; this run did not merge or mark it ready)
- **HEAD:** `e7098f7` — 2 docs commits ahead of merge-base `cf1e208`; preview is 6 commits behind current `main` (`d8009e3`)
- **Last Preview Sync:** no new workstream commits ahead of HEAD. Tips unchanged: `origin/feat/ui-2000-logos` (`0fdfe21`), `origin/feat/compliance-and-audio-ui` (`eebb5ba`), `origin/feat/mistral-i18n-and-audio-pilot` (`049ea6a`)
- **Merge note:** Nothing merged this run. Three-dot canonical diffs on all three workstream tips vs `origin/main` are empty. Two-dot diffs vs current `main` only show those tips lagging later `main` commits (PR #139 / #143 / #144), including older `CONTENT_VERSION = 1.85` and, on `ui-2000-logos` / `mistral-i18n-and-audio-pilot`, the pre-approval `t-cataract` wording. Those lags are not new unauthorized 繁 edits. Filled `src/data/audio-manifest.json` still has 71 topics / 284 tracks.

## Progress Snapshot

Queue totals: **108/108** tasks done. Active locks at refresh: free.

| Workstream | Progress | Branch | Notes |
|---|---:|---|---|
| **Topic Logos (Grok 4.7)** | `71 / 71` | `feat/ui-2000-logos` | Queue `grok-ui:logos` 10/10 done. Tip `0fdfe21` already in this preview HEAD |
| **UI 2000% Overhaul + Preview Audit Fixes** | `5 / 5` | `feat/ui-2000-logos` | Queue `grok-ui:ui` 5/5 done |
| **HK Compliance & Audio Tooling** | `3 / 3` tooling · QA `14 / 14` | `feat/compliance-and-audio-ui` | Queue `grok-compliance:qa` 14/14 done. Tip `eebb5ba` already in this preview HEAD |
| **Audio (`d1`–`d10` pilot + expansion)** | Pilot `10 / 10` · expanded `61 / 61` · total `71 / 71` topics (`284 / 284` `.m4a`) | `feat/mistral-i18n-and-audio-pilot` | Queue `mistral:audio-batch` 12/12 done. Tip `049ea6a` already in this preview HEAD |
| **`zh-Hans` Naturalization (Mistral 24/7)** | `72 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Queue `mistral:zh-hans` 17/17 done |
| **`en` Readability Polish (Mistral 24/7)** | `71 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Queue `mistral:en` 15/15 done |
| **`ja` Readability Polish (Mistral 24/7)** | `71 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Queue `mistral:ja` 15/15 done. `M-JA-999-FIX` done |
| **`zh-Hant` Proposals (Mistral 24/7)** | `71 / 71` drafted | `feat/mistral-i18n-and-audio-pilot` | Staged ONLY in `docs/plans/zh-hant-readability-drafts/`. Canonical 繁 on this HEAD matches `origin/main` |

## Gate (this sync)

| Step | Result |
|---|---|
| `npm run check:compliance` | Pass. 416 files, 0 banned phrases, 2 soft warnings (`t-child`, `t-gca` literature-rate without `refs[]`) |
| `node scripts/check-999-parity.mjs` | Pass. No 999 drift in present locale packs or audio scripts. No Mistral `topics-ja.ts` d6/d7 999 drift |
| `npm run typecheck` | Pass |
| `npm run test:eyesinfo` | Pass. **319 / 319** script tests + **97 / 97** `src/lib` tests (**0 fail**) |
| `npm run build` | Pass |

Audio-notice alignment kept from the previous preview sync:

- EN authority also accepts `governed by the Traditional Chinese`.
- JA disclaimer also accepts `登録医師に代わるものではありません`.

## Queued follow-ups

- None in the orchestrator queue (`108/108` done).
- This preview branch still lags `origin/main` by the post-merge PR #143 / #144 commits. This run did not fast-forward or merge `main`.

## Daily Refresh Schedule (HKT)
- `06:15` — Overnight QA & compliance audit
- `08:45` — Daily Preview merge + push + Draft PR summary comment for Grok Bot team
- `18:15` — Evening Preview refresh (if new green commits exist)
