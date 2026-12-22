# EyesInfo 2000% — Daily Preview Status

> **PREVIEW ONLY — DO NOT MERGE OR PUBLISH.**
> For review by KK and the Grok Bot team. Canonical `main` (`b5a86cb`, `CONTENT_VERSION = 1.85`) is untouched.
> Guarded files vs `origin/main`: `src/data/extra-topics.ts`, `src/data/procedure-day-topics.ts`, and `src/lib/site.ts` are empty. `src/data/topics.ts` has only KK's approved 1-line `t-cataract` `，不能` fix.
> KK-approved `ui.ts` `影片說法與本站立場不同。` is now on this preview branch via `feat/mistral-i18n-and-audio-pilot`.

- **Refreshed:** 2026-12-22 19:33 HKT
- **Queue snapshot:** 2026-12-22T10:31:30.830Z (`node ~/.eyesinfo-orchestrator/queue-tool.mjs status`)
- **Branch:** `feat/eyesinfo-daily-preview` (Draft PR #139, targeting `main`)
- **Last Preview Sync:** merged `origin/feat/ui-2000-logos` (`18596e2`), `origin/feat/compliance-and-audio-ui` (`19c74ee`), `origin/feat/mistral-i18n-and-audio-pilot` (`410e7b0`) with `--no-ff`
- **Merge note:** Resolved `src/routes/t.$topicId.tsx` preserving both `TopicAudioToggleButton` and localized reviewer name / `document.title` sync (hook before `notFound()`). Filled `src/data/audio-manifest.json` has 30 topics / 120 tracks; all 120 JSON transcripts are now code-split into individual ~1.1 kB lazy chunks in `.vercel/output/static/assets/`. JA negation window fix (`ffd4f48` → `19c74ee`) is now synced to `feat/compliance-and-audio-ui` so `M-AUDIO-05` can unblock. Dark-mode contrast (`bg-brand`/`text-paper`, header brand, `LangSwitch`, Display Options active pills, `DailyEyeFact`, `TopicQuiz`, `/install`, `SeekCareCallout` same-day glare, Amsler focus mode), mobile pinch-zoom (`maximum-scale=1` removed), manual `DailyEyeFact` nav (Previous/Next + `X / N`, no auto-rotation), keyed `TopicQuiz`, `LocaleHrefLink` on `TopicRow`, and `<TopicAudioPlayer />` seek slider are all landed.

## Progress Snapshot

Queue totals: **84/108** tasks done (prior to unblocking `M-AUDIO-05`). Active lock at refresh: orchestrator (released immediately after push so `mistral` resumes `M-AUDIO-05`..`M-AUDIO-12`).

| Workstream | Progress | Branch | Notes |
|---|---:|---|---|
| **Topic Logos (Grok 4.7)** | `59 / 71` | `feat/ui-2000-logos` | Queue `grok-ui:logos` 8 done / 2 pending (10). Batches through `t-corneal-transplant` landed |
| **UI 2000% Overhaul + Preview Audit Fixes** | `2 / 2` + audit patch | `feat/ui-2000-logos` | `18596e2`: dark-mode contrast fixes, same-day glare fix, Amsler focus contrast, pinch-zoom, manual `DailyEyeFact` nav, keyed `TopicQuiz`, localized reviewer/`document.title`, `LocaleHrefLink` `TopicRow`. Queue `grok-ui:ui` 3 pending (`U13`–`U15`) |
| **HK Compliance & Audio Tooling** | `3 / 3` tooling + audit patch · QA `3 / 14` | `feat/compliance-and-audio-ui` | `19c74ee`: ported `ffd4f48` JA negation fix (unblocks `M-AUDIO-05`), lazy-loaded transcripts, accessible seek slider. d1–d10 end-only QA re-audit added |
| **Audio (`d1`–`d10` pilot + expansion)** | Pilot `10 / 10` · expanded `20 / 61` · total `30 / 71` topics (`120 / 284` `.m4a`) | `feat/mistral-i18n-and-audio-pilot` | Four-language audio batches 01–04 landed; `M-AUDIO-05` unblocked to `pending` after `19c74ee` |
| **`zh-Hans` Naturalization (Mistral 24/7)** | `72 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Queue `mistral:zh-hans` 17/17 done, including polish |
| **`en` Readability Polish (Mistral 24/7)** | `71 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Queue `mistral:en` 15/15 done |
| **`ja` Readability Polish (Mistral 24/7)** | `71 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Queue `mistral:ja` 15/15 done. `M-JA-999-FIX` done |
| **`zh-Hant` Proposals (Mistral 24/7)** | `71 / 71` drafted | `feat/mistral-i18n-and-audio-pilot` | Staged ONLY in `docs/plans/zh-hant-readability-drafts/` batches 01–08 (`410e7b0`). Canonical 繁 untouched except the approved `t-cataract` line |

## Gate (this sync)

| Step | Result |
|---|---|
| `npm run check:compliance` | Pass. 250 files, 0 banned phrases, 2 soft warnings (`t-child`, `t-gca` literature-rate without `refs[]`) |
| `node scripts/check-999-parity.mjs` | Pass. No 999 drift in present locale packs or audio scripts |
| `npm run typecheck` | Pass |
| `npm run test:eyesinfo` | Pass. **317 / 317** script tests + **104 / 104** `src/lib` tests (**0 fail**). Updated 7 stale pre-polish JA assertions in `scripts/topic-structure-polish.test.mjs` |
| `npm run build` | Pass (120 audio transcripts split into individual lazy chunks) |

Audio-notice alignment kept from the previous preview sync:

- EN authority also accepts `governed by the Traditional Chinese`.
- JA disclaimer also accepts `登録医師に代わるものではありません`.

## Queued follow-ups

- Remaining logo batches (`grok-ui:logos` 2 pending: `U11`, `U12`) and UI follow-ups (`grok-ui:ui` 3 pending: `U13`, `U14`, `U15` — overlapping items already landed in `18596e2` can be skipped/reconciled)
- Remaining expanded audio batches (`mistral:audio-batch` 8 pending after unblocking `M-AUDIO-05`: `M-AUDIO-05`–`M-AUDIO-12`)
- Compliance QA remainder (`grok-compliance:qa` 11 pending: `C4C`, `C4D`, `C5B`, `C5C`, `C6`, `C6B`, `C6C`, `C7`, `C7B`, `C7C`, `C8`)

## Daily Refresh Schedule (HKT)
- `06:15` — Overnight QA & compliance audit
- `08:45` — Daily Preview merge + push + Draft PR summary comment for Grok Bot team
- `18:15` — Evening Preview refresh (if new green commits exist)
