# EyesInfo 2000% — Daily Preview Status

> **PREVIEW ONLY — DO NOT MERGE OR PUBLISH.**
> For review by KK and the Grok Bot team. Canonical `main` (`b5a86cb`, `CONTENT_VERSION = 1.85`) is untouched.
> Guarded files vs `origin/main` are empty: `src/data/topics.ts`, `src/data/extra-topics.ts`, `src/data/procedure-day-topics.ts`, `src/lib/site.ts`.
> KK-approved 繁 edits still queued (not yet on any workstream): `t-cataract` `，不能` (`C1B`) and `ui.ts` `影片說法與本站立場不同。` (`M-HANS-POLISH-FIX`).

- **Refreshed:** 2026-12-22 11:50 HKT
- **Queue snapshot:** 2026-12-22T03:49:25.144Z (`node ~/.eyesinfo-orchestrator/queue-tool.mjs status`)
- **Branch:** `feat/eyesinfo-daily-preview` (Draft PR #139, targeting `main`)
- **Last Preview Sync:** merged `origin/feat/ui-2000-logos` (`9662f44`), `origin/feat/compliance-and-audio-ui` (`68d0411`), `origin/feat/mistral-i18n-and-audio-pilot` (`b564c09`) with `--no-ff`
- **Merge note:** PR #140 myth-card, 999-parity, and audio-resync fixes are now on this preview branch. `package.json` kept both `topic-audio.test.ts` and `myth-facts.test.ts`. Compliance test kept the audited EN/JA notice cases plus the trailing-reminder case. `scripts/audio-script-review.test.mjs` kept the compliance skip-safe / JA-notice version. Filled `src/data/audio-manifest.json` (d1–d10, 40 tracks) was preserved.

## Progress Snapshot

Queue totals: **53/92** tasks done. Active lock at snapshot: EyesInfo Local = mistral.

| Workstream | Progress | Branch | Notes |
|---|---:|---|---|
| **Topic Logos (Grok 4.7)** | `31 / 71` | `feat/ui-2000-logos` | Queue `grok-ui:logos` 4 done / 6 pending (10). `U5` and `U6` landed in this sync |
| **UI 2000% Overhaul (Grok 4.7)** | `2 / 2` | `feat/ui-2000-logos` | Queue `grok-ui:ui` 2 done / 1 pending (`U13`) |
| **HK Compliance & Audio Tooling (Grok 4.7)** | `3 / 3` tooling · QA `2 / 12` | `feat/compliance-and-audio-ui` | Scanner now includes standalone `check-999-parity.mjs`. `C1B` still in progress |
| **Audio Pilot (`d1`–`d10`, Mistral + TTS)** | `10 / 10` scripts · `40 / 40` `.m4a` | `feat/mistral-i18n-and-audio-pilot` | Remaining 61 topics locked at `awaiting_pilot_approval`. TTS clean queued as `M-AUDIO-PILOT-TTS-CLEAN` |
| **`zh-Hans` Naturalization (Mistral 24/7)** | `71 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Follow-up polish queued as `M-HANS-POLISH-FIX` |
| **`en` Readability Polish (Mistral 24/7)** | `71 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Queue `mistral:en` 15/15 done |
| **`ja` Readability Polish (Mistral 24/7)** | `30 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Queue `mistral:ja` 6 done / 1 in progress / 8 pending. `M-JA-06` done; `M-JA-999-FIX` pending |
| **`zh-Hant` Proposals (Mistral 24/7)** | `0 / 71` drafted | `feat/mistral-i18n-and-audio-pilot` | Staged ONLY in `docs/plans/zh-hant-readability-drafts/`. Canonical 繁 untouched |

## Gate (this sync)

| Step | Result |
|---|---|
| `npm run check:compliance` | Pass. 166 files, 0 banned phrases, 2 soft warnings (`t-child`, `t-gca` literature-rate without `refs[]`) |
| `npm run typecheck` | Pass |
| `npm run build` | Pass |
| `npm run test:eyesinfo` | Not present yet (`C1B` still in progress) |
| `node scripts/check-999-parity.mjs` | Standalone report: 10 drifts. JA `d6`/`d7` inject 999 (`M-JA-999-FIX`). Also EN/JA/zh-Hans `t-early`/`t-rd` and EN/zh-Hans `d8` drop 999. Compliance gate itself still passed |

Audio-notice alignment kept from the previous preview sync:

- EN authority also accepts `governed by the Traditional Chinese`.
- JA disclaimer also accepts `登録医師に代わるものではありません`.

## Queued follow-ups

- `M-JA-999-FIX` — remove injected 999 clauses on JA `d6`/`d7` and verify parity
- `M-HANS-POLISH-FIX` — zh-Hans polish, including KK-approved `ui.ts` Exact-jargon replacement
- `M-AUDIO-PILOT-TTS-CLEAN` — clean 40 pilot scripts and resynth `.m4a`
- `C1B` — split body/audio 999 parity, TTS hygiene gates, `test:eyesinfo`, approved `t-cataract` fix
- `U5`–`U13` — remaining logo batches and TopicQuiz / audio-guide badges (`U5` and `U6` logos landed this sync)

## Daily Refresh Schedule (HKT)
- `06:15` — Overnight QA & compliance audit
- `08:45` — Daily Preview merge + push + Draft PR summary comment for Grok Bot team
- `18:15` — Evening Preview refresh (if new green commits exist)
