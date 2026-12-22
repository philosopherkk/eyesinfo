# EyesInfo 2000% — Daily Preview Status

> **PREVIEW ONLY — DO NOT MERGE OR PUBLISH.**
> For review by KK and the Grok Bot team. Canonical `main` (`b5a86cb`, `CONTENT_VERSION = 1.85`) is untouched.
> Guarded files vs `origin/main`: `src/data/extra-topics.ts`, `src/data/procedure-day-topics.ts`, and `src/lib/site.ts` are empty. `src/data/topics.ts` has only KK's approved 1-line `t-cataract` `，不能` fix.
> KK-approved `ui.ts` `影片說法與本站立場不同。` is now on this preview branch via `feat/mistral-i18n-and-audio-pilot`.

- **Refreshed:** 2026-12-22 18:19 HKT
- **Queue snapshot:** 2026-12-22T10:12:08.373Z (`node ~/.eyesinfo-orchestrator/queue-tool.mjs status`)
- **Branch:** `feat/eyesinfo-daily-preview` (Draft PR #139, targeting `main`)
- **Last Preview Sync:** merged `origin/feat/compliance-and-audio-ui` (`f67381f`), `origin/feat/mistral-i18n-and-audio-pilot` (`f0e26f1`), `origin/feat/ui-2000-logos` (`261bb44`) with `--no-ff`
- **Merge note:** `package.json` kept both `topic-audio.test.ts` and `myth-facts.test.ts`, and added `test:eyesinfo` (also including `myth-facts.test.ts`). Filled `src/data/audio-manifest.json` now has 30 topics / 120 tracks. JA negation window in `scripts/check-mchk-compliance.mjs` was widened so `保証すること…行いません` disclaimers are treated as negated.

## Progress Snapshot

Queue totals: **82/108** tasks done. Active lock at snapshot: EyesInfo Local = mistral.

| Workstream | Progress | Branch | Notes |
|---|---:|---|---|
| **Topic Logos (Grok 4.7)** | `59 / 71` | `feat/ui-2000-logos` | Queue `grok-ui:logos` 8 done / 2 pending (10). Batches through `t-corneal-transplant` landed in this sync |
| **UI 2000% Overhaul (Grok 4.7)** | `2 / 2` | `feat/ui-2000-logos` | Queue `grok-ui:ui` 2 done / 3 pending |
| **HK Compliance & Audio Tooling (Grok 4.7)** | `3 / 3` tooling · QA `3 / 14` | `feat/compliance-and-audio-ui` | `C1B` landed: body/audio 999 split, TTS hygiene, `test:eyesinfo`, approved `t-cataract` fix. d1–d10 end-only QA re-audit added |
| **Audio (`d1`–`d10` pilot + expansion)** | Pilot `10 / 10` · expanded `20 / 61` · total `30 / 71` topics (`120 / 284` `.m4a`) | `feat/mistral-i18n-and-audio-pilot` | Queue: pilot clean=done. Four-language audio batches 01–04 landed |
| **`zh-Hans` Naturalization (Mistral 24/7)** | `72 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Queue `mistral:zh-hans` 17/17 done, including polish |
| **`en` Readability Polish (Mistral 24/7)** | `71 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Queue `mistral:en` 15/15 done |
| **`ja` Readability Polish (Mistral 24/7)** | `71 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Queue `mistral:ja` 15/15 done. `M-JA-999-FIX` done |
| **`zh-Hant` Proposals (Mistral 24/7)** | `54 / 71` drafted | `feat/mistral-i18n-and-audio-pilot` | Staged ONLY in `docs/plans/zh-hant-readability-drafts/` batches 01–06. Canonical 繁 untouched except the approved `t-cataract` line |

## Gate (this sync)

| Step | Result |
|---|---|
| `npm run check:compliance` | Pass. 250 files, 0 banned phrases, 2 soft warnings (`t-child`, `t-gca` literature-rate without `refs[]`) |
| `npm run typecheck` | Pass |
| `npm run build` | Pass |
| `npm run test:eyesinfo` | 314 pass / 2 fail. `scripts/topic-structure-polish.test.mjs` still asserts pre-polish JA Exact strings (`なぜ「点しても点しても」楽にならないのか`, `多焦点が不適な状況`) |
| `node scripts/check-999-parity.mjs` | Pass. No 999 drift in present locale packs or audio scripts |

Audio-notice alignment kept from the previous preview sync:

- EN authority also accepts `governed by the Traditional Chinese`.
- JA disclaimer also accepts `登録医師に代わるものではありません`.

## Queued follow-ups

- Remaining logo batches (`grok-ui:logos` 2 pending) and UI follow-ups (`grok-ui:ui` 3 pending)
- Remaining expanded audio batches (`mistral:audio-batch` 7 pending / 1 blocked)
- Remaining `zh-Hant` staged drafts (`mistral:zh-hant-drafts` 1 in progress / 1 pending)
- Compliance QA remainder (`grok-compliance:qa` 11 pending)
- Refresh `topic-structure-polish.test.mjs` JA Exact assertions after readability polish

## Daily Refresh Schedule (HKT)
- `06:15` — Overnight QA & compliance audit
- `08:45` — Daily Preview merge + push + Draft PR summary comment for Grok Bot team
- `18:15` — Evening Preview refresh (if new green commits exist)
