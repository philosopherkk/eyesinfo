# EyesInfo 2000% — Daily Preview Status

> **PREVIEW ONLY — DO NOT MERGE OR PUBLISH.**
> For review by KK and the Grok Bot team. Canonical `main` (`b5a86cb`, `CONTENT_VERSION = 1.85`) is untouched.
> Guarded files vs `origin/main` are empty: `src/data/topics.ts`, `src/data/extra-topics.ts`, `src/data/procedure-day-topics.ts`, `src/lib/site.ts`.

- **Refreshed:** 2026-12-22 08:45 HKT
- **Queue snapshot:** 2026-12-22T00:43:32.631Z (`node ~/.eyesinfo-orchestrator/queue-tool.mjs status`)
- **Branch:** `feat/eyesinfo-daily-preview` (Draft PR #139, targeting `main`)
- **Last Preview Sync:** merged `origin/feat/ui-2000-logos` (`3e0bf29`), `origin/feat/compliance-and-audio-ui` (`2b9df73`), `origin/feat/mistral-i18n-and-audio-pilot` (`a550983`) with `--no-ff`
- **Merge note:** `src/routes/t.$topicId.tsx` auto-merged (topic logo + audio player). `src/data/audio-manifest.json` add/add kept the filled d1–d10 tracks over the empty stub.

## Progress Snapshot

Queue totals: **40/78** tasks done. Active lock at snapshot: EyesInfo Local = mistral.

| Workstream | Progress | Branch | Notes |
|---|---:|---|---|
| **Topic Logos (Grok 4.7)** | `17 / 71` | `feat/ui-2000-logos` | Queue `grok-ui:logos` 2 done / 8 pending (10) |
| **UI 2000% Overhaul (Grok 4.7)** | `2 / 2` | `feat/ui-2000-logos` | Queue `grok-ui:ui` done |
| **HK Compliance & Audio Tooling (Grok 4.7)** | `3 / 3` tooling · QA `1 / 5` | `feat/compliance-and-audio-ui` | Scanner, TTS script, and `<TopicAudioPlayer />` done. `grok-compliance:qa` 1 done / 4 pending |
| **Audio Pilot (`d1`–`d10`, Mistral + TTS)** | `10 / 10` scripts · `40 / 40` `.m4a` | `feat/mistral-i18n-and-audio-pilot` | Remaining 61 topics locked at `awaiting_pilot_approval` |
| **`zh-Hans` Naturalization (Mistral 24/7)** | `71 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Replaces raw OpenCC Cantonese conversions |
| **`en` Readability Polish (Mistral 24/7)** | `65 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Queue `mistral:en` 13 done / 1 in progress / 1 pending |
| **`ja` Readability Polish (Mistral 24/7)** | `0 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Queue `mistral:ja` 0 done / 15 pending |
| **`zh-Hant` Proposals (Mistral 24/7)** | `0 / 71` drafted | `feat/mistral-i18n-and-audio-pilot` | Staged ONLY in `docs/plans/zh-hant-readability-drafts/`. Canonical 繁 untouched |

## Gate (this sync)

| Step | Result |
|---|---|
| `npm run check:compliance` | Pass. 164 files, 0 banned phrases, 2 soft warnings (`t-child`, `t-gca` literature-rate without `refs[]`) |
| `npm run typecheck` | Pass |
| `npm run build` | Pass |
| `npm test` | 13 failures, all pre-existing on the Day 0 commit: missing `.grok/app-env.json` and `.grok/skills/og/*`, plus grok.me title-fallback tests that read the live 護眼學堂 title. EN exact-phrase locks were updated to the polished wording and those two tests pass |
| `npm run lint` | Fail, 1261 errors. Almost all are vendored `public/**/three*.js` already present at `6e621b4`. Merged app sources were not in the error file list |

Audio-notice alignment for this merge (scanner left able to accept the audited spoken lines, so transcripts stay matched to the existing `.m4a` files):

- EN authority also accepts `governed by the Traditional Chinese`.
- JA disclaimer also accepts `登録医師に代わるものではありません`.

## Daily Refresh Schedule (HKT)
- `06:15` — Overnight QA & compliance audit
- `08:45` — Daily Preview merge + push + Draft PR summary comment for Grok Bot team
- `18:15` — Evening Preview refresh (if new green commits exist)
