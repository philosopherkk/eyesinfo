# KK daily-preview review — 2026-12-22

Preview only. Draft PR targets `feat/eyesinfo-daily-preview`. Do not merge to `main`. Do not run `vercel --prod`. Do not change DNS.

Site-wide **最近覆核** is unchanged (`2026年10月6日` / `EDITORIAL.reviewed`). **網站版本** / `CONTENT_VERSION` is now **1.9** because KK asked to mark the whole page 1.9.

## Changed

1. **Long citation URLs wrap on narrow screens.** `/t/d5` showed the FDA label URL as one unbreakable line, which widened the page to about 527px at 375px and pushed the left edge and bottom-nav 收藏 off screen. `/t/t-mlt` had the same overflow from the NICE CKS URL. Citation wording is unchanged; only wrapping CSS was added on the literature list.
2. **迷思卡 / myth-and-fact cards removed** from topic pages in 繁, 简, EN, and 日. Headings such as 迷思與事實 / Myth and fact / 誤解と事実 are gone with the cards. Reviewed topic body text was not rewritten. Canonical copy in `src/data/topics.ts`, `extra-topics.ts`, and `procedure-day-topics.ts` was left alone. The unused extractor `src/lib/myth-facts.ts` and its tests were removed.
3. **Audio rewind / advance.** The topic player already had −10s / +10s and a range slider. Skip controls now sit on their own row with visible 後退 10 秒 / 前進 10 秒 labels (and locale equivalents), larger tap targets, and a taller seek slider with a larger thumb. Transcripts were not changed.
4. **Header audio button.** `TopicAudioToggleButton` is no longer an icon-only speaker on a 375px phone. It is a full-width labelled control under the topic title, with a larger tap target and filled navy / paper contrast in light and dark mode. It stays hidden when the topic has no audio.
5. **d8 spoken scripts.** Removed the extra cannot-travel 999 half-sentence in `src/data/audio-scripts/{yue,cmn,en,ja}/d8.json`. Kept 立即急症室 / A&E / 救急室. `scripts/check-999-parity` and related tests now allow d8 spoken scripts to omit 999. d4 and d9 still require spoken 999. Shared emergency banner and `/urgent` were not changed.
6. **d8 audio regeneration.** An earlier attempt on this Linux environment failed: `node scripts/generate-audio.mjs --only=d8` exited with `[generate-audio] say exited null` because there is no `uvx` / `edge-tts`, no macOS `say`, and no `/usr/bin/afconvert`. The four d8 tracks were later synthesized from the updated scripts (no extra 999 half-sentence) on a machine that can run the generator, then copied onto this branch without re-encoding:
   - `public/audio/yue/d8.m4a` sha256 `88974c6065f9f9bf4558a26a70a4e30864b2f55d338d9d74e70b33ef3cc603a1`
   - `public/audio/cmn/d8.m4a` sha256 `f253bb348890128d2a3c33324aa608934cc882218f6cb75e863f2bc63399cd2a`
   - `public/audio/en/d8.m4a` sha256 `e9a522b97d4083d5a460f6849447be60d4f906c867ccc839089bb18adfd26392`
   - `public/audio/ja/d8.m4a` sha256 `b4857e6cf8f9399ac2ed1ac46c05305c8baa6257dadf5b54cf86508156f3fa07`
   - `src/data/audio-manifest.json` sha256 `6bd9c801bb7c54fe15705d4677cf6ba46b07f07d6bd4454c0ffdc92bc57b57ce` (written by `scripts/generate-audio.mjs`; hashes were not hand-edited)
   Other topic tracks were not changed. `scripts/generate-audio.mjs` was not changed.

## Left alone

- Canonical zh-Hant topic bodies, locale packs, key points, and medical claims
- d4 and d9 audio scripts
- Shared 急症 / 999 banner, `/urgent`, and EmergencyShell
- Spoken audio files under `public/audio/` other than the four regenerated d8 tracks
- Audio transcripts (the d8 JSON scripts were already updated in the earlier commit; this pass only replaced the spoken files and the generator-written manifest)
- Site-wide 最近覆核 date
- Symptom search (not added)
- `main`, production deploy, DNS
