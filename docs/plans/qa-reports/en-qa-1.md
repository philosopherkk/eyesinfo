# English readability QA — batch 1 (topics 1–15)

**Task:** C6  
**Auditor:** grok-compliance  
**Date:** 2026-12-23 (HKT)  
**Source branch (read-only):** `origin/feat/mistral-i18n-and-audio-pilot` @ `e52ac704a7673741d001894d494aef281692d822`  
**Polish commits:** `e38c909` (d1–d5), `8be6eb1` (d6–d10), `3d1033d` (t-allergy, t-vegf, t-chalazion, t-myopia, t-cataract)  
**Later batch-1 edits:** `defeb57` (`M-I18N-999-AUDIT-FIX`) removed invented `call 999` clauses from t-vegf, t-myopia and t-cataract. The other 12 packs in this batch are unchanged since the polish commits.  
**File audited:** `src/i18n/topics-en.ts` (`EN_PACKS`)  
**Compared with canonical topics on:** `feat/compliance-and-audio-ui` (`src/data/topics.ts`; this audit did not edit topic copy)  
**Scope:** d1, d2, d3, d4, d5, d6, d7, d8, d9, d10, t-allergy, t-vegf, t-chalazion, t-myopia, t-cataract  
**Also read:** English pilot scripts `src/data/audio-scripts/en/d1–d10.json` on the same commit (spoken form of the ten daily topics)

This is a legal and clinical education QA of the polished English packs. It is not Cap. 231 certification and not Medical Council advice.

Binding standard used: PR #140 (EyesInfo, Evidence, and Cap), 22 Dec 2026. Homepage emergency banner and `/urgent` were not part of this diff and were not edited.

Audio notice placement follows the later KK end-only ruling already locked on this worktree (`M-AUDIO-PILOT-TTS-CLEAN`, C4B). The C6 queue text still says “once at the opening”; that earlier PR #140 line is superseded for spoken tracks. Reminder markers `再提醒一次：`, `再次提醒：`, `To repeat:`, and `繰り返しますが、` remain rejected.

## Verdict

| Gate | Result |
|---|---|
| Clinical alignment with canonical zh-Hant | **PASS with notes** (see Findings) |
| Plain British / HK English | **PASS** (packs). English audio d1 uses American `nearsightedness` / `farsightedness` / `blurry` |
| Zero leaked Exact jargon, CJK, or editorial markers | **PASS** |
| Brand names, guarantees, testimonials, clinic contact / booking | **PASS** |
| Invented 999 on topics whose canonical page has neither the digits nor `isAcuteEmergency: true` | **PASS** (0 / 11) |
| 999 kept where the visible canonical sentences already contain the digits | **PASS** (d4, d9, t-chalazion) |
| `scripts/check-999-parity.mjs` on this batch | **PASS** (0 drifts). Full mistral `topics-en.ts` vs this worktree’s canonical files: **0 drifts** after `defeb57` |
| d2 OTC / home care vs prescription (Cap. 161 / Cap. 138) | **PASS** |
| Myth-card quote and negation | **PASS** (one card, on t-cataract) |
| Cap. 231 / MCHK drift | **PASS** (no ordinance citation and no Council endorsement in these 15 packs) |
| en d1–d10 audio: one end-only notice, no trailing reminder, 999 only on d4 / d8 / d9 | **PASS** |

**Overall:** the 15 packs are fit to keep as the English reading of these topics after the `defeb57` 999 cleanup. Do not copy `topics-en.ts` onto this branch in this task. Do not turn locale 999 reporting into an `npm run check:compliance` failure; this worktree’s compliance gate still does not include `check-999-parity.mjs`.

## Method

1. Fetched `origin/feat/mistral-i18n-and-audio-pilot` read-only at `e52ac70`. Did not check out that branch and did not copy the pack into this worktree.
2. Parsed the 15 `EN_PACKS` entries with `parseLocalePack` and the matching objects in `src/data/topics.ts` with `parseCanonicalTopics`.
3. Confirmed the 15 pack bodies at HEAD match `defeb57`, and that only t-vegf, t-myopia and t-cataract changed after M-EN-03 (invented 999 clauses removed).
4. Read every pack and every en d1–d10 script in full against the canonical zh-Hant sentences and the PR #140 rules.
5. Scanned the 15 bodies for CJK, Exact / editorial markers, American spellings, the site brand and contact lists, guarantee / testimonial / booking patterns, and Cap. 161 / 138 / 231 and Medical Council wording.
6. Ran `run999Parity` with this worktree’s canonical topic files plus the mistral `topics-en.ts` in a temp root. Ran `findAudioScriptNoticeViolations` on the ten English scripts.

`TopicPack` does not carry `refs`, `category`, `seekCareLevel`, or `isAcuteEmergency`. Those fields stay on the canonical object. A lower string count in the pack is that metadata, not a dropped section.

British forms present in the batch include `anaesthesia`, `anaesthetic`, `oedema`, `haemorrhage`, `centre`, and `ciclosporin`. The only `Center` hit is the proper name Zhongshan Ophthalmic Center.

## 999 parity

Visible-999 topics inside this batch, using the parity script’s locale rule (canonical object contains `999`): **d4, d9, t-chalazion**.

d4 and d8 also set `isAcuteEmergency: true`. Locale packs are compared with literal digits only. Spoken audio still needs 999 when the canonical body contains the digits or sets that flag.

| Topic | Canonical digits `999` | `isAcuteEmergency` | EN digits `999` | Script | Reading |
|---|---|---|---|---|---|
| d1 | no | no | no | aligned | Same-day dilated path and go to A&E now for a curtain or sudden drop. No added 999 |
| d2 | no | no | no | aligned | A&E lines stay go to A&E now. No added 999 |
| d3 | no | no | no | aligned | Acute angle-closure line is go to A&E now. No added 999 |
| d4 | yes | yes | yes | aligned | Call 999 kept on the acute angle-closure lines, including the cannot-travel sentence |
| d5 | no | no | no | aligned | Same-day distortion / central dark patch; curtain or sudden blindness is A&E. No added 999 |
| d6 | no | no | no | aligned | New floaters without a curtain stay same-day dilated. Curtain or sudden drop is A&E. No added 999 |
| d7 | no | no | no | aligned | Pain with headache and vomiting, or sudden vision loss, is A&E. No added 999 |
| d8 | no | yes | no | aligned | Visible sentences match: go to A&E now, no digits. EmergencyShell still covers the acute flag. en/d8 audio does say call 999 |
| d9 | yes | no | yes | aligned | Severe or cannot travel: call 999 or go to A&E kept |
| d10 | no | no | no | aligned | No 999 added. Surgery stays a doctor discussion |
| t-allergy | no | no | no | aligned | No 999 added. Red-flag path is delegated to the steroid-sparing page, as in zh-Hant |
| t-vegf | no | no | no | aligned | Invented `call 999` removed at `defeb57`. Endophthalmitis and curtain lines stay A&E |
| t-chalazion | yes | no | yes | aligned | Both 999 sentences kept, including cannot get there or severe: call 999 or go to A&E |
| t-myopia | no | no | no | aligned | Invented `call 999` removed at `defeb57`. Curtain or sudden blindness is A&E |
| t-cataract | no | no | no | aligned | Invented `call 999` removed at `defeb57`. Endophthalmitis and curtain lines are A&E |

A&E wording in the packs uses **A&E** / **go to A&E now**. The path is the same as canonical 立即急症室: go now, and do not send a true A&E reader only to “see an eye doctor soon”. Same-day dilated lines stay as soon as possible, ideally the same day.

## OTC / home care vs prescription

d2 matches the canonical split and the PR #140 ruling:

- Preservative-free artificial tears are lubricants used to relieve symptoms
- After a warm compress, massage the lid margin and clean it. This is common home care for meibomian gland dysfunction
- Anti-inflammatory eye drops (for example, the ciclosporin class) are prescription medicines. A registered doctor decides whether they are suitable under Hong Kong registration. They are not over-the-counter products for self-purchase
- Punctal plugs sit in the “a doctor may discuss” list, with not everyone needs them. They are not written as home care

en/d2 says the same thing: preservative-free tears are a lubricant, warm compress plus lid massage and cleaning is home care, and prescription anti-inflammatory drops and punctal plugs are for a registered doctor to decide.

Elsewhere in the batch the same boundary holds. d7 and t-allergy: do not buy steroid drops yourself or extend the course; ciclosporin stays prescription; eyelid tacrolimus stays off-label and must not be used as drops. d9: warm compress, massage, and lid cleaning are home care that follows the consultation; antibiotics for a stye are prescribed. d10: a short anti-inflammatory drop, if used, is the doctor’s decision. t-myopia: low-dose atropine concentration and stopping are a registered doctor’s decision; parents do not dilute or buy unofficial preparations. Glaucoma drops on d4 stay prescription, with no trade names.

No pack tells the reader to start, share, or stop a prescription medicine on their own.

## Myth card

The only myth heading in the 15 packs is t-cataract: “Do you have to wait until it is “ripe”? (a common myth)”.

The next sentence quotes the belief and rejects it: waiting until the cataract is fully ripe or the eye is completely cloudy before surgery is mostly an older idea, and it is not a general rule in the phacoemulsification era. The page does not say everyone must have surgery now, and it does not say everyone must wait. No bare disease name, mnemonic, exam label, or emergency instruction is labelled as a myth.

d3’s warn block is the same rejection in short form (“ripe” is not the modern rule). It is not a separate myth card.

## Audio authority notice (en d1–d10)

Each English script starts with the teaching content. The registered-doctor disclaimer and Traditional Chinese authority notice appear once, at the end, in the approved zero-CJK close:

`This is public health education only and cannot replace a registered doctor. All materials are governed by the Traditional Chinese version on eyesinfo.org.`

None of the ten scripts contains `To repeat:`, 再提醒一次, 再次提醒, or 繰り返しますが. This worktree’s `findAudioScriptNoticeViolations` reports 0 hits on the ten files.

999 in these ten scripts is only on **d4, d8, and d9**. d1, d2, d3, d5, d6, d7, and d10 do not say 999.

d10 audio adds a general A&E line for sudden vision loss or severe eye pain with headache and vomiting. The canonical d10 page has no A&E sentence. That extra line does not invent 999.

## Brands, contact, Cap. 231 / MCHK

No trade names from the site brand list (Restasis, Xiidra, Lucentis, Eylea, Systane, IOL platforms, laser platforms, and the rest of that list). Anti-VEGF teaching uses the INNs ranibizumab, aflibercept, brolucizumab, faricimab and verteporfin, and says the EVEREST II figures are that trial’s results, not a personal forecast and not a product ranking.

`guarantee` / `cure` occur only inside denials (not a personal guarantee, is not guaranteed, does not guarantee, not a cosmetic guarantee, not a “cure”). No WhatsApp, WeChat, `tel:`, `mailto:`, +852, or booking pitch in these 15 packs.

These 15 packs do not cite Cap. 231, Cap. 161, Cap. 138, or the Medical Council, and they do not say the Council has approved the page. Prescription lines say registered doctor and Hong Kong registration. The site-wide “cannot replace a registered doctor” line stays in the shell and in the English audio close; these daily and early teaching packs do not each repeat it, which matches the canonical topic objects.

Literature numbers stay study results. LAMP2 percentages (28.4 / 45.9 / 53.0), the Liwan “about one in five / about 20.5%” sentence, CNTGS intention-to-treat vs cataract-censored wording, OHTS, EAGLE, FACT, FEMCAT, ESCRS, AREDS2 and UKPDS are still labelled as not a personal probability.

## Faithfulness notes

Naturalization that keeps the clinical point: 流眼水 → reflex tearing; 「清眼」→ do not buy dilating drops yourself to “clear your eyes”; 睇唔到 → do not wait until you cannot see; 成藥 → over-the-counter; 標籤外 → off-label; 大力眼藥水 → leftover “strong” drops. d5 drops the aside 俗稱打眼底針 and keeps intravitreal injection. d6 says “also called diabetic eye disease” for 本港常稱糖尿上眼. The disease name and the red-flag split are unchanged.

d2 and d7 move the warn / urgent block relative to the canonical order. The sentences themselves are present.

Four sentences are not a straight reading of the Traditional line:

1. **d9, recurrent stye.** Canonical: 醫生或會按風險考慮屈光或內科評估，不是每一次都必須驗血糖. English: “a doctor may consider an eye prescription or medical tests according to the risk. This is not automatically needed every time.” “Eye prescription” is the wrong gloss of 屈光評估 (a refraction assessment). The “not every time” hedge remains, so the page does not become a routine blood-sugar order, but this clause should be rewritten toward refraction or an eye examination. This audit does not edit the mistral pack.
2. **t-allergy, steroid paragraph.** Canonical: 病人不可自行續藥或購買「大力眼藥水」. English: “Do not extend the course or buy leftover “strong” drops yourself.” 「大力」is preserved as “strong”. “Leftover” is an extra gloss. The surrounding sentences still say the drug is prescription-only and must not be extended.
3. **t-vegf, opening disease list.** Canonical names wet AMD, diabetic macular oedema, and retinal vein occlusion. English says “some diseases affecting the macula” and later covers DME and PCV. Retinal vein occlusion is not named on this pack. The injection decision and A&E lines are unchanged.
4. **t-cataract, FACT clause.** Canonical zh-Hant currently reads 「未顯示臨床優勢可把飛秒寫成「標準升級」」, with no 不能 between 優勢 and 可把. The English sentence restores the negation: primary vision outcomes “did not show a clinical advantage that would justify writing femto as a “standard upgrade”.” That matches FEMCAT and the page’s refusal to call FLACS a standard upgrade. This audit does not edit `src/data/topics.ts`. The Traditional sentence needs a KK correction; until then the English line is the safer reading of the same trial.

English audio d1 opens with “nearsightedness, farsightedness” and later “blurry”. The matching pack uses short-sightedness, long-sightedness and blurred. That is a spoken-register issue, not a pack defect.

## Out of scope / not done

- Did not edit `src/data/topics.ts`, `src/data/extra-topics.ts`, or `src/data/procedure-day-topics.ts`.
- Did not bump `CONTENT_VERSION`.
- Did not copy `topics-en.ts` or audio onto this branch.
- Did not re-score English topics after t-cataract. Those packs belong to later QA batches.
- Did not listen to the `.m4a` files. Script text only.
- Did not audit `procedure-day-en.ts`. This batch is the 15 topic packs named in M-EN-01..03.
