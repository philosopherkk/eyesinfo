# Preview review fixes — 22 Dec 2026 HKT

Preview only. This note is for the next coding agent. Read it from git and follow it. Do not treat chat as the site.

## Do not merge

- Draft PR **#139** (`feat/eyesinfo-daily-preview`) must **not** be merged, and must **not** be marked ready.
- This fix is draft PR **#140**: https://github.com/philosopherkk/eyesinfo/pull/140 . The branch is `cursor/preview-review-fixes-5ada`, based on `feat/eyesinfo-daily-preview`. The pull request targets **`feat/eyesinfo-daily-preview`**, not `main`, and stays a **draft**.
- Nothing merges to `main` until KK says **Merge**.
- Do not run `vercel --prod`. Do not change DNS, Cloudflare, or the production domain. Production `eyesinfo.org` tracks `main` only.

## Leave these alone

- Homepage 「每日護眼一點」. Reviewers said keep it.
- Canonical topic body in `src/data/topics.ts`, `src/data/extra-topics.ts`, `src/data/procedure-day-topics.ts`, and the EN / JA / 简 packs. Those pages should keep matching live www.eyesinfo.org. Fix myth cards in the extractor, not by rewriting 繁體 source.
- `CONTENT_VERSION` in `src/lib/site.ts` stays **1.85**. Review date stays **2026-10-06**. Do not bump either.
- Homepage emergency banner and `/urgent`. Those 999 lines stay.
- Spoken `.m4a` files and `src/data/audio-manifest.json` until audio is regenerated on a machine that can run the repo’s TTS script. Do not invent a second encoder. Do not commit secrets.

## What the reviewers asked

EyesInfo, Evidence (clinical) and Cap (advertising) reviewed the daily preview. Four fixes:

### 1. Myth cards

The 「迷思與事實」 block was labelling quoted fragments as 「迷思（頁內已點名）」 even when the fragment is not a myth. Same bug in 简, EN and Japanese.

Not myths (drop the card):

- 「普通乾眼」 on `/t/d2` and `/t/t-dry` (EN “ordinary dry eye”, 简「普通干眼症」, JA「普通のドライアイ」) when the card is only that name. The rejected claim is the whole warning: severe pain, a single red swollen eye, or dry mouth with joint pain is still being treated as ordinary dry eye.
- 「窄房角」 on `/t/d4`.
- 「20-20-20」 and 「手機藍光濾片」 on `/t/t-bluelight`.
- 「立即急症室」 on `/t/t-child`, `/t/t-nystagmus` and `/t/t-strab` when the card is only the emergency instruction. Keep a card only when the page rejects the belief that stable congenital or infantile nystagmus is automatically an A&E case, and show that full sentence.
- Also drop bare 「乾眼症」, 「青光眼眼藥水」, 「激光造口」, 「植入旁路」, 「T 徵」, 「先兆」, 「眼科專科醫生」, 「回彈」, EN “white-of-eye”, JA 「生まれつきの色弱」, and a bare 「前膜がある」.
- `/t/d3` was repeating one cataract point three times: 「全熟」, 「要熟透才做」, 「要熟透才做手術」. Keep one card, the full claim.

Rule: keep a card only when the page itself treats that quoted claim as a false belief. Show the full rejected claim, not a bare fragment. Drop a card that is only a real disease name, a mnemonic, an exam finding, or an emergency instruction. Drop duplicates. Cap stays four cards. Do not invent a new medical claim. If the full false sentence is already implied by the same clause, rewrite the myth from those words. Otherwise drop the card. The fact line stays the page’s own sentence.

Dry-eye shape that is acceptable: myth 「劇痛、單眼紅腫或合併口乾關節痛，仍可當作普通乾眼」. The fact keeps the existing reviewed warning.

### 2. Audio 999

All 40 pilot scripts (d1–d10 × Cantonese, Mandarin, English, Japanese) had gained a call-999 half sentence, for example Cantonese d2 「要立即去急症室，無法前往就致電 999」.

`/t/d1`, `/t/d2`, `/t/d3`, `/t/d5`, `/t/d6`, `/t/d7` and `/t/d10` do not mention 999 in the visible page. Cap: a teaching-page red flag points back to `/urgent`. Do not add a separate 999 instruction in the new audio. Keep “go to A&E” where the page already says 立即急症室.

`/t/d8` does say 999 on the visible page, including 「請由他人接送或致電 999」 and 「無法自行前往：致電 999」. The topic is marked an immediate emergency, so the emergency notice is on the page. The four d8 scripts **keep** the previous 999 sentence. An earlier edit on this branch removed it; that was wrong and has been put back. The trailing authority reminder stays removed.

`/t/d4` and `/t/d9` already say 致電 999 / 999／急症室. Those scripts **keep** the 999 sentence as well. Together with d8, that is twelve scripts (three topics × four languages).

Do not remove 999 from the homepage emergency banner or from `/urgent`.

### 3. Dry-eye scripts

The four `/t/d2` scripts said artificial tears, eyelid care and other treatments must be chosen by a registered doctor for each person. The reviewed page says preservative-free artificial tears are a lubricant that eases symptoms, and a warm compress plus lid massage and cleaning is common home care for meibomian gland dysfunction. Doctor-decides wording stays only for prescription anti-inflammatory drops and punctal plugs.

### 4. Repeated authority line

All 40 scripts said the Traditional Chinese authority sentence twice: once at the start, and again in a trailing 「再提醒一次」 / 「再次提醒」 / “To repeat” / 「繰り返します」 sentence. Keep the opening statement once. The authored opening already contains 「為準」 twice inside that one sentence; that is one statement, not two. Do not split it.

## What this branch changed

| Path | Change |
| --- | --- |
| `src/lib/myth-facts.ts` | New extractor. A quote becomes a myth only when a negation in the same clause rejects it. The myth is the full false claim built from words already in that clause. Bare disease names, mnemonics, exam labels and emergency instructions are dropped unless the same clause supplies the rejected proposition. Duplicates collapse. Cap remains 4. |
| `src/lib/myth-facts.test.ts` | Covers dry eye, cataract (one card), congenital nystagmus, dropped labels, EN and JA, and the cap of 4. |
| `src/components/topic-body.tsx` | Topic pages call `extractMythFacts` from that module. The old “any quote near a negation” patterns are gone. The card intro now says the block only restates a belief the page already rejects. |
| `package.json` | `npm test` runs `src/lib/myth-facts.test.ts`. |
| `src/data/audio-scripts/{yue,cmn,en,ja}/d1.json` … `d10.json` | 40 transcript edits. Trailing reminder removed. 999 half-sentence removed on d1, d2, d3, d5, d6, d7 and d10. 999 kept on d4, d8 and d9, because those pages already say 致電 999. d2 care wording replaced in all four languages. `durationHintSec` unchanged. |
| `scripts/audio-script-review.test.mjs` | Locks those transcript rules. Picked up by `scripts/**/*.test.mjs`. |
| `CHANGELOG.md` | Short preview entry. No site-version bump. |
| `docs/plans/PREVIEW-REVIEW-FIXES-2026-12-22.md` | This note. |

`src/data/topics.ts` and the locale packs were not edited. `src/lib/site.ts` was not edited.

## What is still undone

- **Spoken audio does not match the new transcripts.** `public/audio/{yue,cmn,en,ja}/d1.m4a` … `d10.m4a` are unchanged. `src/data/audio-manifest.json` still stores the old script hashes, so the player will keep speaking the old 999 line, the old dry-eye sentence, and the repeated authority line.
- Regenerate only with the repo script, on a machine that has `uvx edge-tts` and macOS `/usr/bin/afconvert`:

  ```bash
  node scripts/generate-audio.mjs
  ```

  A hash mismatch already tells that script to resynthesize. Do not hand-edit the manifest hashes. Do not commit API keys. This Linux preview agent did not regenerate the files: `edge-tts` and `afconvert` are not available here. `ffmpeg` is present, and it is not the encoder the script uses.
- After regeneration, listen to d2 (care wording), d4, d8 and d9 (999 still spoken), and one of d1 or d10 (A&E without 999, no second authority sentence).
- KK still reviews the 繁體 myth cards on the preview before anything goes toward `main`.

## Check

```bash
node --experimental-strip-types --test src/lib/myth-facts.test.ts
node --test scripts/audio-script-review.test.mjs
npm run typecheck
npm run check:compliance
```

`CONTENT_VERSION` must still be `1.85` and the review date `2026-10-06`. `scripts/topic-structure-polish.test.mjs` asserts both.
