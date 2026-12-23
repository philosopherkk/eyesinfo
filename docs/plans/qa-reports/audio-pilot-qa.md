# Audio pilot QA — d1–d10, four languages

**Task:** C4  
**Auditor:** grok-compliance  
**Date:** 2026-12-22 (HKT)  
**Source branch (read-only):** `origin/feat/mistral-i18n-and-audio-pilot` @ `11831f2a311754ac23a282b69c63d0e96fab3150`  
**Compared with canonical topics on:** `feat/compliance-and-audio-ui` (`src/data/topics.ts` d1–d10; this audit did not edit topic copy)  
**Scope:** 40 scripts (`src/data/audio-scripts/{yue,cmn,en,ja}/d1–d10.json`) and 40 `.m4a` files (`public/audio/{yue,cmn,en,ja}/d1–d10.m4a`)

This is a legal and clinical education QA of the spoken pilot. It is not Cap. 231 certification and not Medical Council advice.

## Superseded — 22 Dec 2026 preview review (PR #140)

EyesInfo, Evidence, and Cap reviewed the daily preview after this C4 note. The rulings below replace the C4 assumption that every d1–d10 track should add 「無法前往就致電 999」.

1. **999 parity.** Teaching-page red flags point back to `/urgent`. Do not add a separate 999 line when the visible canonical zh-Hant page does not state `999` and is not `isAcuteEmergency: true`. Keep 「立即急症室」 where the page already says that. In the pilot, 999 stays only on **d4, d8, and d9**. It comes off **d1, d2, d3, d5, d6, d7, and d10**. The homepage emergency banner and `/urgent` stay as they are. The C4 table below that marks 999 on all ten topics as aligned is **withdrawn**.
2. **OTC / home care vs prescription.** On d2, preservative-free artificial tears are a symptom-relieving lubricant, and a warm compress plus lid massage/cleaning is common MGD home care. “Decided by a registered doctor” stays for prescription anti-inflammatory drops, steroids, punctal plugs, laser, or surgery.
3. **One opening authority notice.** `不能代替註冊醫生` and `以本站繁體中文版為準` are said once, at the opening. Drop `再提醒一次：`, `再次提醒：`, `To repeat:`, and `繰り返しますが、`. The opening sentence may contain 為準 twice; that is still one statement.
4. **Myth cards.** A card may only restate a belief the same clause already rejects. Do not invent a claim, and do not label a bare disease name, mnemonic, exam label, or emergency instruction as a myth.

PR #140 (`cursor/preview-review-fixes-5ada`) updates the 40 transcripts to those rules. This worktree does not copy those scripts or the spoken files. The `.m4a` files and `src/data/audio-manifest.json` still match the older scripts until Mistral resynthesises them on this Mac under queue task **`M-AUDIO-PILOT-RESYNC`**. Do not hand-edit manifest hashes.

The scanner on this branch now accepts the audited English line (`governed by the Traditional Chinese`) and the audited Japanese line (`登録医師に代わるものではありません`), rejects the trailing reminders, and fails closed if an audio script injects or drops 999 against the canonical visible-999 set. `scripts/check-999-parity.mjs` reports the same rule for EN / JA / zh-Hans packs. It is not wired into `npm run check:compliance`, because queued task `M-I18N-999-AUDIT-FIX` still has to clear existing locale drift. `src/i18n/topics-zh-hans.ts` is not in this worktree yet.

On this worktree the parity script reports 32 visible-999 canonical topics and these locale drifts (audio scripts absent, so no audio failures):

- `src/i18n/topics-en.ts`: drops 999 on `d8`, `t-early`, `t-rd`
- `src/i18n/topics-ja.ts`: drops 999 on `d8`, `t-early`, `t-rd`; injects 999 on `t-drops`

That is the drift in the copy on this branch. It is not the 19 English and 10 zh-Hans injections queued against the Mistral branch.

## Verdict

| Gate | Result |
|---|---|
| Presence (40 scripts + 40 `.m4a`) | **PASS** |
| File stats (size, AAC 24 kHz mono, duration, manifest hash/bytes) | **PASS** |
| Registered-doctor disclaimer, opening and closing | **PASS** (human reading, all 40) |
| 以繁體中文為準, opening and closing | **PASS** (human reading, all 40) |
| 999 / A&E vs same-day dilated paths | **PASS** |
| Brand names, guarantees, testimonials, clinic contact / booking | **PASS** |
| Clinical drift vs canonical d1–d10 | **PASS** (short summaries; no contradictory advice) |
| This branch’s `npm run check:compliance` if these scripts were copied here unchanged | **FAIL** — 20 notice-regex mismatches (EN authority ×10, JA disclaimer ×10) |

**Overall:** the pilot audio is fit for KK 繁體 preview as education copy. Do not merge the mistral scripts onto `feat/compliance-and-audio-ui` until either the English/Japanese notice wording matches `AUDIO_NOTICE_RULES` or the scanner regexes are widened to accept the spoken forms already used.

## Method

1. Fetched `origin/feat/mistral-i18n-and-audio-pilot` read-only. Did not check out that branch and did not copy audio into this worktree.
2. Extracted all 40 JSON scripts and 40 `.m4a` files to a temp directory.
3. Probed every `.m4a` with `afinfo`. Compared size, duration, and SHA-256 of the raw JSON against `src/data/audio-manifest.json` on the mistral branch.
4. Read every script in full. Checked opening and closing notices, 999 sentences, brand/guarantee/contact patterns, and alignment with canonical Traditional Chinese topic copy.
5. Ran this branch’s `findAudioScriptNoticeViolations` / `runComplianceCheck` against the extracted scripts.

Minimum size used by the synthesiser: `MIN_AUDIO_BYTES = 5 KiB`. All 40 files are well above that floor (smallest: cmn/d5, 182,718 B).

## File stats

All 40 files exist. Format on every track: **1 ch, 24,000 Hz, AAC**. Engine on every manifest row: **edge-tts**. Manifest `generatedAt`: `2026-12-21T16:12:04.213Z`. Hash and byte counts match the manifest on all 40 tracks. Total payload: **10,905,352 B**, **3,455.928 s**.

| Topic | Lang | Script chars | m4a bytes | Duration (s) | Hash / bytes match | >5 KB | AAC 24 kHz mono |
|---|---|---:|---:|---:|---|---|---|
| d1 | yue | 345 | 302817 | 96.648 | yes | yes | yes |
| d1 | cmn | 343 | 225865 | 70.440 | yes | yes | yes |
| d1 | en | 1207 | 244260 | 77.352 | yes | yes | yes |
| d1 | ja | 539 | 331825 | 105.216 | yes | yes | yes |
| d2 | yue | 358 | 324285 | 103.224 | yes | yes | yes |
| d2 | cmn | 360 | 238855 | 74.904 | yes | yes | yes |
| d2 | en | 1306 | 265916 | 84.432 | yes | yes | yes |
| d2 | ja | 589 | 368516 | 116.952 | yes | yes | yes |
| d3 | yue | 321 | 286708 | 91.368 | yes | yes | yes |
| d3 | cmn | 317 | 208127 | 64.800 | yes | yes | yes |
| d3 | en | 1184 | 237642 | 75.264 | yes | yes | yes |
| d3 | ja | 529 | 331364 | 104.856 | yes | yes | yes |
| d4 | yue | 319 | 284702 | 90.744 | yes | yes | yes |
| d4 | cmn | 320 | 214127 | 66.624 | yes | yes | yes |
| d4 | en | 1240 | 250579 | 79.584 | yes | yes | yes |
| d4 | ja | 550 | 350342 | 111.720 | yes | yes | yes |
| d5 | yue | 278 | 246904 | 77.784 | yes | yes | yes |
| d5 | cmn | 278 | 182718 | 57.720 | yes | yes | yes |
| d5 | en | 982 | 198556 | 63.768 | yes | yes | yes |
| d5 | ja | 453 | 284575 | 90.240 | yes | yes | yes |
| d6 | yue | 333 | 299353 | 94.896 | yes | yes | yes |
| d6 | cmn | 340 | 223755 | 69.792 | yes | yes | yes |
| d6 | en | 1229 | 245851 | 78.216 | yes | yes | yes |
| d6 | ja | 525 | 326247 | 104.808 | yes | yes | yes |
| d7 | yue | 323 | 291947 | 93.048 | yes | yes | yes |
| d7 | cmn | 347 | 231558 | 72.384 | yes | yes | yes |
| d7 | en | 1310 | 268799 | 85.296 | yes | yes | yes |
| d7 | ja | 594 | 362985 | 115.968 | yes | yes | yes |
| d8 | yue | 321 | 286857 | 91.248 | yes | yes | yes |
| d8 | cmn | 319 | 203228 | 64.320 | yes | yes | yes |
| d8 | en | 1177 | 235837 | 74.352 | yes | yes | yes |
| d8 | ja | 532 | 321722 | 103.344 | yes | yes | yes |
| d9 | yue | 333 | 296166 | 94.440 | yes | yes | yes |
| d9 | cmn | 339 | 226693 | 70.320 | yes | yes | yes |
| d9 | en | 1169 | 241101 | 76.608 | yes | yes | yes |
| d9 | ja | 599 | 361182 | 114.336 | yes | yes | yes |
| d10 | yue | 334 | 297993 | 94.704 | yes | yes | yes |
| d10 | cmn | 333 | 224005 | 70.056 | yes | yes | yes |
| d10 | en | 1208 | 244949 | 77.808 | yes | yes | yes |
| d10 | ja | 530 | 336441 | 106.344 | yes | yes | yes |

No extra pilot files beyond d1–d10 × {yue, cmn, en, ja}. This worktree still has an empty `src/data/audio-manifest.json` and no `public/audio/` tracks, which is expected until a later merge.

## Notices — opening and closing

Every script opens and closes with both required notices.

**yue (all 10):**  
Opening/closing: 「不能代替註冊醫生」and「以本站繁體中文版為準……即以繁體中文為準」.

**cmn (all 10):**  
Body is Simplified Chinese. The two canonical notices stay in Traditional Chinese: 「不能代替註冊醫生」and「以本站繁體中文版為準……即以繁體中文為準」. That matches 以繁體中文為準.

**en (all 10):**  
Opening/closing: “cannot replace a registered doctor (不能代替註冊醫生)” and “governed by the Traditional Chinese version on eyesinfo.org (以本站繁體中文版為準，即以繁體中文為準)”.

**ja (all 10):**  
Opening/closing: 「登録医師に代わるものではありません（不能代替註冊醫生）」and「繁体字中国語版に準拠します（以本站繁體中文版為準，即以繁體中文為準）」.

Human legal reading: **40/40 PASS**.

### Scanner mismatch on this branch (merge blocker)

`scripts/check-mchk-compliance.mjs` on `feat/compliance-and-audio-ui` currently requires:

- EN authority: `Traditional Chinese` within 80 characters of `prevails` / `authoritative` / `takes precedence`, or `zh-Hant` … `prevails`.
- JA disclaimer: `登録医師` followed by `代わりにはなりません` / `代替にはなりません` / `対面…の代わりにはなりません`.

The spoken EN line uses **“governed by the Traditional Chinese version”**. The spoken JA line uses **「登録医師に代わるものではありません」**. Both meanings are correct for listeners, and both scripts also embed the canonical Traditional Chinese phrases. The scanner still reports:

- 10× `missing 以繁體中文為準 authority notice` on `en/d1`–`en/d10`
- 10× `missing registered-doctor disclaimer` on `ja/d1`–`ja/d10`

yue and cmn scripts pass the current regexes. Ban, brand, and contact scans of the 40 scripts: **0 hits**.

## 999 accuracy

Site rule used: true A&E paths say 立即急症室, and if the person cannot travel, 致電 999 / call 999. Same-day dilated paths stay 盡快（最好當日）散瞳眼底 and do not send the listener to 999.

| Topic | Same-day / prompt path in audio | A&E + 999 path in audio | Aligns with canonical topic |
|---|---|---|---|
| d1 屈光不正 | New flashes or clear increase in floaters → dilated exam, ideally same day | Curtain or sudden vision drop → A&E; 999 if cannot travel | Yes |
| d2 乾眼症 | Severe pain/photophobia, one red swollen eye with discharge, or dry mouth/joint pain/rash → doctor, ideally same day; do not treat as ordinary dry eye | Sudden vision loss/blindness, or severe eye pain with headache and vomiting → A&E; 999 if cannot travel | Yes |
| d3 白內障 | Functional timing of surgery; drops cannot dissolve cataract | Sudden severe pain, nausea, cloudy cornea → acute angle closure → A&E; 999 if cannot travel | Yes |
| d4 青光眼 | Narrow angles: tell the doctor before dilation; do not self-use dilating drops | Acute angle-closure signs → A&E; 999 if cannot travel | Yes |
| d5 AMD | New distortion, central dark patch, or sudden vision drop → dilated exam, ideally same day | Sudden blindness or obvious curtain → A&E; 999 if cannot travel | Yes (topic page; Amsler normal does not rule out disease) |
| d6 糖尿上眼 | Sudden floaters without curtain and without sudden blindness → dilated exam, ideally same day | Curtain, dark obstruction, or sudden vision drop → A&E; 999 if cannot travel | Yes |
| d7 結膜炎 | Severe photophobia/pain, or pain after contact-lens removal → same-day ophthalmology | Severe pain with headache and vomiting, or sudden vision loss/blindness → A&E; 999 if cannot travel | Yes |
| d8 飛蚊 | New/sudden floaters or frequent flashes → dilated exam, ideally same day; do not self-label “just floaters” | Curtain, or sudden marked vision drop / sudden blindness → A&E; 999 if cannot travel. Established detachment is not wait-at-home for laser | Yes |
| d9 眼瞼 | Redness, severe pain, fever, vision affected, or rapidly enlarging lump → see a doctor promptly | If severe → A&E; 999 if cannot travel | Yes |
| d10 翼狀胬肉 | UV protection; surgery only if a doctor discusses it | Sudden vision drop, or severe eye pain with headache and vomiting → A&E; 999 if cannot travel | Additive safety line; not on the short d10 page, consistent with the site emergency banner |

No script uses 999 for a same-day dilated path. No script tells a true A&E listener merely to “see an eye doctor soon”. Japanese tracks split A&E and 999 into two sentences; the meaning is the same.

## Brands, guarantees, contact, canvassing

Scanned all 40 scripts for the site brand list (Restasis, Xiidra, Lucentis, Eylea, Systane, 淚然, IOL trade names, laser platforms, etc.), guarantee/cure language (保證痊癒, 根治保證, guaranteed cure, 100% success, 一定醫得好), testimonials, WhatsApp/WeChat, booking pitches, and +852 / clinic phone patterns.

**Result: none found.**

INN/class language stays educational: artificial tears, steroid drops only with medical assessment, anti-inflammatory drops as a doctor’s decision. d1 keeps literature figures as relative risk, not personal absolute chance. d10 says recurrence varies and cannot be stated as a personal forecast. No clinic address, fees, booking, or practice links.

## Clinical drift vs canonical d1–d10

The audio tracks are short spoken summaries, not full-page readings. Omitted depth (AREDS2 detail, PCV, BAK, Demodex, YAG vitreolysis caveats) is expected and is not drift.

Checked for contradictions:

- d1: high myopia ≈ ≥600; relative-risk wording kept; childhood myopia management slows progression and does not shorten axial length or “cure” the prescription.
- d2: evaporative dry eye / MGD; reflex tearing can still be dry eye; red-flag split between A&E and same-day review.
- d3: cataract is lens clouding, not a peelable surface membrane; “wait until fully ripe” is not the modern rule.
- d4: high pressure ≠ glaucoma; normal-pressure glaucoma exists; lost field/fibres cannot be restored; acute angle-closure 999 path kept.
- d5: dry vs wet decided by examination; Amsler is monitoring, not a rule-out test.
- d6: early disease can be silent; interval decided by the ophthalmologist; curtain vs same-day floaters split kept.
- d7: VKC/AKC not ordinary red eye; do not self-buy steroid drops.
- d8: new flashes/floaters need dilated exam; laser for a tear is decided after that exam.
- d9: do not squeeze lid lumps; home care follows clinic instructions.
- d10: UV, lubricant, doctor-decided anti-inflammatory drops, surgery/graft only as a doctor discussion; no product sale.

No diagnosis, prescription, booking, purchase, or referral language. Every track repeats 不能代替註冊醫生.

## Findings to carry forward

The 22 Dec 2026 addendum at the top supersedes items 1–3 below. They are kept so the original C4 reading stays visible.

1. **Notice wording (done on this branch):** `AUDIO_NOTICE_RULES` now accepts EN “governed by the Traditional Chinese” and JA 「登録医師に代わるものではありません」. A second trailing reminder still fails the scanner.
2. **999 on every track (withdrawn):** C4 treated a cannot-travel 999 line on d1–d10 as aligned. Cap’s later ruling does not. Only d4, d8, and d9 keep 999. d10’s extra 999 line is not kept.
3. This audit did **not** listen-check pronunciation, Cantonese colloquial accuracy, or TTS glitches. File integrity and script text only. Spoken files still need `M-AUDIO-PILOT-RESYNC` after the PR #140 transcripts are the synthesis source.

## Out of scope / not done

- Did not synthesise audio (`generate-audio.mjs --only` remains d1–d10 only; this task did not run synthesis).
- Did not edit `src/data/topics.ts`, `src/data/extra-topics.ts`, or `src/data/procedure-day-topics.ts`.
- Did not bump `CONTENT_VERSION`.
- Did not copy mistral `.m4a` files onto this branch.
