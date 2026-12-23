# EyesInfo 2000% — Daily Preview Status

> **PREVIEW ONLY — DO NOT MERGE OR PUBLISH.**
> For review by KK and the Grok Bot team. Canonical `main` (`b5a86cb`, `CONTENT_VERSION = 1.85`) is untouched.
> Guarded files vs `origin/main`: `src/data/extra-topics.ts`, `src/data/procedure-day-topics.ts`, and `src/lib/site.ts` are empty. `src/data/topics.ts` has only KK's approved 1-line `t-cataract` `，不能` fix.
> KK-approved `ui.ts` `影片說法與本站立場不同。` remains on this preview branch via `feat/mistral-i18n-and-audio-pilot`.

- **Refreshed:** 2026-12-23 08:48 HKT
- **Queue snapshot:** 2026-12-23T00:36:29.126Z (`node ~/.eyesinfo-orchestrator/queue-tool.mjs status`)
- **Branch:** `feat/eyesinfo-daily-preview` (Draft PR #139, targeting `main`)
- **Last Preview Sync:** merged `origin/feat/ui-2000-logos` (`0fdfe21`), `origin/feat/compliance-and-audio-ui` (`be8341a`), `origin/feat/mistral-i18n-and-audio-pilot` (`a5d5bae`) with `--no-ff`
- **Merge note:** Resolved `package.json` so `test` / `test:eyesinfo` keep `topic-audio.test.ts` and add `search-rank.test.ts`. Resolved `src/routes/t.$topicId.tsx` keeping both `TopicAudioToggleButton` and the new print action. Filled `src/data/audio-manifest.json` now has 60 topics / 240 tracks. Logo batches 8–9 complete the 71/71 topic-logo set. UI `U13`–`U15` landed: TopicQuiz / home search / myth-TOC-print UX, 26px font presets and header A-/A+, forgiving TC/SC search with keyPoint/heading index. Compliance added EN readability QA 1–15 and expanded-audio QA for batches 01–06. Audio batches `M-AUDIO-05`–`M-AUDIO-10` landed.

## Progress Snapshot

Queue totals: **97/108** tasks done. Active lock at refresh: `mistral` (11.3m) on `M-AUDIO-11`.

| Workstream | Progress | Branch | Notes |
|---|---:|---|---|
| **Topic Logos (Grok 4.7)** | `71 / 71` | `feat/ui-2000-logos` | Queue `grok-ui:logos` 10/10 done. Batches 8–9 (`93cfa4c`, `425b299`) complete the set |
| **UI 2000% Overhaul + Preview Audit Fixes** | `5 / 5` | `feat/ui-2000-logos` | `0fdfe21`: `U13`–`U15` landed (quiz/search/print UX, accessibility font presets, forgiving TC/SC search, Saved actions) |
| **HK Compliance & Audio Tooling** | `3 / 3` tooling · QA `5 / 14` | `feat/compliance-and-audio-ui` | `be8341a`: EN readability QA 1–15 and expanded audio batches 01–06 QA audit |
| **Audio (`d1`–`d10` pilot + expansion)** | Pilot `10 / 10` · expanded `50 / 61` · total `60 / 71` topics (`240 / 284` `.m4a`) | `feat/mistral-i18n-and-audio-pilot` | Four-language audio batches 01–10 landed; `M-AUDIO-11` in progress, `M-AUDIO-12` pending |
| **`zh-Hans` Naturalization (Mistral 24/7)** | `72 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Queue `mistral:zh-hans` 17/17 done, including polish |
| **`en` Readability Polish (Mistral 24/7)** | `71 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Queue `mistral:en` 15/15 done |
| **`ja` Readability Polish (Mistral 24/7)** | `71 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Queue `mistral:ja` 15/15 done. `M-JA-999-FIX` done |
| **`zh-Hant` Proposals (Mistral 24/7)** | `71 / 71` drafted | `feat/mistral-i18n-and-audio-pilot` | Staged ONLY in `docs/plans/zh-hant-readability-drafts/` batches 01–08. Canonical 繁 untouched except the approved `t-cataract` line |

## Gate (this sync)

| Step | Result |
|---|---|
| `npm run check:compliance` | Pass. 372 files, 0 banned phrases, 2 soft warnings (`t-child`, `t-gca` literature-rate without `refs[]`) |
| `node scripts/check-999-parity.mjs` | Pass. No 999 drift in present locale packs or audio scripts |
| `npm run typecheck` | Pass |
| `npm run test:eyesinfo` | Pass. **317 / 317** script tests + **112 / 112** `src/lib` tests (**0 fail**), including new `search-rank.test.ts` |
| `npm run build` | Pass (240 audio transcripts split into individual lazy chunks) |

Audio-notice alignment kept from the previous preview sync:

- EN authority also accepts `governed by the Traditional Chinese`.
- JA disclaimer also accepts `登録医師に代わるものではありません`.

## Queued follow-ups

- Remaining expanded audio batches (`mistral:audio-batch`: `M-AUDIO-11` in progress, `M-AUDIO-12` pending)
- Compliance QA remainder (`grok-compliance:qa` 9 pending: `C4D`, `C5B`, `C5C`, `C6B`, `C6C`, `C7`, `C7B`, `C7C`, `C8`)

## Daily Refresh Schedule (HKT)
- `06:15` — Overnight QA & compliance audit
- `08:45` — Daily Preview merge + push + Draft PR summary comment for Grok Bot team
- `18:15` — Evening Preview refresh (if new green commits exist)
