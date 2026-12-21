# EyesInfo 2000% — Daily Preview Status

> **PREVIEW ONLY — DO NOT MERGE OR PUBLISH.**
> For review by KK and the Grok Bot team. Canonical `main` (`b5a86cb`, `CONTENT_VERSION = 1.85`) is untouched.

- **Initialized:** 2026-12-21 HKT
- **Branch:** `feat/eyesinfo-daily-preview` (Draft PR targeting `main`)
- **Last Preview Sync:** Initial bootstrap (Day 0)

## Progress Snapshot

| Workstream | Progress | Branch | Notes |
|---|---:|---|---|
| **Topic Logos (Grok 4.7)** | `0 / 71` | `feat/ui-2000-logos` | Queued: `U1`–`U12` (first batch `d1`–`d10` + `<TopicLogo />` arch) |
| **UI 2000% Overhaul (Grok 4.7)** | `0 / 2` | `feat/ui-2000-logos` | Queued: `U2` Home hero + Daily Eye Fact, `U3` Reading aids + quiz |
| **HK Compliance & Audio Tooling (Grok 4.7)** | `0 / 3` | `feat/compliance-and-audio-ui` | Queued: `C1` scanner, `C2` TTS script, `C3` `<TopicAudioPlayer />` |
| **Audio Pilot (`d1`–`d10`, Mistral + TTS)** | `0 / 10` scripts · `0 / 40` `.m4a` | `feat/mistral-i18n-and-audio-pilot` | Remaining 61 topics locked at `awaiting_pilot_approval` |
| **`zh-Hans` Naturalization (Mistral 24/7)** | `0 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Replaces raw OpenCC Cantonese conversions |
| **`en` Readability Polish (Mistral 24/7)** | `0 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Plain British/HK patient English |
| **`ja` Readability Polish (Mistral 24/7)** | `0 / 71` topics | `feat/mistral-i18n-and-audio-pilot` | Unified polite `です・ます` medical Japanese |
| **`zh-Hant` Proposals (Mistral 24/7)** | `0 / 71` drafted | `feat/mistral-i18n-and-audio-pilot` | Staged ONLY in `docs/plans/zh-hant-readability-drafts/` |

## Daily Refresh Schedule (HKT)
- `06:15` — Overnight QA & compliance audit
- `08:45` — Daily Preview merge + push + Draft PR summary comment for Grok Bot team
- `18:15` — Evening Preview refresh (if new green commits exist)
