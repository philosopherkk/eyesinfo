# EyesInfo 2000% Upgrade Plan — Shared Worker Contract

**Repository:** `philosopherkk/eyesinfo` (base: `origin/main` @ `b5a86cb`)
**Live Queue State:** `~/.eyesinfo-orchestrator/queue.json` (managed strictly via `node ~/.eyesinfo-orchestrator/queue-tool.mjs`)
**Status Dashboard:** [DAILY-PREVIEW-STATUS.md](./DAILY-PREVIEW-STATUS.md)

## Non-Negotiable Safety & Legal Rules

1. **NO PUBLISH / NO MERGE TO `main`:**
   - Never commit to `main`, never push `main`, never merge any PR, never force-push or amend published history.
   - Never run `vercel --prod`. Never touch DNS, Cloudflare, env vars, or tokens.
   - Never bump `CONTENT_VERSION` (`1.85` in `src/lib/site.ts`) until KK declares a release.
2. **Canonical 繁體中文 Protection (`AGENTS.md`):**
   - **NEVER edit** `src/data/topics.ts`, `src/data/extra-topics.ts`, or `src/data/procedure-day-topics.ts`.
   - Stage `zh-Hant` readability proposals **ONLY** in `docs/plans/zh-hant-readability-drafts/`.
3. **Hong Kong Law & Medical Ordinance Compliance (Cap. 161 / MCHK, Cap. 231 UMAO s.3, Cap. 138 PPO):**
   - Keep `不能代替註冊醫生` (cannot replace assessment by a registered doctor).
   - Keep the 999 / A&E emergency banner (`EmergencyShell`) untouched and prominent.
   - Zero clinic contact, address, phone, WhatsApp, email booking, booking pitch, fees, purchase, referral, testimonials, guarantees, or before/after claims.
   - No drug, drop, IOL, or device brand names — INN / class descriptions only.
   - Literature figures are study averages / relative risk — never personal prognosis.
   - Keep `/qr` off home and tools lists.
4. **Audio Pilot First + 「以繁體中文為準」:**
   - Generate audio ONLY for the **Top 10 (`d1`–`d10`)** pilot batch first (40 `.m4a` tracks: `yue`, `cmn`, `en`, `ja`).
   - Do NOT touch the remaining 61 topics (`status: "awaiting_pilot_approval"`) until KK approves the pilot.
   - Every audio script MUST open and close with both `不能代替註冊醫生` and `以繁體中文為準` in its language.
   - `<TopicAudioPlayer />` MUST display a permanent authority ribbon stating translations/audio are for reference only and Traditional Chinese (`zh-Hant`) prevails.

## Worktree & Branch Ownership (Zero File Collisions)

| Worker | Model | Worktree | Branch | Owned Scope |
|---|---|---|---|---|
| **Grok UI** | `cursor/grok-4.7` | `/Users/ka-kinpoon/Project/eyesinfo-wt-ui` | `feat/ui-2000-logos` | `src/components/topic-logo/*`, `src/components/home-page.tsx`, `src/components/topic-row.tsx`, `src/components/topic-body.tsx`, `src/components/daily-eye-fact.tsx`, `src/components/topic-quiz.tsx`, `src/routes/c.$catId.tsx`, `src/styles.css`, topic hero logo slot in `src/routes/t.$topicId.tsx` |
| **Grok Compliance** | `cursor/grok-4.7` | `/Users/ka-kinpoon/Project/eyesinfo-wt-compliance` | `feat/compliance-and-audio-ui` | `scripts/check-mchk-compliance.mjs`, `scripts/check-mchk-compliance.test.mjs`, `scripts/generate-audio.mjs`, `src/components/topic-audio-player.tsx`, audio player slot in `src/routes/t.$topicId.tsx`, legal/clinical QA reports in `docs/plans/qa-reports/` |
| **Local Mistral 24/7** | `opencode/strata/nemochonk-ultra` | `/Users/ka-kinpoon/Project/eyesinfo-wt-mistral` | `feat/mistral-i18n-and-audio-pilot` | `src/data/audio-scripts/**`, `src/data/audio-manifest.json`, `public/audio/**`, `src/i18n/topics-zh-hans.ts`, `src/i18n/topics-en.ts`, `src/i18n/topics-ja.ts`, `src/i18n/procedure-day-en.ts`, `src/i18n/procedure-day-ja.ts`, `src/i18n/ui.ts` (SC/EN/JA + non-canonical cleanup), `src/i18n/catalog.ts`, `src/i18n/index.ts`, `docs/plans/zh-hant-readability-drafts/**` |
| **Daily Preview Integrator** | `cursor/grok-4.7` | `/Users/ka-kinpoon/Project/eyesinfo-wt-preview` | `feat/eyesinfo-daily-preview` | Safe `--no-ff` merges of green commits from the 3 branches above, `docs/plans/DAILY-PREVIEW-STATUS.md`, Draft PR updates for Grok Bot team review (NO merge to `main`, NO force-push) |

## Verification Gate (Required Before Every Commit)

- **Grok workers & Daily Preview:** `npm run check:compliance && npm run typecheck && npm test && npm run lint && npm run build`
- **Local Mistral worker:** `npm run check:compliance && npm run typecheck && npm test` (plus `npm run build` for audio synthesis or structural wiring changes)

## Tone Calibration for Topic Logos
- Playful cartoon "Eyeball Buddy" SVGs (brand palette `#003153`, `#f3f0e9`, `#dce8ef`, `#e0c27a`, daylight + dark adaptive, `prefers-reduced-motion` safe) for everyday topics.
- Dignified, clear clinical emblems for acute/serious topics (`t-chem`, `t-gca`, `t-rd`, `t-ocular-tumours`, `t-optic-neuritis`) — never mock blindness, cancer, or 999 emergencies.
