# Audio expansion QA 2 — batches 07–12, 31 topics, four languages

**Task:** C4D  
**Auditor:** grok-compliance  
**Date:** 2026-12-23 (HKT)  
**Source branch (read-only):** `origin/feat/mistral-i18n-and-audio-pilot` @ `032838a0a1ab6eb98fd6e944249c01038522f346`  
**Batch 07–12 files last written by:** `032838a` (`v1.85 — M-AUDIO-12 four-language audio batch`)  
**Compared with canonical topics on:** `feat/compliance-and-audio-ui` (`src/data/extra-topics.ts` and `src/data/procedure-day-topics.ts`; this audit did not edit topic copy)  
**Scope:** 124 scripts (`src/data/audio-scripts/{yue,cmn,en,ja}/` for the 31 topics below) and 124 `.m4a` files (`public/audio/{yue,cmn,en,ja}/`), plus full-manifest completeness (71 topics / 284 tracks) and `public/` payload budget

Batches audited:

| Batch | Topics |
|---|---|
| M-AUDIO-07 | `t-lube`, `t-rvo`, `t-lasik`, `t-uveitis`, `t-gldrops` |
| M-AUDIO-08 | `t-migraine`, `t-strabsx`, `t-scleritis`, `t-gca`, `t-chem` |
| M-AUDIO-09 | `t-high-myopia-pathology`, `t-keratoconus`, `t-allergy-hk`, `t-bluelight`, `t-colour-vision` |
| M-AUDIO-10 | `t-steroid-sparing`, `t-glaucoma-monitor`, `t-optic-neuritis`, `t-corneal-transplant`, `t-nystagmus` |
| M-AUDIO-11 | `t-ocular-tumours`, `t-macular-hole`, `t-erm`, `t-mlt`, `t-elt-migs`, `t-pal-stairs` |
| M-AUDIO-12 | `t-ivt-day`, `t-chalazion-day`, `t-barrier-laser`, `t-yag-cap`, `t-cataract-day` |

This is a legal and clinical education QA of the spoken expansion. It is not Cap. 231 certification and not Medical Council advice.

Binding rules used:

1. **End-only closing.** Each clip starts with the teaching content. The registered-doctor disclaimer and Traditional Chinese authority notice are spoken once, at the end. No `再提醒一次：`, `再次提醒：`, `To repeat:`, or `繰り返しますが、`.
2. **yue close, exact:** `呢個只係公開衛生教育，不能代替註冊醫生；所有資料以本站繁體中文版為準（eyesinfo.org），即以繁體中文為準。`
3. **cmn / en / ja closes, as approved for `M-AUDIO-PILOT-TTS-CLEAN`:**
   - cmn: `这只是公共卫生教育，不能代替注册医生；所有资料以本站繁体中文版为准（eyesinfo.org），即以繁体中文为准。`
   - en (zero CJK): `This is public health education only and cannot replace a registered doctor. All materials are governed by the Traditional Chinese version on eyesinfo.org.`
   - ja (zero raw Chinese parentheticals): `これは公衆衛生の教育であり、登録医師に代わるものではありません。全ての資料は eyesinfo.org の繁体字中国語版に準拠します。`
4. **Spoken 999 parity** against `loadCanonical999()` on this worktree. Audio must carry 999 when the canonical zh-Hant body contains the digits or sets `isAcuteEmergency: true`. Audio must not inject 999 on other topics. Same-day dilated paths stay 盡快（最好當日）散瞳眼底. True A&E paths that cannot travel keep 致電 999 / call 999 only where the spoken-999 rule requires it.

## Verdict

| Gate | Result |
|---|---|
| Presence (124 scripts + 124 `.m4a`) | **PASS** |
| Exact yue end-only close (31/31) | **PASS** |
| Clean end-only cmn / en / ja closes (93/93) | **PASS** |
| Zero CJK in en scripts | **PASS** |
| Zero raw Chinese parentheticals in ja scripts | **PASS** |
| Zero opening notices | **PASS** |
| Zero trailing repeats | **PASS** |
| Spoken 999 parity vs `loadCanonical999()` | **PASS** |
| Manifest script-hash, byte size, duration, AAC ~24 kbps mono, >5 KB | **PASS** |
| Manifest completeness (71/71 topics, 284/284 tracks) | **PASS** |
| This worktree’s `findAudioScriptNoticeViolations` + audio 999 scan | **PASS** (0 hits) |
| Brand names, guarantees, testimonials, clinic contact / booking | **PASS** |
| 999 / A&E vs same-day dilated paths | **PASS** |
| Clinical drift vs canonical zh-Hant topics | **PASS** (short summaries; no contradictory advice) |
| `public/audio/` + `public/` payload vs Vercel limits | **PASS** (see budget section) |

**Overall:** the 31-topic / 124-track expansion from M-AUDIO-07..12 matches the KK end-only closing, the approved cmn/en/ja closes, and spoken 999 parity. The source-branch manifest lists all 71 canonical topics and all 284 tracks. This worktree still has an empty `src/data/audio-manifest.json` and no `public/audio/` tracks, which is expected until a later merge. Do not copy the mistral `.m4a` files onto this branch in this task. Do not hand-edit manifest hashes.

## Method

1. Confirmed this worktree was clean, then fetched `origin/feat/mistral-i18n-and-audio-pilot` read-only at `032838a`. Did not check out that branch and did not copy audio into this worktree.
2. Confirmed the 124 batch 07–12 scripts and `.m4a` files are unchanged between each batch commit (`06e22eb`, `e52ac70`, `e928285`, `a5d5bae`, `4e7b6af`, `032838a`) and `032838a`.
3. Extracted all scripts, `.m4a` files, `src/data/audio-manifest.json`, and `public/` to a temp directory with `git archive`.
4. Read every batch 07–12 script in full. Checked start text, exact closing sentence, reminder markers, English CJK, Japanese Chinese parentheticals, 999 digits, A&E vs same-day paths, brand/guarantee/contact patterns, and alignment with canonical Traditional Chinese topic copy.
5. Probed every `.m4a` with `afinfo`. Compared duration and byte size with the manifest. Compared each manifest `hash` with SHA-256 of the raw script JSON, which is the hash `scripts/generate-audio.mjs` writes (`hashScriptText`). Repeated the hash/byte/engine check on all 284 tracks.
6. Ran this branch’s `check-mchk-compliance.mjs --root` against a temp tree that combined this worktree’s canonical topic files with the 124 extracted scripts. Ran `findAudio999Violations` / `listAudio999Violations` against `loadCanonical999()` on this worktree. Repeated the audio scan on all 284 extracted scripts.
7. Measured `public/` and `public/audio/` byte totals on the source branch and compared them with published Vercel static, CLI-upload, function-bundle, and GitHub file-size limits.

Minimum size used by the synthesiser: `MIN_AUDIO_BYTES = 5 KiB`. All 124 files are well above that floor (smallest: en/`t-ivt-day`, 214,874 B).

This audit did **not** listen-check pronunciation, Cantonese colloquial accuracy, or TTS glitches. File integrity and script text only.

`src/data/extra-topics.ts` and `src/data/procedure-day-topics.ts` are identical on this worktree and the source branch. `src/data/topics.ts` differs by one unrelated FLACS sentence on a core cataract topic that is outside batches 07–12.

## File stats

All 124 files exist. Format on every track: **1 ch, 24,000 Hz, AAC**, about **24 kbps** (measured 23,689–24,367 bit/s on these 124; 23,676–24,367 bit/s across all 284). Engine on every manifest row: **edge-tts**. Manifest `generatedAt` on the source branch: `2026-12-23T01:10:53.898Z`. Script-JSON hash, byte count, and duration match the manifest on all 124 tracks, and on all 284 tracks. Total payload for these 124 tracks: **36,176,586 B**, **11,467.104 s**.

The manifest `hash` is SHA-256 of the raw script JSON, not of the `.m4a` bytes. Byte size on the manifest is the `.m4a` size.

| Topic | Lang | Script chars | m4a bytes | Duration (s) | Bit rate | Script hash | Bytes | AAC 24 kHz mono |
|---|---|---:|---:|---:|---:|---|---|---|
| t-lube | yue | 297 | 268550 | 85.392 | 23976 | yes | yes | yes |
| t-lube | cmn | 370 | 253686 | 79.608 | 24230 | yes | yes | yes |
| t-lube | en | 1094 | 231774 | 73.872 | 23733 | yes | yes | yes |
| t-lube | ja | 484 | 310418 | 99.000 | 24063 | yes | yes | yes |
| t-rvo | yue | 280 | 246289 | 77.952 | 23975 | yes | yes | yes |
| t-rvo | cmn | 343 | 229278 | 71.640 | 24188 | yes | yes | yes |
| t-rvo | en | 1008 | 224296 | 70.584 | 23990 | yes | yes | yes |
| t-rvo | ja | 449 | 290305 | 92.880 | 23922 | yes | yes | yes |
| t-lasik | yue | 317 | 275494 | 87.696 | 23980 | yes | yes | yes |
| t-lasik | cmn | 359 | 243327 | 76.512 | 24120 | yes | yes | yes |
| t-lasik | en | 1154 | 248798 | 79.008 | 23918 | yes | yes | yes |
| t-lasik | ja | 450 | 283948 | 90.312 | 24037 | yes | yes | yes |
| t-uveitis | yue | 291 | 264766 | 84.120 | 23981 | yes | yes | yes |
| t-uveitis | cmn | 352 | 242900 | 76.128 | 24196 | yes | yes | yes |
| t-uveitis | en | 988 | 220843 | 70.200 | 23728 | yes | yes | yes |
| t-uveitis | ja | 421 | 266524 | 84.576 | 24014 | yes | yes | yes |
| t-gldrops | yue | 281 | 249245 | 79.032 | 23951 | yes | yes | yes |
| t-gldrops | cmn | 339 | 234255 | 73.128 | 24253 | yes | yes | yes |
| t-gldrops | en | 1096 | 230747 | 72.816 | 23967 | yes | yes | yes |
| t-gldrops | ja | 436 | 280296 | 89.352 | 23963 | yes | yes | yes |
| t-migraine | yue | 328 | 300004 | 95.664 | 24029 | yes | yes | yes |
| t-migraine | cmn | 332 | 227855 | 71.136 | 24202 | yes | yes | yes |
| t-migraine | en | 1175 | 242869 | 77.064 | 23899 | yes | yes | yes |
| t-migraine | ja | 429 | 287877 | 91.536 | 24056 | yes | yes | yes |
| t-strabsx | yue | 324 | 295057 | 93.864 | 24077 | yes | yes | yes |
| t-strabsx | cmn | 327 | 227349 | 70.920 | 24218 | yes | yes | yes |
| t-strabsx | en | 1156 | 251020 | 79.896 | 23873 | yes | yes | yes |
| t-strabsx | ja | 495 | 311515 | 99.360 | 24069 | yes | yes | yes |
| t-scleritis | yue | 345 | 316675 | 101.088 | 24060 | yes | yes | yes |
| t-scleritis | cmn | 352 | 248606 | 78.000 | 24199 | yes | yes | yes |
| t-scleritis | en | 1269 | 265229 | 84.576 | 23892 | yes | yes | yes |
| t-scleritis | ja | 523 | 339321 | 107.616 | 23980 | yes | yes | yes |
| t-gca | yue | 328 | 294206 | 93.744 | 24027 | yes | yes | yes |
| t-gca | cmn | 358 | 241623 | 75.552 | 24252 | yes | yes | yes |
| t-gca | en | 1169 | 254945 | 81.552 | 23771 | yes | yes | yes |
| t-gca | ja | 483 | 306316 | 98.112 | 23948 | yes | yes | yes |
| t-chem | yue | 313 | 286084 | 90.528 | 24169 | yes | yes | yes |
| t-chem | cmn | 330 | 228603 | 71.400 | 24199 | yes | yes | yes |
| t-chem | en | 1075 | 237124 | 74.952 | 23966 | yes | yes | yes |
| t-chem | ja | 457 | 290837 | 92.952 | 23946 | yes | yes | yes |
| t-high-myopia-pathology | yue | 380 | 340544 | 107.496 | 24099 | yes | yes | yes |
| t-high-myopia-pathology | cmn | 389 | 264205 | 83.016 | 24247 | yes | yes | yes |
| t-high-myopia-pathology | en | 1211 | 264502 | 84.072 | 23968 | yes | yes | yes |
| t-high-myopia-pathology | ja | 475 | 302417 | 96.576 | 24006 | yes | yes | yes |
| t-keratoconus | yue | 371 | 342049 | 107.736 | 24154 | yes | yes | yes |
| t-keratoconus | cmn | 372 | 256439 | 80.568 | 24208 | yes | yes | yes |
| t-keratoconus | en | 1302 | 278443 | 88.632 | 23992 | yes | yes | yes |
| t-keratoconus | ja | 569 | 355140 | 112.416 | 24086 | yes | yes | yes |
| t-allergy-hk | yue | 356 | 325960 | 104.136 | 24074 | yes | yes | yes |
| t-allergy-hk | cmn | 368 | 251019 | 78.744 | 24221 | yes | yes | yes |
| t-allergy-hk | en | 1220 | 267367 | 84.840 | 24021 | yes | yes | yes |
| t-allergy-hk | ja | 537 | 333407 | 105.792 | 23949 | yes | yes | yes |
| t-bluelight | yue | 417 | 380703 | 120.768 | 24112 | yes | yes | yes |
| t-bluelight | cmn | 421 | 281278 | 88.656 | 24247 | yes | yes | yes |
| t-bluelight | en | 1405 | 289884 | 91.896 | 24141 | yes | yes | yes |
| t-bluelight | ja | 656 | 390336 | 124.008 | 24103 | yes | yes | yes |
| t-colour-vision | yue | 362 | 328638 | 104.592 | 24170 | yes | yes | yes |
| t-colour-vision | cmn | 361 | 248401 | 77.832 | 24231 | yes | yes | yes |
| t-colour-vision | en | 1256 | 267186 | 85.128 | 23920 | yes | yes | yes |
| t-colour-vision | ja | 530 | 343362 | 109.032 | 23967 | yes | yes | yes |
| t-steroid-sparing | yue | 384 | 350258 | 110.952 | 24049 | yes | yes | yes |
| t-steroid-sparing | cmn | 403 | 269092 | 84.672 | 24232 | yes | yes | yes |
| t-steroid-sparing | en | 1430 | 302502 | 96.024 | 24152 | yes | yes | yes |
| t-steroid-sparing | ja | 597 | 367885 | 116.664 | 24079 | yes | yes | yes |
| t-glaucoma-monitor | yue | 368 | 336311 | 105.600 | 24207 | yes | yes | yes |
| t-glaucoma-monitor | cmn | 458 | 305217 | 96.552 | 24249 | yes | yes | yes |
| t-glaucoma-monitor | en | 1583 | 336941 | 106.752 | 23993 | yes | yes | yes |
| t-glaucoma-monitor | ja | 541 | 349916 | 110.928 | 24034 | yes | yes | yes |
| t-optic-neuritis | yue | 421 | 383501 | 121.464 | 24160 | yes | yes | yes |
| t-optic-neuritis | cmn | 432 | 297470 | 93.936 | 24261 | yes | yes | yes |
| t-optic-neuritis | en | 1539 | 334180 | 105.648 | 24036 | yes | yes | yes |
| t-optic-neuritis | ja | 578 | 367967 | 117.000 | 24015 | yes | yes | yes |
| t-corneal-transplant | yue | 347 | 318823 | 101.448 | 24149 | yes | yes | yes |
| t-corneal-transplant | cmn | 461 | 321972 | 101.664 | 24346 | yes | yes | yes |
| t-corneal-transplant | en | 1577 | 344774 | 110.352 | 23782 | yes | yes | yes |
| t-corneal-transplant | ja | 499 | 322448 | 102.696 | 24140 | yes | yes | yes |
| t-nystagmus | yue | 401 | 371054 | 117.528 | 24120 | yes | yes | yes |
| t-nystagmus | cmn | 481 | 331207 | 104.592 | 24367 | yes | yes | yes |
| t-nystagmus | en | 1820 | 390209 | 124.056 | 24086 | yes | yes | yes |
| t-nystagmus | ja | 542 | 359229 | 113.976 | 24040 | yes | yes | yes |
| t-ocular-tumours | yue | 352 | 326807 | 104.400 | 24080 | yes | yes | yes |
| t-ocular-tumours | cmn | 367 | 249875 | 78.408 | 24210 | yes | yes | yes |
| t-ocular-tumours | en | 1297 | 277101 | 87.984 | 24044 | yes | yes | yes |
| t-ocular-tumours | ja | 527 | 321091 | 102.528 | 24065 | yes | yes | yes |
| t-macular-hole | yue | 352 | 318384 | 101.064 | 24206 | yes | yes | yes |
| t-macular-hole | cmn | 360 | 243826 | 76.512 | 24172 | yes | yes | yes |
| t-macular-hole | en | 1317 | 285494 | 90.552 | 24106 | yes | yes | yes |
| t-macular-hole | ja | 540 | 339572 | 108.024 | 23913 | yes | yes | yes |
| t-erm | yue | 352 | 315892 | 100.104 | 24234 | yes | yes | yes |
| t-erm | cmn | 359 | 242903 | 75.984 | 24251 | yes | yes | yes |
| t-erm | en | 1324 | 280161 | 89.808 | 23837 | yes | yes | yes |
| t-erm | ja | 562 | 349648 | 111.072 | 23978 | yes | yes | yes |
| t-mlt | yue | 333 | 290285 | 92.136 | 24109 | yes | yes | yes |
| t-mlt | cmn | 337 | 225697 | 70.392 | 24221 | yes | yes | yes |
| t-mlt | en | 1186 | 256989 | 81.408 | 24009 | yes | yes | yes |
| t-mlt | ja | 507 | 308146 | 98.208 | 24076 | yes | yes | yes |
| t-elt-migs | yue | 386 | 318291 | 101.280 | 24147 | yes | yes | yes |
| t-elt-migs | cmn | 391 | 244904 | 76.800 | 24190 | yes | yes | yes |
| t-elt-migs | en | 1363 | 285740 | 91.152 | 23970 | yes | yes | yes |
| t-elt-migs | ja | 576 | 343525 | 108.624 | 24073 | yes | yes | yes |
| t-pal-stairs | yue | 283 | 259617 | 82.104 | 24065 | yes | yes | yes |
| t-pal-stairs | cmn | 333 | 230215 | 72.144 | 24135 | yes | yes | yes |
| t-pal-stairs | en | 1205 | 254058 | 80.592 | 23972 | yes | yes | yes |
| t-pal-stairs | ja | 492 | 293715 | 93.504 | 24050 | yes | yes | yes |
| t-ivt-day | yue | 310 | 282663 | 89.448 | 24152 | yes | yes | yes |
| t-ivt-day | cmn | 318 | 216105 | 67.248 | 24202 | yes | yes | yes |
| t-ivt-day | en | 1013 | 214874 | 67.464 | 23980 | yes | yes | yes |
| t-ivt-day | ja | 425 | 273364 | 86.568 | 24102 | yes | yes | yes |
| t-chalazion-day | yue | 378 | 352316 | 110.904 | 24207 | yes | yes | yes |
| t-chalazion-day | cmn | 383 | 261424 | 82.248 | 24203 | yes | yes | yes |
| t-chalazion-day | en | 1325 | 284878 | 90.984 | 23939 | yes | yes | yes |
| t-chalazion-day | ja | 616 | 379659 | 120.744 | 24051 | yes | yes | yes |
| t-barrier-laser | yue | 356 | 324505 | 103.800 | 24041 | yes | yes | yes |
| t-barrier-laser | cmn | 364 | 247310 | 77.640 | 24185 | yes | yes | yes |
| t-barrier-laser | en | 1172 | 248920 | 79.176 | 23879 | yes | yes | yes |
| t-barrier-laser | ja | 525 | 324725 | 103.848 | 24048 | yes | yes | yes |
| t-yag-cap | yue | 350 | 318367 | 101.832 | 24022 | yes | yes | yes |
| t-yag-cap | cmn | 363 | 244762 | 76.824 | 24175 | yes | yes | yes |
| t-yag-cap | en | 1183 | 253483 | 81.336 | 23689 | yes | yes | yes |
| t-yag-cap | ja | 529 | 328144 | 104.784 | 24093 | yes | yes | yes |
| t-cataract-day | yue | 418 | 381292 | 121.008 | 24100 | yes | yes | yes |
| t-cataract-day | cmn | 426 | 293036 | 92.592 | 24224 | yes | yes | yes |
| t-cataract-day | en | 1450 | 314584 | 101.088 | 23895 | yes | yes | yes |
| t-cataract-day | ja | 535 | 349149 | 111.024 | 23951 | yes | yes | yes |

A few tracks run slightly past the 70–110 s drafting aim (`t-bluelight` yue/ja, `t-optic-neuritis` yue, `t-nystagmus` yue/en/ja, `t-chalazion-day` yue/ja, `t-cataract-day` yue/ja). That is a length note, not a compliance fail.

## Notices — end only

Every script opens with the topic teaching. The first 80 characters contain none of: `不能代替註冊醫生`, `不能代替注册医生`, `以繁體中文為準`, `以繁体中文为准`, `cannot replace a registered doctor`, `Traditional Chinese`, `登録医師に代わるものではありません`, `繁体字中国語`, `公開衛生教育`, `公共卫生教育`, `public health education`, `公衆衛生の教育`.

Each close appears once, as the last sentence.

**yue (all 31):** exact KK sentence, including `公開衛生教育`, `不能代替註冊醫生`, and `以本站繁體中文版為準（eyesinfo.org），即以繁體中文為準`. `為準` appears twice inside that one close.

**cmn (all 31):** exact approved Simplified close. The body stays Simplified. The authority clause uses `繁体中文版为准`.

**en (all 31):** exact approved English close. Zero CJK characters in the whole script, including the close.

**ja (all 31):** exact approved Japanese close. No `（不能代替註冊醫生）` or `（以本站繁體中文版為準）`. The only Japanese parenthetical in these 31 scripts is `（回復しても）` on `t-gca`, a teaching gloss, not a raw Chinese legal phrase.

No script contains `再提醒一次：`, `再次提醒：`, `To repeat:`, or `繰り返しますが、`.

This branch’s scanner, run against the extracted 124 scripts plus this worktree’s canonical topics: **0 audio-notice violations, 0 TTS-hygiene violations**. Soft warnings were only the existing `t-child` / `t-gca` literature-rate notes on `extra-topics.ts`. The same scanner on all 284 extracted scripts: **0 banned phrases**.

## 999 accuracy

`loadCanonical999()` on this worktree: spoken 999 is required when the visible zh-Hant body contains `999` **or** the topic sets `isAcuteEmergency: true`.

Spoken 999 count:

| Topic | yue | cmn | en | ja | body 999 | `isAcuteEmergency` | Audio 999 required |
|---|---:|---:|---:|---:|---|---|---|
| t-lube | 0 | 0 | 0 | 0 | no | no | no |
| t-rvo | 1 | 1 | 1 | 1 | yes | yes | yes |
| t-lasik | 0 | 0 | 0 | 0 | no | no | no |
| t-uveitis | 0 | 0 | 0 | 0 | no | no | no |
| t-gldrops | 0 | 0 | 0 | 0 | no | no | no |
| t-migraine | 0 | 0 | 0 | 0 | no | no | no |
| t-strabsx | 1 | 1 | 1 | 1 | yes | no | yes |
| t-scleritis | 0 | 0 | 0 | 0 | no | no | no |
| t-gca | 1 | 1 | 1 | 1 | yes | yes | yes |
| t-chem | 1 | 1 | 1 | 1 | yes | yes | yes |
| t-high-myopia-pathology | 1 | 1 | 1 | 1 | yes | no | yes |
| t-keratoconus | 1 | 1 | 1 | 1 | yes | no | yes |
| t-allergy-hk | 1 | 1 | 1 | 1 | yes | no | yes |
| t-bluelight | 1 | 1 | 1 | 1 | yes | no | yes |
| t-colour-vision | 1 | 1 | 1 | 1 | yes | no | yes |
| t-steroid-sparing | 1 | 1 | 1 | 1 | yes | no | yes |
| t-glaucoma-monitor | 1 | 1 | 1 | 1 | yes | no | yes |
| t-optic-neuritis | 1 | 1 | 1 | 1 | yes | no | yes |
| t-corneal-transplant | 1 | 1 | 1 | 1 | yes | no | yes |
| t-nystagmus | 1 | 1 | 1 | 1 | yes | no | yes |
| t-ocular-tumours | 1 | 1 | 1 | 1 | yes | no | yes |
| t-macular-hole | 1 | 1 | 1 | 1 | yes | no | yes |
| t-erm | 1 | 1 | 1 | 1 | yes | no | yes |
| t-mlt | 1 | 1 | 1 | 1 | yes | no | yes |
| t-elt-migs | 1 | 1 | 1 | 1 | yes | no | yes |
| t-pal-stairs | 0 | 0 | 0 | 0 | no | no | no |
| t-ivt-day | 1 | 1 | 1 | 1 | yes | no | yes |
| t-chalazion-day | 2 | 2 | 2 | 2 | yes | no | yes |
| t-barrier-laser | 1 | 1 | 1 | 1 | yes | no | yes |
| t-yag-cap | 1 | 1 | 1 | 1 | yes | no | yes |
| t-cataract-day | 2 | 2 | 2 | 1 | yes | no | yes |

`findAudio999Violations` / `listAudio999Violations` on the 124 scripts: **0**. The same audio scan on all 284 extracted scripts: **0**.

Keep-999 topics keep 立即急症室 / A&E / 救急 and, where the canonical page already says so, 致電 999 / call 999 for cannot-travel. Same-day dilated or same-day specialist paths stay off 999:

- **t-rvo:** sudden black patch or severe vision loss → A&E; cannot travel → 999. Vein blockage without red flags → same-day dilated fundus and OCT.
- **t-strabsx:** post-op severe pain, sudden vision drop, heavy pus, corneal clouding, or fever → A&E; cannot travel → 999.
- **t-gca:** any new visual symptom, including brief monocular black-out even after recovery → A&E; cannot travel → 999. Systemic clues without new visual symptoms → same-day specialist, not 999.
- **t-chem:** rinse 20–30 minutes and go to A&E while rinsing; cannot travel → 999.
- **t-high-myopia-pathology:** spreading curtain, sudden central drop with distortion, or sudden one-eye loss with pain/headache/nausea → A&E / 999. New flashes or clearly more floaters → same-day dilated exam.
- **t-keratoconus:** suspected acute hydrops → A&E / 999. Rapid prescription change → same-day specialist.
- **t-allergy-hk:** severe pain with headache and vomiting, or sudden vision loss → A&E / 999. Contact-lens red pain and marked photophobia → same-day assessment.
- **t-bluelight:** sudden vision drop, field defect, or many new floaters/flashes → A&E / 999, matching this page’s canonical warn (this topic’s body already sends those signs to A&E).
- **t-colour-vision:** sudden colour change with sudden vision loss, field loss, diplopia, severe headache, or eye pain with nausea → A&E / 999. New acquired colour change alone → same-day assessment.
- **t-steroid-sparing:** sudden vision loss, severe pain with headache and vomiting, or post-treatment severe pain / sudden vision drop / heavy pus → A&E / 999, matching the canonical emergency list. Herpes-like blisters stay prompt eye assessment.
- **t-glaucoma-monitor:** acute angle-closure or sudden vision loss → A&E / 999. New field loss without emergency flags → prompt ophthalmology.
- **t-optic-neuritis:** severe headache, vomiting, limb weakness, diplopia, or altered consciousness → A&E / 999. Isolated vision/colour/pain-on-movement change → prompt ophthalmology.
- **t-corneal-transplant:** severe pain, heavy discharge, or sudden vision drop → A&E / 999. RSVP signs → contact the operating doctor or A&E, without self-increasing drops.
- **t-nystagmus:** new nystagmus with asymmetry, diplopia, severe vertigo, vomiting, unsteady gait, limb weakness, severe headache, or altered consciousness → A&E / 999. New nystagmus without those flags → prompt ophthalmology. Stable infantile nystagmus is not automatic A&E.
- **t-ocular-tumours:** severe eye pain with nausea/vomiting, sudden severe vision loss, or unstable whole-body state → A&E / 999. Child white pupil → prompt paediatric dilated exam.
- **t-macular-hole / t-erm:** curtain, large field loss, or sudden blindness → A&E / 999. New flashes/floaters without curtain → same-day dilated exam. New central distortion from a macular hole → same-day assessment.
- **t-mlt / t-elt-migs:** curtain, sudden vision loss, or severe pain with headache/vomiting/rainbows → A&E / 999. Do not wait for a routine clinic or self-use dilating drops.
- **t-ivt-day / t-barrier-laser / t-yag-cap:** post-procedure pain, sudden vision drop, curtain, or sudden blindness → A&E / 999. New flashes/floaters without those flags → same-day assessment.
- **t-chalazion-day:** sudden severe pain or sudden vision drop → A&E / 999. Very red painful swollen lid, fever, or rapidly enlarging lump → same-day review; severe or cannot travel → 999 / A&E. Two spoken 999s match the two emergency paths.
- **t-cataract-day:** endophthalmitis signs and curtain/sudden blindness/sudden severe pain → A&E / 999. Yue/cmn/en speak 999 twice; ja speaks 999 once on the first emergency path and still sends the second path to A&E. Presence is what parity requires.

Drop-999 topics still keep 立即急症室 / A&E / 救急 where the canonical page already says that (`t-lube`, `t-lasik`, `t-uveitis`, `t-gldrops`, `t-migraine`, `t-scleritis`). `t-pal-stairs` stays a fitting-review path, not A&E. Same-day paths on `t-lasik`, `t-uveitis`, `t-high-myopia-pathology`, `t-keratoconus`, `t-allergy-hk`, `t-macular-hole`, `t-erm`, and the procedure-day pages do not send the listener to 999.

No keep-999 script tells a true A&E listener merely to “see an eye doctor soon”.

## Brands, guarantees, contact, canvassing

Scanned all 124 scripts for the site brand list (Restasis, Xiidra, Lucentis, Eylea, Systane, 淚然, IOL trade names, laser platforms, glaucoma-stent trade names, etc.), guarantee/cure language (保證痊癒, 根治保證, guaranteed cure, 100% success), testimonials, WhatsApp/WeChat, booking pitches, and +852 / clinic phone patterns.

**Result: none found.**

INN/class language stays educational: ciclosporin, tacrolimus, prostaglandin analogues, beta-blockers, anti-VEGF as a class, riboflavin plus UVA for cross-linking. `t-lasik`, `t-mlt`, `t-elt-migs`, and `t-cataract-day` list procedure or optical classes and state that no product names or rankings are given. `t-bluelight` treats blue-blocking glasses as an unsupported product claim, not a sale. `t-pal-stairs` sends a persistent fitting problem back to the original dispenser, not a named shop. No clinic address, fees, booking, or practice links.

Bare `保證` / `保证` / `guaranteed` / `保証` appears only in negated education (`不能保證`, `不能保证治愈`, `not guaranteed`), which the scanner allows. Bare `根治` appears only as `唔係根治` / `不能根治`.

## Clinical drift vs canonical topics

The audio tracks remain short spoken summaries. Omitted depth (SUN tables, COMS, ONTT numbers, Beaver Dam rates, LiGHT figures, PAL fitting-height detail) is expected and is not drift.

Checked for contradictions:

- **t-lube:** lubricants ease symptoms and do not cure MGD or Sjögren; preservative-free drops are still lubricants; punctal plugs and anti-inflammatory drops need a doctor; sudden vision loss or pain with headache/vomiting → A&E.
- **t-rvo:** vein vs artery split kept; GCA must be excluded in older adults with temple/jaw/shoulder clues; no drop can reopen a newly blocked artery; do not massage the eye.
- **t-lasik:** reshapes cornea, does not shorten the eye or remove high-myopia fundus risk; no “never glasses again”; post-op red painful photophobia without sudden blindness → same-day assessment.
- **t-uveitis:** do not use leftover steroids or other-specialty medicines as drops; infection must be excluded first; new flashes/floaters without curtain → same-day dilated exam is on the canonical page and omitted from the short audio, which is omission rather than reversal.
- **t-gldrops:** five mechanism classes; do not change dose, stop, or lend leftovers; acute angle-closure signs → A&E.
- **t-migraine:** typical binocular aura vs one-eye sudden blur; thunderclap headache and stroke signs → A&E; do not treat raised intracranial pressure by self-stopping contraception. Canonical page has no 999 digits, and audio correctly omits 999.
- **t-strabsx:** alignment surgery is not a stereo-vision guarantee; leftover steroids must not be added; 999 cannot-travel line kept.
- **t-scleritis:** episcleritis vs scleritis kept distinct; infection excluded before immunosuppression; necrotising pain → A&E or same-day emergency eye care. Canonical page has no 999 digits, and audio correctly omits 999.
- **t-gca:** visual symptoms → A&E immediately; do not wait for biopsy; do not start steroids yourself.
- **t-chem:** rinse first, rinse on the way, no home neutralising experiment, no waiting for a private clinic.
- **t-high-myopia-pathology:** relative-risk education, not a personal probability; curtain vs same-day flashes kept split; anti-VEGF or surgery is not universal.
- **t-keratoconus:** rigid lenses improve optics and do not stop progression; cross-linking does not promise normal vision; hydrops → A&E.
- **t-allergy-hk:** Hong Kong indoor triggers; do not buy steroid drops for itch; environment measures do not replace red-flag care.
- **t-bluelight:** ordinary screen use is not shown to damage the retina; digital strain is the usual explanation; no need to buy blue-blocking glasses for that claim.
- **t-colour-vision:** congenital vs acquired; online self-tests unreliable; this site does not decide job or driving fitness.
- **t-steroid-sparing:** prescription classes only; tacrolimus eyelid use is off-label and not eye drops; under-twos generally not used; do not self-switch from steroids.
- **t-glaucoma-monitor:** target pressure is individual; report colours are not a verdict; lost field usually does not return; do not self-adjust drops.
- **t-optic-neuritis:** not every case is multiple sclerosis; trial results are not a personal prognosis; neurological red flags → A&E / 999.
- **t-corneal-transplant:** rejection risk is never zero; registry survival is not a personal prognosis; do not self-increase drops for RSVP.
- **t-nystagmus:** infantile vs acquired; surgery aims at head posture, not a cure guarantee.
- **t-ocular-tumours:** painless does not mean harmless; child white pupil needs prompt dilated exam; no survival guarantee.
- **t-macular-hole / t-erm:** hole types differ; ERM is not automatic surgery; closure or peel is not guaranteed.
- **t-mlt / t-elt-migs:** class comparison without ranking; lost field cannot be restored; minimally invasive is not risk-free.
- **t-pal-stairs:** progressive-lens optics, not a fitting error; chin tuck, handrail, lighting; persistent distortion → original dispenser. Not an A&E path.
- **t-ivt-day:** suitability and registered medicine choice belong to the ophthalmologist; expected mild effects vs endophthalmitis split kept.
- **t-chalazion-day:** not every lump needs incision; do not cut or squeeze at home.
- **t-barrier-laser:** cannot reattach a detached retina; not every tear needs laser.
- **t-yag-cap:** posterior capsule opacity is not a returning cataract; not every later blur needs laser.
- **t-cataract-day:** optical classes only; today’s clarity is not the final result; glasses may still be needed.

A few language tracks add a short teaching gloss that the matching yue track omits (`t-lube` cmn tear-film layers and opened single-dose vials; `t-rvo` cmn neovascular glaucoma; `t-lasik` cmn surface ablation haze; `t-uveitis` cmn anterior vs posterior presentation; `t-gldrops` cmn fixed combinations and systemic carbonic-anhydrase inhibitors; `t-pal-stairs` cmn/en/ja swim effect; `t-nystagmus` cmn/en movement directions). Those additions restate canonical teaching and do not reverse advice.

No diagnosis, prescription, booking, purchase, or referral language.

## Manifest completeness and payload budget

Source-branch `src/data/audio-manifest.json`:

| Item | Count / size |
|---|---|
| Canonical topics on this worktree | 71 |
| Manifest topics | 71 |
| Manifest tracks | 284 |
| Scripts on disk | 284 |
| `.m4a` on disk | 284 |
| Missing topic or language rows | 0 |
| Hash / byte / engine mismatches on 284 tracks | 0 |

Payload on `origin/feat/mistral-i18n-and-audio-pilot` @ `032838a`:

| Set | Bytes | MiB | Duration (s) |
|---|---:|---:|---:|
| d1–d10 pilot (40 tracks) | 8,724,156 | 8.32 | 2,760.720 |
| Batches 01–06 (120 tracks) | 33,407,037 | 31.86 | 10,604.496 |
| Batches 07–12 (124 tracks) | 36,176,586 | 34.50 | 11,467.104 |
| All `public/audio/` (284 tracks) | 78,307,779 | 74.68 | 24,832.320 |
| Non-audio `public/` | 8,786,949 | 8.38 | — |
| All `public/` (360 files) | 87,094,728 | 83.06 | — |
| Git tree of the source branch | 91,798,377 | 87.55 | — |

Largest `public/` file: `vendor/three/0.180.0/build/three.core.js` at 1,403,455 B. Largest batch 07–12 track: ja/`t-bluelight` at 390,336 B. No file exceeds GitHub’s 50 MB warning or 100 MB hard limit.

Vercel limits used for this check ([Limits](https://vercel.com/docs/limits), [Functions limits](https://vercel.com/docs/functions/limitations)):

| Limit | Value | This payload |
|---|---|---|
| CLI static source upload, Hobby | 100 MB | Git tree 87.55 MB — under, with little spare if someone CLI-uploads the whole repo |
| CLI static source upload, Pro | 1 GB | under |
| Per-file Drop / CLI static | 100 MB | largest file 1.34 MB |
| Function uncompressed bundle | 250 MB | audio is served from `public/`; this worktree does not `fs`-read `public/audio/` into a function |
| Build time | 45 min | not measured here; 284 static tracks do not add a compile step |
| Output files created during a Git build | no published upper cap | 360 `public/` files |

eyesinfo.org deploys from GitHub `philosopherkk/eyesinfo`, not from a CLI upload. The 100 MB Hobby CLI-upload figure is still the tightest published static-source number, and the current source-branch tree sits under it. After a later merge, keep `public/audio/` as static files and do not trace those tracks into a serverless function.

This worktree’s `public/` is 8.5 MB and 76 files, with no `public/audio/` tracks.

## Findings to carry forward

1. Spoken 999 on `t-rvo`, `t-gca`, and `t-chem` is required both because the visible body contains `999` and because those topics set `isAcuteEmergency: true`.
2. `t-chalazion-day` speaks 999 twice (sudden severe pain / vision drop, and severe lid infection that cannot travel). `t-cataract-day` yue/cmn/en speak 999 twice (endophthalmitis path and curtain / sudden blindness / sudden severe pain). Presence is what parity requires.
3. `t-cataract-day` ja speaks 999 once. The second emergency sentence still sends the listener to A&E. That is a language-count difference, not a dropped-999 fail.
4. `t-bluelight` sends many new floaters or flashes to A&E / 999 because that topic’s canonical warn already does so. Other retina pages keep the same-day dilated split. Audio follows each page.
5. This worktree still does not ship the expansion scripts or `.m4a` files. Merge them only in a later accepted step.
6. A later merge of the 284 tracks will add about 74.7 MiB under `public/audio/`. Recheck the Git-tree size against the 100 MB Hobby CLI-upload figure if anyone deploys outside the GitHub path.

## Out of scope / not done

- Did not synthesise audio (`generate-audio.mjs --only` remains d1–d10 only on this branch; this task did not run synthesis).
- Did not edit `src/data/topics.ts`, `src/data/extra-topics.ts`, or `src/data/procedure-day-topics.ts`.
- Did not bump `CONTENT_VERSION`.
- Did not copy mistral `.m4a` files or scripts onto this branch.
- Did not listen-check the expansion tracks.
- Did not re-audit batches 01–06 (see `audio-expansion-qa-1.md`).
- Did not treat the pre-existing `src/i18n/topics-ja.ts` `t-drops` 999 body-pack drift on this worktree as an audio finding. That locale-pack issue is outside batches 07–12.
