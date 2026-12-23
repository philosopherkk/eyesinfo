# Audio expansion QA 1 — batches 01–06, 30 topics, four languages

**Task:** C4C  
**Auditor:** grok-compliance  
**Date:** 2026-12-22 (HKT)  
**Source branch (read-only):** `origin/feat/mistral-i18n-and-audio-pilot` @ `e52ac704a7673741d001894d494aef281692d822`  
**Batch 01–06 files last written by:** `1c373830bcee6db1b62a68a19b83c6f03bbc8007` (`M-AUDIO-06 — draft and synthesize 4-lang audio batch 06`)  
**Compared with canonical topics on:** `feat/compliance-and-audio-ui` (`src/data/topics.ts` and `src/data/extra-topics.ts`; this audit did not edit topic copy)  
**Scope:** 120 scripts (`src/data/audio-scripts/{yue,cmn,en,ja}/` for the 30 topics below) and 120 `.m4a` files (`public/audio/{yue,cmn,en,ja}/`)

Batches audited:

| Batch | Topics |
|---|---|
| M-AUDIO-01 | `t-allergy`, `t-vegf`, `t-chalazion`, `t-myopia`, `t-cataract` |
| M-AUDIO-02 | `t-warm`, `t-demodex`, `t-dry`, `t-drops`, `t-iol` |
| M-AUDIO-03 | `t-early`, `t-yag`, `t-mfiol`, `t-octm`, `t-presbyopia` |
| M-AUDIO-04 | `t-tacrolimus-eyelid`, `t-ptk`, `t-rd`, `t-entropion`, `t-epiblepharon` |
| M-AUDIO-05 | `t-ptosis`, `t-nldo`, `t-strab`, `t-child`, `t-cl` |
| M-AUDIO-06 | `t-steroid`, `t-ted`, `t-roles`, `t-dilate`, `t-pterygium` |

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
| Presence (120 scripts + 120 `.m4a`) | **PASS** |
| Exact yue end-only close (30/30) | **PASS** |
| Clean end-only cmn / en / ja closes (90/90) | **PASS** |
| Zero CJK in en scripts | **PASS** |
| Zero raw Chinese parentheticals in ja scripts | **PASS** |
| Zero opening notices | **PASS** |
| Zero trailing repeats | **PASS** |
| Spoken 999 parity vs `loadCanonical999()` | **PASS** |
| Manifest script-hash, byte size, duration, AAC ~24 kbps mono, >5 KB | **PASS** |
| This worktree’s `findAudioScriptNoticeViolations` + audio 999 scan | **PASS** (0 hits) |
| Brand names, guarantees, testimonials, clinic contact / booking | **PASS** |
| 999 / A&E vs same-day dilated paths | **PASS** |
| Clinical drift vs canonical zh-Hant topics | **PASS** (short summaries; no contradictory advice) |

**Overall:** the 30-topic / 120-track expansion from M-AUDIO-01..06 matches the KK end-only closing, the approved cmn/en/ja closes, and spoken 999 parity. This worktree still has an empty `src/data/audio-manifest.json` and no `public/audio/` tracks, which is expected until a later merge. Do not copy the mistral `.m4a` files onto this branch in this task. Do not hand-edit manifest hashes.

## Method

1. Confirmed this worktree was clean, then fetched `origin/feat/mistral-i18n-and-audio-pilot` read-only at `e52ac70`. Did not check out that branch and did not copy audio into this worktree.
2. Confirmed the 120 batch 01–06 scripts and `.m4a` files are unchanged between `1c37383` (end of M-AUDIO-06) and `e52ac70` (later batches 07–08 only added other topics).
3. Extracted all 120 JSON scripts, 120 `.m4a` files, and `src/data/audio-manifest.json` to a temp directory with `git archive`.
4. Read every script in full. Checked start text, exact closing sentence, reminder markers, English CJK, Japanese Chinese parentheticals, 999 digits, A&E vs same-day paths, brand/guarantee/contact patterns, and alignment with canonical Traditional Chinese topic copy.
5. Probed every `.m4a` with `afinfo`. Compared duration and byte size with the manifest. Compared each manifest `hash` with SHA-256 of the raw script JSON, which is the hash `scripts/generate-audio.mjs` writes (`hashScriptText`).
6. Ran this branch’s `check-mchk-compliance.mjs --root` against a temp tree that combined this worktree’s canonical topic files with the 120 extracted scripts. Ran `findAudio999Violations` / `listAudio999Violations` against `loadCanonical999()` on this worktree.

Minimum size used by the synthesiser: `MIN_AUDIO_BYTES = 5 KiB`. All 120 files are well above that floor (smallest: cmn/`t-mfiol`, 191,271 B).

This audit did **not** listen-check pronunciation, Cantonese colloquial accuracy, or TTS glitches. File integrity and script text only.

## File stats

All 120 files exist. Format on every track: **1 ch, 24,000 Hz, AAC**, about **24 kbps** (measured 23,676–24,361 bit/s). Engine on every manifest row: **edge-tts**. Manifest `generatedAt` on the source branch: `2026-12-22T14:08:42.519Z`. Script-JSON hash, byte count, and duration match the manifest on all 120 tracks. Total payload for these 120 tracks: **33,407,037 B**, **10,604.496 s**.

The manifest `hash` is SHA-256 of the raw script JSON, not of the `.m4a` bytes. Byte size on the manifest is the `.m4a` size.

The source-branch manifest currently lists 50 topics (d1–d10 plus 40 expansion topics through batch 08). This audit covers only the 30 batch 01–06 topics.

| Topic | Lang | Script chars | m4a bytes | Duration (s) | Bit rate | Script hash | Bytes | AAC 24 kHz mono |
|---|---|---:|---:|---:|---:|---|---|---|
| t-allergy | yue | 319 | 287403 | 91.944 | 23914 | yes | yes | yes |
| t-allergy | cmn | 331 | 228533 | 71.112 | 24293 | yes | yes | yes |
| t-allergy | en | 1130 | 242905 | 76.896 | 23956 | yes | yes | yes |
| t-allergy | ja | 460 | 285656 | 91.296 | 23929 | yes | yes | yes |
| t-vegf | yue | 363 | 326373 | 104.544 | 24007 | yes | yes | yes |
| t-vegf | cmn | 364 | 249926 | 78.312 | 24242 | yes | yes | yes |
| t-vegf | en | 1347 | 284767 | 90.912 | 23952 | yes | yes | yes |
| t-vegf | ja | 509 | 333000 | 105.048 | 24083 | yes | yes | yes |
| t-chalazion | yue | 364 | 332829 | 105.000 | 24089 | yes | yes | yes |
| t-chalazion | cmn | 366 | 247085 | 77.568 | 24175 | yes | yes | yes |
| t-chalazion | en | 1247 | 266024 | 84.888 | 23883 | yes | yes | yes |
| t-chalazion | ja | 562 | 341215 | 108.240 | 23988 | yes | yes | yes |
| t-myopia | yue | 348 | 316179 | 100.536 | 24154 | yes | yes | yes |
| t-myopia | cmn | 349 | 239828 | 75.216 | 24172 | yes | yes | yes |
| t-myopia | en | 1182 | 254985 | 81.672 | 23737 | yes | yes | yes |
| t-myopia | ja | 524 | 315880 | 100.680 | 24099 | yes | yes | yes |
| t-cataract | yue | 344 | 309240 | 99.024 | 23968 | yes | yes | yes |
| t-cataract | cmn | 351 | 241121 | 75.552 | 24199 | yes | yes | yes |
| t-cataract | en | 1276 | 267289 | 85.560 | 23811 | yes | yes | yes |
| t-cataract | ja | 541 | 345322 | 109.416 | 24026 | yes | yes | yes |
| t-warm | yue | 276 | 254649 | 80.808 | 23967 | yes | yes | yes |
| t-warm | cmn | 334 | 232616 | 72.696 | 24215 | yes | yes | yes |
| t-warm | en | 1101 | 233957 | 74.520 | 23763 | yes | yes | yes |
| t-warm | ja | 498 | 293516 | 94.104 | 23881 | yes | yes | yes |
| t-demodex | yue | 365 | 322329 | 102.840 | 24091 | yes | yes | yes |
| t-demodex | cmn | 381 | 262123 | 82.416 | 24221 | yes | yes | yes |
| t-demodex | en | 1519 | 316029 | 101.184 | 23989 | yes | yes | yes |
| t-demodex | ja | 579 | 349888 | 110.688 | 24078 | yes | yes | yes |
| t-dry | yue | 372 | 343802 | 108.312 | 24160 | yes | yes | yes |
| t-dry | cmn | 399 | 272249 | 85.632 | 24250 | yes | yes | yes |
| t-dry | en | 1536 | 310982 | 99.504 | 23985 | yes | yes | yes |
| t-dry | ja | 565 | 358491 | 114.144 | 23952 | yes | yes | yes |
| t-drops | yue | 252 | 235597 | 74.520 | 23939 | yes | yes | yes |
| t-drops | cmn | 319 | 218290 | 68.016 | 24186 | yes | yes | yes |
| t-drops | en | 1182 | 236718 | 75.552 | 23734 | yes | yes | yes |
| t-drops | ja | 396 | 246781 | 78.120 | 23986 | yes | yes | yes |
| t-iol | yue | 348 | 316226 | 101.352 | 23964 | yes | yes | yes |
| t-iol | cmn | 352 | 244227 | 76.416 | 24241 | yes | yes | yes |
| t-iol | en | 1436 | 313509 | 100.752 | 23891 | yes | yes | yes |
| t-iol | ja | 515 | 333722 | 105.624 | 24011 | yes | yes | yes |
| t-early | yue | 300 | 271143 | 86.112 | 24015 | yes | yes | yes |
| t-early | cmn | 302 | 208805 | 64.704 | 24257 | yes | yes | yes |
| t-early | en | 1093 | 238371 | 76.008 | 23761 | yes | yes | yes |
| t-early | ja | 471 | 304331 | 97.344 | 23974 | yes | yes | yes |
| t-yag | yue | 320 | 282551 | 89.784 | 24050 | yes | yes | yes |
| t-yag | cmn | 331 | 219058 | 68.280 | 24185 | yes | yes | yes |
| t-yag | en | 1091 | 239719 | 76.512 | 23743 | yes | yes | yes |
| t-yag | ja | 485 | 299490 | 95.736 | 23976 | yes | yes | yes |
| t-mfiol | yue | 271 | 250392 | 79.296 | 23989 | yes | yes | yes |
| t-mfiol | cmn | 281 | 191271 | 60.432 | 24191 | yes | yes | yes |
| t-mfiol | en | 1031 | 226948 | 71.928 | 23844 | yes | yes | yes |
| t-mfiol | ja | 437 | 280065 | 89.184 | 23988 | yes | yes | yes |
| t-octm | yue | 332 | 294209 | 93.408 | 24115 | yes | yes | yes |
| t-octm | cmn | 338 | 227529 | 71.208 | 24151 | yes | yes | yes |
| t-octm | en | 1224 | 262176 | 83.880 | 23807 | yes | yes | yes |
| t-octm | ja | 504 | 326219 | 104.496 | 24005 | yes | yes | yes |
| t-presbyopia | yue | 329 | 297513 | 94.776 | 24046 | yes | yes | yes |
| t-presbyopia | cmn | 343 | 235659 | 73.776 | 24181 | yes | yes | yes |
| t-presbyopia | en | 1128 | 249187 | 78.816 | 24010 | yes | yes | yes |
| t-presbyopia | ja | 536 | 331142 | 105.024 | 23951 | yes | yes | yes |
| t-tacrolimus-eyelid | yue | 306 | 282738 | 89.976 | 24021 | yes | yes | yes |
| t-tacrolimus-eyelid | cmn | 325 | 225210 | 70.176 | 24239 | yes | yes | yes |
| t-tacrolimus-eyelid | en | 1068 | 225313 | 71.856 | 23676 | yes | yes | yes |
| t-tacrolimus-eyelid | ja | 416 | 252371 | 80.328 | 23880 | yes | yes | yes |
| t-ptk | yue | 347 | 317235 | 101.400 | 24034 | yes | yes | yes |
| t-ptk | cmn | 360 | 247602 | 77.928 | 24123 | yes | yes | yes |
| t-ptk | en | 1307 | 278068 | 89.064 | 23843 | yes | yes | yes |
| t-ptk | ja | 558 | 338101 | 106.704 | 24099 | yes | yes | yes |
| t-rd | yue | 316 | 283355 | 90.192 | 24019 | yes | yes | yes |
| t-rd | cmn | 449 | 303360 | 96.264 | 24159 | yes | yes | yes |
| t-rd | en | 1537 | 322463 | 103.824 | 23874 | yes | yes | yes |
| t-rd | ja | 526 | 317990 | 101.880 | 23982 | yes | yes | yes |
| t-entropion | yue | 324 | 300711 | 95.784 | 24067 | yes | yes | yes |
| t-entropion | cmn | 330 | 230159 | 72.096 | 24143 | yes | yes | yes |
| t-entropion | en | 1225 | 258827 | 82.800 | 23791 | yes | yes | yes |
| t-entropion | ja | 499 | 313598 | 100.368 | 23989 | yes | yes | yes |
| t-epiblepharon | yue | 342 | 309485 | 99.264 | 23926 | yes | yes | yes |
| t-epiblepharon | cmn | 348 | 240092 | 75.456 | 24118 | yes | yes | yes |
| t-epiblepharon | en | 1282 | 268980 | 86.112 | 23814 | yes | yes | yes |
| t-epiblepharon | ja | 558 | 344952 | 109.104 | 24065 | yes | yes | yes |
| t-ptosis | yue | 331 | 304401 | 97.440 | 23959 | yes | yes | yes |
| t-ptosis | cmn | 327 | 228983 | 71.400 | 24242 | yes | yes | yes |
| t-ptosis | en | 1247 | 262107 | 83.736 | 23837 | yes | yes | yes |
| t-ptosis | ja | 481 | 307932 | 98.328 | 24028 | yes | yes | yes |
| t-nldo | yue | 345 | 310509 | 99.096 | 24050 | yes | yes | yes |
| t-nldo | cmn | 345 | 235978 | 74.064 | 24132 | yes | yes | yes |
| t-nldo | en | 1315 | 275545 | 87.600 | 24008 | yes | yes | yes |
| t-nldo | ja | 460 | 304919 | 97.920 | 23876 | yes | yes | yes |
| t-strab | yue | 320 | 292427 | 92.808 | 24116 | yes | yes | yes |
| t-strab | cmn | 325 | 225325 | 70.368 | 24179 | yes | yes | yes |
| t-strab | en | 1098 | 233036 | 74.208 | 23760 | yes | yes | yes |
| t-strab | ja | 470 | 294593 | 93.840 | 24038 | yes | yes | yes |
| t-child | yue | 338 | 307938 | 98.208 | 24060 | yes | yes | yes |
| t-child | cmn | 343 | 237825 | 74.544 | 24164 | yes | yes | yes |
| t-child | en | 1172 | 254990 | 81.024 | 23925 | yes | yes | yes |
| t-child | ja | 501 | 313632 | 100.368 | 23992 | yes | yes | yes |
| t-cl | yue | 328 | 297640 | 94.848 | 24035 | yes | yes | yes |
| t-cl | cmn | 336 | 232667 | 72.864 | 24164 | yes | yes | yes |
| t-cl | en | 1167 | 253440 | 80.496 | 23936 | yes | yes | yes |
| t-cl | ja | 537 | 326349 | 104.712 | 23966 | yes | yes | yes |
| t-steroid | yue | 317 | 292462 | 92.616 | 24175 | yes | yes | yes |
| t-steroid | cmn | 333 | 226406 | 70.224 | 24361 | yes | yes | yes |
| t-steroid | en | 1270 | 267981 | 85.560 | 23875 | yes | yes | yes |
| t-steroid | ja | 538 | 333115 | 105.312 | 24033 | yes | yes | yes |
| t-ted | yue | 359 | 326536 | 104.376 | 24059 | yes | yes | yes |
| t-ted | cmn | 394 | 272358 | 85.728 | 24236 | yes | yes | yes |
| t-ted | en | 1486 | 322444 | 104.112 | 23804 | yes | yes | yes |
| t-ted | ja | 511 | 340044 | 107.352 | 24091 | yes | yes | yes |
| t-roles | yue | 355 | 326393 | 103.920 | 24156 | yes | yes | yes |
| t-roles | cmn | 369 | 256854 | 80.736 | 24198 | yes | yes | yes |
| t-roles | en | 1411 | 302258 | 97.104 | 23867 | yes | yes | yes |
| t-roles | ja | 520 | 339572 | 107.784 | 23961 | yes | yes | yes |
| t-dilate | yue | 298 | 273946 | 86.688 | 24120 | yes | yes | yes |
| t-dilate | cmn | 316 | 218439 | 68.040 | 24203 | yes | yes | yes |
| t-dilate | en | 1106 | 235112 | 74.376 | 23928 | yes | yes | yes |
| t-dilate | ja | 479 | 297199 | 94.992 | 23966 | yes | yes | yes |
| t-pterygium | yue | 271 | 252257 | 79.656 | 24073 | yes | yes | yes |
| t-pterygium | cmn | 316 | 219092 | 68.448 | 24129 | yes | yes | yes |
| t-pterygium | en | 1061 | 226843 | 71.736 | 23888 | yes | yes | yes |
| t-pterygium | ja | 434 | 269841 | 85.968 | 23942 | yes | yes | yes |

## Notices — end only

Every script opens with the topic teaching. The first 80 characters contain none of: `不能代替註冊醫生`, `不能代替注册医生`, `以繁體中文為準`, `以繁体中文为准`, `cannot replace a registered doctor`, `Traditional Chinese`, `登録医師に代わるものではありません`, `繁体字中国語`, `公開衛生教育`, `公共卫生教育`, `public health education`, `公衆衛生の教育`.

Each close appears once, as the last sentence.

**yue (all 30):** exact KK sentence, including `公開衛生教育`, `不能代替註冊醫生`, and `以本站繁體中文版為準（eyesinfo.org），即以繁體中文為準`. `為準` appears twice inside that one close.

**cmn (all 30):** exact approved Simplified close. The body stays Simplified. The authority clause uses `繁体中文版为准`.

**en (all 30):** exact approved English close. Zero CJK characters in the whole script, including the close.

**ja (all 30):** exact approved Japanese close. No `（不能代替註冊醫生）` or `（以本站繁體中文版為準）`. Japanese glosses that remain are teaching parentheticals, not raw Chinese legal phrases: `（目の中のゼリー状の組織）` on `t-vegf`, `（老眼）` on `t-presbyopia`, and `（PTK）` on `t-ptk`.

No script contains `再提醒一次：`, `再次提醒：`, `To repeat:`, or `繰り返しますが、`.

This branch’s scanner, run against the extracted scripts plus this worktree’s canonical topics: **0 audio-notice violations, 0 TTS-hygiene violations**. Soft warnings were only the existing `t-child` / `t-gca` literature-rate notes on `extra-topics.ts`.

## 999 accuracy

`loadCanonical999()` on this worktree: spoken 999 is required when the visible zh-Hant body contains `999` **or** the topic sets `isAcuteEmergency: true`.

Spoken 999 count:

| Topic | yue | cmn | en | ja | body 999 | `isAcuteEmergency` | Audio 999 required |
|---|---:|---:|---:|---:|---|---|---|
| t-allergy | 0 | 0 | 0 | 0 | no | no | no |
| t-vegf | 0 | 0 | 0 | 0 | no | no | no |
| t-chalazion | 1 | 1 | 1 | 1 | yes | no | yes |
| t-myopia | 0 | 0 | 0 | 0 | no | no | no |
| t-cataract | 0 | 0 | 0 | 0 | no | no | no |
| t-warm | 0 | 0 | 0 | 0 | no | no | no |
| t-demodex | 0 | 0 | 0 | 0 | no | no | no |
| t-dry | 0 | 0 | 0 | 0 | no | no | no |
| t-drops | 0 | 0 | 0 | 0 | no | no | no |
| t-iol | 0 | 0 | 0 | 0 | no | no | no |
| t-early | 1 | 1 | 1 | 1 | no | yes | yes |
| t-yag | 0 | 0 | 0 | 0 | no | no | no |
| t-mfiol | 0 | 0 | 0 | 0 | no | no | no |
| t-octm | 0 | 0 | 0 | 0 | no | no | no |
| t-presbyopia | 0 | 0 | 0 | 0 | no | no | no |
| t-tacrolimus-eyelid | 0 | 0 | 0 | 0 | no | no | no |
| t-ptk | 0 | 0 | 0 | 0 | no | no | no |
| t-rd | 2 | 2 | 2 | 2 | no | yes | yes |
| t-entropion | 0 | 0 | 0 | 0 | no | no | no |
| t-epiblepharon | 0 | 0 | 0 | 0 | no | no | no |
| t-ptosis | 0 | 0 | 0 | 0 | no | no | no |
| t-nldo | 0 | 0 | 0 | 0 | no | no | no |
| t-strab | 1 | 1 | 1 | 1 | yes | no | yes |
| t-child | 1 | 1 | 1 | 1 | yes | no | yes |
| t-cl | 0 | 0 | 0 | 0 | no | no | no |
| t-steroid | 0 | 0 | 0 | 0 | no | no | no |
| t-ted | 0 | 0 | 0 | 0 | no | no | no |
| t-roles | 0 | 0 | 0 | 0 | no | no | no |
| t-dilate | 0 | 0 | 0 | 0 | no | no | no |
| t-pterygium | 0 | 0 | 0 | 0 | no | no | no |

`findAudio999Violations` / `listAudio999Violations`: **0**.

Keep-999 topics:

- **t-chalazion:** severe lid redness/pain, fever, affected vision, or a rapidly enlarging lump → prompt doctor; severe or cannot travel → 999 / A&E.
- **t-early:** acute angle-closure signs → call 999 and A&E now; do not self-use dilating drops. Visible body omits the digits; audio keeps 999 because `isAcuteEmergency: true`.
- **t-rd:** curtain, large field loss, or sudden vision drop → 999 and A&E; post-op curtain, severe pain, sudden vision drop, or pus-like discharge → 999 and A&E again. Two spoken 999s match the two emergency paths. New flashes/floaters without curtain stay same-day dilated exam.
- **t-strab:** sudden diplopia with ptosis, dilated pupil, severe headache, vomiting, slurred speech, or limb weakness → A&E; cannot travel → 999. White pupil → A&E or same-day dilated exam.
- **t-child:** white pupil → A&E or same-day dilated exam. New nystagmus with asymmetry, diplopia, severe vertigo, or neurological signs → A&E; cannot travel → 999. Persistent misalignment after 3–4 months stays prompt specialist review, not 999.

Drop-999 topics still keep 立即急症室 / A&E / 救急 where the canonical page already says that (`t-vegf`, `t-myopia`, `t-cataract`, `t-yag`, `t-octm`, `t-presbyopia`, `t-ptosis`, `t-cl`, `t-ted`, `t-roles`, `t-dilate`). Same-day dilated paths on `t-vegf`, `t-myopia`, `t-cataract`, `t-yag`, `t-presbyopia`, and `t-rd` do not send the listener to 999.

No script uses 999 for a same-day dilated path. No keep-999 script tells a true A&E listener merely to “see an eye doctor soon”.

## Brands, guarantees, contact, canvassing

Scanned all 120 scripts for the site brand list (Restasis, Xiidra, Lucentis, Eylea, Systane, 淚然, IOL trade names, laser platforms, etc.), guarantee/cure language (保證痊癒, 根治保證, guaranteed cure, 100% success), testimonials, WhatsApp/WeChat, booking pitches, and +852 / clinic phone patterns.

**Result: none found.**

INN/class language stays educational: ciclosporin, tacrolimus, atropine, anti-VEGF as a class, steroid drops only with medical assessment. `t-myopia` keeps study figures as group/trial results, not a child’s personal odds. `t-iol` and `t-mfiol` list optical classes and state that no product names are given. `t-pterygium` treats sun protection as a habit, not a product sale. No clinic address, fees, booking, or practice links.

Bare `根治` appears only in negated education (`通常不能根治`, `唔係根治`), which the scanner allows.

## Clinical drift vs canonical topics

The audio tracks remain short spoken summaries. Omitted depth (LAMP tables, EVEREST II, DEWS II cut-offs, vitrectomy steps, CAS scoring) is expected and is not drift.

Checked for contradictions:

- **t-allergy:** seasonal vs VKC/AKC; steroid drops are prescription; do not extend or buy leftover drops; ciclosporin takes weeks; tacrolimus eyelid use is off-label and must not be used as drops.
- **t-vegf:** injection decision belongs to the ophthalmologist after OCT; post-injection pain/redness/vision drop → A&E; new flashes/floaters without curtain → same-day dilated exam; no brand names and no vision guarantee.
- **t-chalazion:** not every lump needs surgery; do not squeeze; recurrence varies; pathology only for recurrent same-site lumps with ulcer, lash loss, or thickening; 999 path kept.
- **t-myopia:** slow progression, do not shorten axial length or cure the prescription; outdoor light is public-health guidance; atropine concentration is a doctor’s decision; home red-light devices are not to be bought; fundus risk remains.
- **t-cataract:** do not wait until fully ripe, and not everyone must operate immediately; post-op endophthalmitis signs → A&E; later blur is often posterior capsule opacity, not a returning cataract.
- **t-warm:** warmth not heat; no hot-water bag, contact-lens compress, raw egg, or overly hot towel; stop and seek care for acute red hot painful lids with fever.
- **t-demodex:** collarettes are a sign, not a home diagnosis; no named mite-killing product; high-concentration tea tree oil must not go on mucosa; unregistered overseas drops must not be imported for treatment.
- **t-dry:** evaporative / aqueous / mixed; lubricants do not cure MGD or Sjögren; ciclosporin-class drops need a prescription; punctal plugs need assessment; red-flag split from ordinary dry eye is kept. Spoken tracks send those red flags to medical assessment rather than adding 999, matching the canonical page.
- **t-drops:** already-prescribed use only; follow the label and the doctor’s demonstration; missed glaucoma doses are one factor, not the only cause.
- **t-iol / t-mfiol:** optical classes only; newer or dearer is not automatically best; macular disease, severe dry eye, and clear glaucoma field loss usually make multifocal and most EDOF designs unsuitable.
- **t-early:** not a call for every hyperope to have cataract surgery; acute angle-closure → 999 / A&E; EAGLE results are not a personal rule.
- **t-yag:** PCO is not cataract coming back; barrier laser cannot reattach a detached retina; post-YAG flashes/floaters without curtain → same-day dilated exam; curtain/sudden blindness/severe pain → A&E.
- **t-octm:** OCT does not replace dilated fundus exam; machine numbers are not interchangeable; post-injection severe pain or sudden vision drop → A&E.
- **t-presbyopia:** five classes, none restores accommodation; overseas miotic approval is not Hong Kong registration; curtain → A&E; new flashes/floaters → same-day dilated exam.
- **t-tacrolimus-eyelid:** off-label eyelid use; not eye drops; no strength/frequency/course; under-twos generally not used; stop and seek care for severe pain, sudden vision drop, clustered blisters, or yellow-green pus.
- **t-ptk:** PTK is specialist laser, not a home device; previous herpes simplex keratitis must be told to the doctor; sudden vision drop or severe red painful photophobia follows emergency or same-day pathways.
- **t-rd:** curtain → 999 / A&E, not wait-at-home for laser; flashes/floaters without curtain → same-day dilated exam; literature timing is a study result, not a personal prediction; no flying while gas remains.
- **t-entropion / t-epiblepharon:** true vs false entropion kept distinct; cotton-bud test is teaching, not a home diagnosis; lubricant does not correct lid position.
- **t-ptosis:** new ptosis with dilated pupil, diplopia, or headache → A&E; child ptosis is not left until older; fluctuating ptosis may need myasthenia assessment. Canonical page has no 999 digits, and audio correctly omits 999.
- **t-nldo:** congenital vs acquired paths differ; acute dacryocystitis → prompt care, do not squeeze hard.
- **t-strab / t-child:** strabismus and amblyopia are related but not the same; white pupil is urgent; 999 cannot-travel lines match the canonical pages.
- **t-cl:** no tap water / saliva; remove lenses for redness, pain, photophobia, or vision change; same-day care if pain continues; sudden blindness or severe pain with vomiting → A&E; no self-started antibiotic or steroid drops.
- **t-steroid:** prescription only; do not reuse leftovers or share; herpes simplex can worsen while symptoms fade; taper under doctor instruction.
- **t-ted:** suspected optic-nerve compression → immediate A&E; incomplete closure with white cornea and severe pain does not wait for clinic; rehab order decompression → squint → lid. Canonical page has no 999 digits, and audio correctly omits 999.
- **t-roles:** ophthalmologist / optometrist / dispensing optician roles; changing glasses is not a dilated fundus exam; no clinic comparison.
- **t-dilate:** examination, not treatment; do not drive; narrow angles must be declared; rare pressure spike with pain, foggy vision, headache, or vomiting → A&E.
- **t-pterygium:** UV, wind, dust; lubricant does not remove the growth; surgery and technique depend on examination; recurrence remains possible.

A few language tracks add a short teaching gloss that the matching yue track omits (`t-warm` cmn massage caution; `t-drops` cmn/en conjunctival-sac explanation; `t-rd` cmn/en three detachment types; `t-pterygium` cmn conjunctiva/cornea gloss). Those additions restate canonical teaching and do not reverse advice.

No diagnosis, prescription, booking, purchase, or referral language.

## Findings to carry forward

1. Spoken 999 on `t-early` and `t-rd` remains required because `isAcuteEmergency: true`, even though the visible zh-Hant sentences omit the digits. That is the audio rule, not a body-pack rule.
2. `t-rd` speaks 999 twice (onset and post-operative emergency). Presence is what parity requires; the second mention matches the canonical post-op emergency line.
3. Later Mistral batches 07–08 added other topics. They did not rewrite the 120 batch 01–06 files audited here.
4. This worktree still does not ship the expansion scripts or `.m4a` files. Merge them only in a later accepted step.
5. Batch 07–12 QA is a separate queued task (`audio-expansion-qa-2.md`) and is out of scope here.

## Out of scope / not done

- Did not synthesise audio (`generate-audio.mjs --only` remains d1–d10 only on this branch; this task did not run synthesis).
- Did not edit `src/data/topics.ts`, `src/data/extra-topics.ts`, or `src/data/procedure-day-topics.ts`.
- Did not bump `CONTENT_VERSION`.
- Did not copy mistral `.m4a` files or scripts onto this branch.
- Did not listen-check the expansion tracks.
- Did not audit M-AUDIO-07..12.
