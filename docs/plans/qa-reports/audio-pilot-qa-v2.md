# Audio pilot QA v2 — d1–d10, four languages

**Task:** C4B  
**Auditor:** grok-compliance  
**Date:** 2026-12-22 (HKT)  
**Source branch (read-only):** `origin/feat/mistral-i18n-and-audio-pilot` @ `604afbb809d300af9e6032aca3c2e811aaae3747`  
**Audio rewrite commit on that branch:** `d0527c6` (`chore: resynth pilot audio with end-only notices`)  
**Compared with canonical topics on:** `feat/compliance-and-audio-ui` (`src/data/topics.ts` d1–d10; this audit did not edit topic copy)  
**Scope:** 40 scripts (`src/data/audio-scripts/{yue,cmn,en,ja}/d1–d10.json`) and 40 regenerated `.m4a` files (`public/audio/{yue,cmn,en,ja}/d1–d10.m4a`)  
**Supersedes for notice placement:** C4 (`docs/plans/qa-reports/audio-pilot-qa.md`), which audited the older opening-notice scripts at `11831f2`

This is a legal and clinical education QA of the spoken pilot after KK’s 22 Dec 2026 11:58 HKT end-only closing ruling. It is not Cap. 231 certification and not Medical Council advice.

Binding rules used:

1. **End-only closing.** Each clip starts with the teaching content. The registered-doctor disclaimer and Traditional Chinese authority notice are spoken once, at the end. No `再提醒一次：`, `再次提醒：`, `To repeat:`, or `繰り返しますが、`.
2. **yue close, exact:** `呢個只係公開衛生教育，不能代替註冊醫生；所有資料以本站繁體中文版為準（eyesinfo.org），即以繁體中文為準。`
3. **cmn / en / ja closes, as approved for `M-AUDIO-PILOT-TTS-CLEAN`:**
   - cmn: `这只是公共卫生教育，不能代替注册医生；所有资料以本站繁体中文版为准（eyesinfo.org），即以繁体中文为准。`
   - en (zero CJK): `This is public health education only and cannot replace a registered doctor. All materials are governed by the Traditional Chinese version on eyesinfo.org.`
   - ja (zero raw Chinese parentheticals): `これは公衆衛生の教育であり、登録医師に代わるものではありません。全ての資料は eyesinfo.org の繁体字中国語版に準拠します。`
4. **PR #140 999 parity.** Spoken 999 stays only on **d4, d8, and d9**. d1, d2, d3, d5, d6, d7, and d10 keep 立即急症室 / A&E without 999. Same-day dilated paths stay 盡快（最好當日）散瞳眼底.
5. **d2 OTC / home care vs prescription.** Preservative-free artificial tears are a symptom-relieving lubricant. Warm compress plus lid massage/cleaning is common MGD home care. Prescription anti-inflammatory drops and punctal plugs stay a registered doctor’s decision.

## Verdict

| Gate | Result |
|---|---|
| Presence (40 scripts + 40 `.m4a`) | **PASS** |
| Exact yue end-only close (10/10) | **PASS** |
| Clean end-only cmn / en / ja closes (30/30) | **PASS** |
| Zero CJK in en scripts | **PASS** |
| Zero raw Chinese parentheticals in ja scripts | **PASS** |
| Zero opening notices | **PASS** |
| Zero trailing repeats | **PASS** |
| PR #140 999 parity (999 only on d4 / d8 / d9) | **PASS** |
| d2 OTC / home care vs prescription split | **PASS** |
| Manifest script-hash, byte size, duration, AAC ~24 kbps mono | **PASS** |
| This worktree’s `findAudioScriptNoticeViolations` + audio 999 scan | **PASS** (0 hits) |
| `scripts/audio-script-review.test.mjs` against the 40 scripts | **PASS** (2/2) |
| Brand names, guarantees, testimonials, clinic contact / booking | **PASS** |
| 999 / A&E vs same-day dilated paths | **PASS** |

**Overall:** the regenerated d1–d10 four-language pilot matches the KK end-only closing and the PR #140 spoken-999 / d2 rulings. This worktree still has an empty `src/data/audio-manifest.json` and no `public/audio/` tracks, which is expected until a later merge. Do not copy the mistral `.m4a` files onto this branch in this task. Do not hand-edit manifest hashes.

## Method

1. Confirmed this worktree was clean, then fetched `origin/feat/mistral-i18n-and-audio-pilot` read-only at `604afbb`. Did not check out that branch and did not copy audio into this worktree.
2. Extracted all 40 JSON scripts, 40 `.m4a` files, and `src/data/audio-manifest.json` to a temp directory with `git archive`.
3. Read every script in full. Checked start text, exact closing sentence, reminder markers, English CJK, Japanese Chinese parentheticals, 999 digits, d2 care split, A&E vs same-day paths, and brand/guarantee/contact patterns.
4. Probed every `.m4a` with `afinfo`. Compared duration and byte size with the manifest. Compared each manifest `hash` with SHA-256 of the raw script JSON, which is the hash `scripts/generate-audio.mjs` writes (`hashScriptText`).
5. Ran this branch’s `check-mchk-compliance.mjs --root` against a temp tree that combined this worktree’s canonical topic files with the extracted scripts. Ran `audio-script-review.test.mjs` with those scripts present. Ran `findAudio999Violations` for all 40 scripts.

Minimum size used by the synthesiser: `MIN_AUDIO_BYTES = 5 KiB`. All 40 files are well above that floor (smallest: cmn/d5, 141,982 B).

This audit did **not** listen-check pronunciation, Cantonese colloquial accuracy, or TTS glitches. File integrity and script text only.

## File stats

All 40 files exist. Format on every track: **1 ch, 24,000 Hz, AAC**, about **24 kbps** (measured 23,738–24,276 bit/s). Engine on every manifest row: **edge-tts**. Manifest `generatedAt`: `2026-12-22T04:30:01.255Z`. Script-JSON hash, byte count, and duration match the manifest on all 40 tracks. Total payload: **8,724,156 B**, **2,760.720 s**.

The manifest `hash` is SHA-256 of the raw script JSON, not of the `.m4a` bytes. Byte size on the manifest is the `.m4a` size.

| Topic | Lang | Script chars | m4a bytes | Duration (s) | Bit rate | Script hash | Bytes | AAC 24 kHz mono |
|---|---|---:|---:|---:|---:|---|---|---|
| d1 | yue | 272 | 244834 | 77.184 | 24063 | yes | yes | yes |
| d1 | cmn | 272 | 181499 | 57.264 | 24159 | yes | yes | yes |
| d1 | en | 940 | 197026 | 63.480 | 23762 | yes | yes | yes |
| d1 | ja | 381 | 233722 | 74.136 | 23861 | yes | yes | yes |
| d2 | yue | 332 | 305977 | 97.656 | 24036 | yes | yes | yes |
| d2 | cmn | 334 | 230714 | 71.880 | 24276 | yes | yes | yes |
| d2 | en | 1219 | 255367 | 81.312 | 23887 | yes | yes | yes |
| d2 | ja | 509 | 317115 | 101.280 | 24055 | yes | yes | yes |
| d3 | yue | 248 | 227695 | 71.712 | 23998 | yes | yes | yes |
| d3 | cmn | 246 | 165052 | 51.840 | 24147 | yes | yes | yes |
| d3 | en | 914 | 190781 | 61.056 | 23874 | yes | yes | yes |
| d3 | ja | 371 | 233690 | 73.776 | 23968 | yes | yes | yes |
| d4 | yue | 258 | 237689 | 74.640 | 24122 | yes | yes | yes |
| d4 | cmn | 261 | 177400 | 55.944 | 24144 | yes | yes | yes |
| d4 | en | 1007 | 216795 | 68.208 | 23950 | yes | yes | yes |
| d4 | ja | 414 | 267146 | 85.296 | 23869 | yes | yes | yes |
| d5 | yue | 205 | 184240 | 58.296 | 24111 | yes | yes | yes |
| d5 | cmn | 207 | 141982 | 44.448 | 24028 | yes | yes | yes |
| d5 | en | 715 | 156780 | 49.848 | 23791 | yes | yes | yes |
| d5 | ja | 295 | 185562 | 59.184 | 23925 | yes | yes | yes |
| d6 | yue | 258 | 236232 | 74.520 | 24007 | yes | yes | yes |
| d6 | cmn | 267 | 178823 | 56.304 | 24200 | yes | yes | yes |
| d6 | en | 962 | 200599 | 64.392 | 23859 | yes | yes | yes |
| d6 | ja | 367 | 232608 | 73.752 | 23864 | yes | yes | yes |
| d7 | yue | 248 | 231475 | 72.504 | 24146 | yes | yes | yes |
| d7 | cmn | 274 | 187103 | 58.968 | 24220 | yes | yes | yes |
| d7 | en | 1043 | 223691 | 70.416 | 23979 | yes | yes | yes |
| d7 | ja | 436 | 267955 | 84.888 | 24065 | yes | yes | yes |
| d8 | yue | 258 | 235205 | 74.328 | 23952 | yes | yes | yes |
| d8 | cmn | 258 | 169404 | 53.256 | 24162 | yes | yes | yes |
| d8 | en | 944 | 195442 | 63.000 | 23738 | yes | yes | yes |
| d8 | ja | 396 | 243966 | 76.920 | 24066 | yes | yes | yes |
| d9 | yue | 270 | 245513 | 77.496 | 24040 | yes | yes | yes |
| d9 | cmn | 278 | 188193 | 59.256 | 24263 | yes | yes | yes |
| d9 | en | 936 | 207075 | 65.256 | 23839 | yes | yes | yes |
| d9 | ja | 458 | 273445 | 86.856 | 24026 | yes | yes | yes |
| d10 | yue | 259 | 237139 | 74.352 | 24160 | yes | yes | yes |
| d10 | cmn | 260 | 179356 | 56.640 | 24130 | yes | yes | yes |
| d10 | en | 941 | 200294 | 63.912 | 24012 | yes | yes | yes |
| d10 | ja | 372 | 239572 | 75.264 | 24117 | yes | yes | yes |

No extra pilot files beyond d1–d10 × {yue, cmn, en, ja}. Tracks are shorter than the C4 set because the opening notice was removed and the close is a single sentence.

## Notices — end only

Every script opens with the topic teaching. The first 80 characters contain none of: `不能代替註冊醫生`, `不能代替注册医生`, `以繁體中文為準`, `以繁体中文为准`, `cannot replace a registered doctor`, `Traditional Chinese`, `登録医師に代わるものではありません`, `繁体字中国語`, `公開衛生教育`, `公共卫生教育`, `public health education`, `公衆衛生の教育`.

Each close appears once, as the last sentence.

**yue (all 10):** exact KK sentence, including `公開衛生教育`, `不能代替註冊醫生`, and `以本站繁體中文版為準（eyesinfo.org），即以繁體中文為準`. `為準` appears twice inside that one close.

**cmn (all 10):** exact approved Simplified close. The body stays Simplified. The authority clause uses `繁体中文版为准`, which is the KK-approved spoken form for Mandarin after the 11:58 ruling.

**en (all 10):** exact approved English close. Zero CJK characters in the whole script, including the close. The older C4 scripts embedded `不能代替註冊醫生` in parentheses; those parentheticals are gone.

**ja (all 10):** exact approved Japanese close. No `（不能代替註冊醫生）` or `（以本站繁體中文版為準）`. Japanese kanji in the teaching body (屈折異常, 散瞳, 救急室) remain.

No script contains `再提醒一次：`, `再次提醒：`, `To repeat:`, or `繰り返しますが、`.

This branch’s scanner, run against the extracted scripts plus this worktree’s canonical topics: **0 audio-notice violations, 0 TTS-hygiene violations**. Soft warnings were only the existing `t-child` / `t-gca` literature-rate notes on `extra-topics.ts`.

## 999 accuracy

Spoken 999 count:

| Topic | yue | cmn | en | ja | Required |
|---|---:|---:|---:|---:|---|
| d1 | 0 | 0 | 0 | 0 | no |
| d2 | 0 | 0 | 0 | 0 | no |
| d3 | 0 | 0 | 0 | 0 | no |
| d4 | 1 | 1 | 1 | 1 | yes (visible 999 + `isAcuteEmergency`) |
| d5 | 0 | 0 | 0 | 0 | no |
| d6 | 0 | 0 | 0 | 0 | no |
| d7 | 0 | 0 | 0 | 0 | no |
| d8 | 1 | 1 | 1 | 1 | yes (`isAcuteEmergency`; visible body has no digits) |
| d9 | 1 | 1 | 1 | 1 | yes (visible 999) |
| d10 | 0 | 0 | 0 | 0 | no |

`findAudio999Violations`: **0**. Drop-999 topics still say 急症室 / A&E / 救急. Keep-999 topics say 致電 999 / 拨打 999 / call 999 / 999 に電話. Japanese tracks split A&E and 999 into two sentences; the meaning is the same.

| Topic | Same-day / prompt path in audio | A&E path in audio | 999 |
|---|---|---|---|
| d1 屈光不正 | New flashes or clear increase in floaters → dilated exam, ideally same day | Curtain or sudden vision drop → A&E | absent |
| d2 乾眼症 | Severe pain/photophobia, one red swollen eye with discharge, or dry mouth/joint pain/rash → doctor, ideally same day | Sudden vision loss/blindness, or severe eye pain with headache and vomiting → A&E | absent |
| d3 白內障 | Functional timing of surgery; drops cannot dissolve cataract | Sudden severe pain, nausea, cloudy cornea → acute angle closure → A&E | absent |
| d4 青光眼 | Narrow angles: tell the doctor before dilation; do not self-use dilating drops | Acute angle-closure signs → A&E; 999 if cannot travel | present |
| d5 AMD | New distortion, central dark patch, or sudden vision drop → dilated exam, ideally same day | Sudden blindness or obvious curtain → A&E | absent |
| d6 糖尿上眼 | Sudden floaters without curtain and without sudden blindness → dilated exam, ideally same day | Curtain, dark obstruction, or sudden vision drop → A&E | absent |
| d7 結膜炎 | Severe photophobia/pain, or pain after contact-lens removal → same-day ophthalmology | Severe pain with headache and vomiting, or sudden vision loss/blindness → A&E | absent |
| d8 飛蚊 | New/sudden floaters or frequent flashes → dilated exam, ideally same day; do not self-label “just floaters” | Curtain, or sudden marked vision drop / sudden blindness → A&E; 999 if cannot travel | present |
| d9 眼瞼 | Redness, severe pain, fever, vision affected, or rapidly enlarging lump → see a doctor promptly | If severe → A&E; 999 if cannot travel | present |
| d10 翼狀胬肉 | UV protection; surgery only if a doctor discusses it | Sudden vision drop, or severe eye pain with headache and vomiting → A&E | absent |

No script uses 999 for a same-day dilated path. No script tells a true A&E listener merely to “see an eye doctor soon”. d10 still adds an A&E line that the short canonical page does not print; that line has no 999, which matches PR #140.

## d2 OTC / home care vs prescription

All four d2 scripts keep the reviewed split:

- yue: 「無防腐劑人工淚液係減輕症狀嘅潤滑劑」; 「熱敷之後按摩眼瞼同清潔，係瞼板腺功能障礙常用嘅家居護理」; 「處方抗炎滴眼液同淚點塞，先要由註冊醫生按個別情況決定」
- cmn: 「无防腐剂人工泪液是减轻症状的润滑剂」; home-care lid cleaning; 「处方抗炎滴眼液和泪点塞，才由注册医生按个别情况决定」
- en: preservative-free tears as a lubricant; warm compress plus lid massage and cleaning as home care; prescription anti-inflammatory drops and punctal plugs for a registered doctor to decide
- ja: 防腐剤を含まない人工涙液 as a lubricant; 温罨法 plus lid-margin care as home care; 処方の抗炎症点眼と涙点プラグ decided by a 登録医師

None of the four still says that artificial tears and eyelid care themselves must be chosen by a registered doctor. `audio-script-review.test.mjs` d2 case: **PASS**.

## Brands, guarantees, contact, canvassing

Scanned all 40 scripts for the site brand list (Restasis, Xiidra, Lucentis, Eylea, Systane, 淚然, IOL trade names, laser platforms, etc.), guarantee/cure language (保證痊癒, 根治保證, guaranteed cure, 100% success), testimonials, WhatsApp/WeChat, booking pitches, and +852 / clinic phone patterns.

**Result: none found.**

INN/class language stays educational: artificial tears, steroid drops only with medical assessment, anti-inflammatory drops as a doctor’s decision. d1 keeps literature figures as relative risk, not personal absolute chance. d10 says recurrence varies and cannot be stated as a personal forecast. No clinic address, fees, booking, or practice links.

## Clinical drift vs canonical d1–d10

The audio tracks remain short spoken summaries. Omitted depth (AREDS2 detail, PCV, BAK, Demodex, YAG vitreolysis caveats) is expected and is not drift.

Checked for contradictions:

- d1: high myopia ≈ ≥600; relative-risk wording kept; childhood myopia management slows progression and does not shorten axial length or “cure” the prescription.
- d2: evaporative dry eye / MGD; reflex tearing can still be dry eye; OTC/home-care vs prescription split kept; red-flag split between A&E and same-day review.
- d3: cataract is lens clouding, not a peelable surface membrane; “wait until fully ripe” is not the modern rule.
- d4: high pressure ≠ glaucoma; normal-pressure glaucoma exists; lost field/fibres cannot be restored; acute angle-closure 999 path kept.
- d5: dry vs wet decided by examination; Amsler is monitoring, not a rule-out test.
- d6: early disease can be silent; interval decided by the ophthalmologist; curtain vs same-day floaters split kept.
- d7: VKC/AKC not ordinary red eye; do not self-buy steroid drops.
- d8: new flashes/floaters need dilated exam; laser for a tear is decided after that exam; established detachment is not wait-at-home for laser.
- d9: do not squeeze lid lumps; home care follows clinic instructions.
- d10: UV, lubricant, doctor-decided anti-inflammatory drops, surgery/graft only as a doctor discussion; no product sale.

No diagnosis, prescription, booking, purchase, or referral language.

## Findings to carry forward

1. C4’s opening-and-closing notice table is historical. After KK’s 11:58 ruling, notices belong only at the end.
2. C4’s scanner-mismatch note (EN “governed by…” / JA 「登録医師に代わるものではありません」) is closed on this branch: those spoken forms are accepted, and the regenerated scripts pass.
3. d8 spoken 999 remains required because `isAcuteEmergency: true`, even though the visible zh-Hant sentences omit the digits. That is the audio rule, not a body-pack rule.
4. This worktree still does not ship the 40 scripts or `.m4a` files. Merge them only in a later accepted step.

## Out of scope / not done

- Did not synthesise audio (`generate-audio.mjs --only` remains d1–d10 only; this task did not run synthesis).
- Did not edit `src/data/topics.ts`, `src/data/extra-topics.ts`, or `src/data/procedure-day-topics.ts`.
- Did not bump `CONTENT_VERSION`.
- Did not copy mistral `.m4a` files or scripts onto this branch.
- Did not listen-check the regenerated tracks.
