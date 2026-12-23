# zh-Hans readability QA — batch 1 (topics 1–15)

**Task:** C5  
**Auditor:** grok-compliance  
**Date:** 2026-12-22 (HKT)  
**Source branch (read-only):** `origin/feat/mistral-i18n-and-audio-pilot` @ `5a26e77f54101629149bb69bb3882adff4e42a13`  
**File audited:** `src/i18n/topics-zh-hans.ts` (`HAN_PACKS`)  
**Compared with canonical topics on:** `feat/compliance-and-audio-ui` (`src/data/topics.ts`; this audit did not edit topic copy)  
**Scope:** d1, d2, d3, d4, d5, d6, d7, d8, d9, d10, t-allergy, t-vegf, t-chalazion, t-myopia, t-cataract  
**Also read:** Mandarin pilot scripts `src/data/audio-scripts/cmn/d1–d10.json` on the same commit (spoken form of the ten daily topics)

This is a legal and clinical education QA of the naturalized Simplified packs. It is not Cap. 231 certification and not Medical Council advice.

Binding standard used: PR #140 (EyesInfo, Evidence, and Cap), 22 Dec 2026. Homepage emergency banner and `/urgent` were not part of this diff and were not edited.

## Verdict

| Gate | Result |
|---|---|
| Cantonese colloquial leaks in the 15 packs | **PASS** |
| Residual Traditional characters (OpenCC hk → cn) | **PASS** |
| Brand names, guarantees, testimonials, clinic contact / booking | **PASS** |
| Invented 999 on topics whose canonical page has neither the digits nor `isAcuteEmergency: true` | **PASS** (0 / 11) |
| 999 kept where the visible canonical sentences already contain the digits | **PASS** (d4, d9, t-chalazion) |
| `scripts/check-999-parity.mjs` on this batch | **1 drift:** d8 drops 999. The visible zh-Hant sentences also have no `999`; the flag `isAcuteEmergency: true` is what the script treats as requiring it. Not wired into `npm run check:compliance` |
| d2 OTC / home care vs prescription (Cap. 161 / Cap. 138) | **PASS** |
| Myth-card quote and negation | **PASS** (one card, on t-cataract) |
| Cap. 231 / MCHK drift | **PASS** (no ordinance citation and no Council endorsement in these 15 packs) |
| cmn d1–d10 audio: one opening notice, no trailing reminder, 999 only on d4 / d8 / d9 | **PASS** |
| Faithfulness to zh-Hant | **PASS with two notes** (see Findings) |

**Overall:** the 15 packs are fit to keep as the Simplified reading of these topics. Do not copy `topics-zh-hans.ts` onto this branch in this task. Do not turn the d8 parity row into an `npm run check:compliance` failure while `M-I18N-999-AUDIT-FIX` is still queued.

## Method

1. Fetched `origin/feat/mistral-i18n-and-audio-pilot` read-only at `5a26e77`. Did not check out that branch and did not copy the pack into this worktree.
2. Parsed the 15 `HAN_PACKS` entries with `parseLocalePack` and the matching objects in `src/data/topics.ts` with `parseCanonicalTopics`.
3. Ran OpenCC (`hk` → `cn`) over the joined Simplified text. A character left unchanged by that conversion is not a Traditional residue.
4. Scanned the 15 bodies for Cantonese particles and colloquialisms (`睇`, `唔`, `嘅`, `咗`, `啲`, `喺`, `冇`, `佢`, `嘢`, `搞掂`, `即刻`, `而家`, `流眼水`, `清眼`, `大力`, `糖尿上眼`, `打眼底针`, and the same set in Traditional glyphs), for the site brand and contact lists, and for Cap. 161 / 138 / 231 and 医务委员会 wording.
5. Ran `run999Parity` with this worktree’s canonical topic files plus the mistral `topics-zh-hans.ts` in a temp root. Scored only the 15 ids. The other drifts in that file are out of this batch.
6. Read d2, d4, d8, d9, t-allergy, t-cataract, and the cmn d1–d10 scripts in full against the PR #140 rules. Spot-checked the other packs against OpenCC of the canonical sentences and against preserved trial figures (LAMP2 28.4 / 45.9 / 53.0, Liwan ~20.5, FACT, FEMCAT, ESCRS, AREDS2, UKPDS, CNTGS, OHTS, EAGLE).

`TopicPack` does not carry `refs`, `category`, `seekCareLevel`, or `isAcuteEmergency`. Those fields stay on the canonical object. A lower string count in the pack is that metadata, not a dropped section.

## 999 parity

Visible-999 topics inside this batch, using the parity script’s rule (canonical object contains `999` or `isAcuteEmergency: true`): **d4, d8, d9, t-chalazion**.

| Topic | Canonical digits `999` | `isAcuteEmergency` | zh-Hans digits `999` | Script | Reading |
|---|---|---|---|---|---|
| d1 | no | no | no | aligned | Same-day dilated path and 立即前往急诊室 for a curtain or sudden drop. No added 999 |
| d2 | no | no | no | aligned | A&E lines stay 立即前往急诊室. No added 999 |
| d3 | no | no | no | aligned | Acute angle-closure line is 立即前往急诊室. No added 999 |
| d4 | yes | yes | yes | aligned | 致电 999 kept on the acute angle-closure lines, including the cannot-travel sentence |
| d5 | no | no | no | aligned | Same-day distortion / central dark patch; curtain or sudden blindness is 急诊室. No added 999 |
| d6 | no | no | no | aligned | New floaters without a curtain stay same-day dilated. Curtain or sudden drop is 急诊室. No added 999 |
| d7 | no | no | no | aligned | Pain with headache and vomiting, or sudden vision loss, is 急诊室. No added 999 |
| d8 | no | yes | no | **drops 999** | Visible sentences match: 立即前往急诊室, no digits. The script still wants 999 because of the flag. cmn/d8 audio does say 拨打 999 |
| d9 | yes | no | yes | aligned | 严重或无法前往：999／急诊室 kept |
| d10 | no | no | no | aligned | No 999 added. Surgery stays a doctor discussion |
| t-allergy | no | no | no | aligned | No 999 added. Red-flag path is delegated to the steroid-sparing page, as in zh-Hant |
| t-vegf | no | no | no | aligned | No 999 added |
| t-chalazion | yes | no | yes | aligned | Both 999 sentences kept, including 无法自行前往或情况严重：致电 999 |
| t-myopia | no | no | no | aligned | Curtain or sudden blindness is 急诊室. No added 999 |
| t-cataract | no | no | no | aligned | Endophthalmitis and curtain lines are 急诊室. No added 999 |

The other ten zh-Hans drifts in the full mistral file are outside this batch (`t-dilate`, `t-gldrops`, `t-lasik`, `t-lube`, `t-octm`, `t-presbyopia`, `t-rd`, `t-ted`, `t-uveitis`, `t-yag`). They are not scored here.

A&E wording in the packs uses **急诊室**. The canonical pages and the cmn scripts use **急症室**. The path is the same: go now, and do not send a true A&E reader only to “see an eye doctor soon”. Same-day dilated lines stay 尽快（最好在当日）散瞳.

## OTC / home care vs prescription

d2 matches the canonical split and the PR #140 ruling:

- 无防腐剂人工泪液属于减轻症状的润滑剂
- 热敷后按摩睑缘并清洁，属 MGD 常用的家庭护理
- 抗炎滴眼液（例如环孢素类）属处方药物，须由注册医生按香港注册适应症决定，并非自行购买的非处方药
- 泪点塞 is in the “医生可能会讨论” list, with 并非人人需要. It is not written as home care

cmn/d2 says the same thing in one sentence: preservative-free tears are a lubricant, warm compress plus lid cleaning is home care, and prescription anti-inflammatory drops and punctal plugs are what a registered doctor decides.

Elsewhere in the batch the same boundary holds. d7 and t-allergy: do not self-buy or extend steroid drops; cyclosporine and tacrolimus stay prescription / off-label. d9: warm compress, massage, and lid cleaning are home care that follows the clinic’s instructions; antibiotics for a stye are a prescription. d10: a short anti-inflammatory drop, if used, is the doctor’s decision. t-myopia: low-dose atropine concentration and stopping are a registered doctor’s decision; parents do not dilute or buy an unidentified preparation. Glaucoma drops on d4 stay prescription, with no trade names.

No pack tells the reader to start, share, or stop a prescription medicine on their own.

## Myth card

The only myth heading in the 15 packs is t-cataract: 「要不要等‘熟’了才做？（常见误解）」.

The next sentence quotes the belief and rejects it: 「‘白内障要等熟透／完全模糊才做手术’多属旧印象，并不是现今超声乳化时代的通用规则。」 The page does not say everyone must have surgery now, and it does not say everyone must wait. No bare disease name, mnemonic, exam label, or emergency instruction is labelled as a myth.

d3’s warn block is the same rejection in short form («要熟透才做手术» is not the modern rule). It is not a separate myth card.

## Audio authority notice (cmn d1–d10)

Each Mandarin script states both required lines once, in the opening sentence, and keeps them in Traditional Chinese:

不能代替註冊醫生  
以本站繁體中文版為準（eyesinfo.org），即以繁體中文為準

`為準` appears twice inside that one opening sentence. There is no second reminder. None of the ten scripts contains 再提醒一次, 再次提醒, `To repeat:`, or 繰り返しますが.

999 in these ten scripts is only on **d4, d8, and d9**. d1, d2, d3, d5, d6, d7, and d10 do not say 999.

## Brands, contact, Cap. 231 / MCHK

No trade names from the site brand list (Restasis, Xiidra, Lucentis, Eylea, Systane, 泪然, IOL platforms, laser platforms, and the rest of that list). Anti-VEGF teaching uses the INN ranibizumab and verteporfin (维替泊芬) inside the EVEREST II education sentence, and says the figures are that trial’s results, not a personal forecast and not a product ranking.

`保证` / `购买` occur only inside denials (不能保证, 并非自行购买, 不是推介购买, 不是广告推荐, 不是诊所效果保证). No WhatsApp, WeChat, `tel:`, `mailto:`, +852, or booking pitch.

These 15 packs do not cite Cap. 231, Cap. 161, Cap. 138, or the Medical Council, and they do not say the Council has approved the page. Prescription lines say 注册医生 and 香港注册适应症. The site-wide「不能代替註冊醫生」line stays in the shell and in the cmn opening; these daily and early teaching packs do not each repeat it, which matches the canonical topic objects. The shared `caveat` constant in the Simplified file is used on later procedure-day packs, outside this batch.

Literature numbers stay study results. LAMP2 percentages, the Liwan “about one in five / ~20.5%” sentence, and the cataract risk table are still labelled as not a personal probability.

## Faithfulness notes

Naturalization that keeps the clinical point: 流眼水 → 反射性流泪; 「清眼」→ 不要自行点散瞳滴眼液“让眼睛更清爽”; 睇唔到 → 不能等到视力受影响; 成药 → 非处方药; 标签外 → 非注册适应症; 只系 / 唔系 → 只是 / 并非; 诊所程序 on the punctal-plug bullet → 医疗程序, still inside “医生可能会讨论”. d5 drops the aside 俗称打眼底针 and keeps 玻璃体内注射. d6’s page drops the aside 本港常称糖尿上眼; cmn/d6 still says 也叫糖尿上眼. The disease name and the red-flag split are unchanged.

Two sentences are not a straight conversion:

1. **t-allergy, steroid paragraph.** Canonical: 病人不可自行續藥或購買「大力眼藥水」. Simplified: 患者不可自行续用或购买剩下的眼药水. 「大力眼药水」is the colloquial name for a strong steroid drop. 「剩下的眼药水」means a leftover bottle. The surrounding sentences still say the drug is prescription-only and must not be extended, so the page does not become a self-treatment guide, but this one clause is the wrong gloss and should be rewritten toward 强效眼药水 or an explicit steroid class. This audit does not edit the mistral pack.
2. **t-cataract, FACT clause.** Canonical zh-Hant currently reads 「未顯示臨床優勢可把飛秒寫成「標準升級」」, with no 不能 between 優勢 and 可把. The Simplified sentence restores it: 「未显示临床优势，不能把飞秒写成‘标准升级’。」 That matches the next clause (FEMCAT did not show superiority) and the page’s refusal to call FLACS a standard upgrade. It is a negation the Traditional line has lost. This audit does not edit `src/data/topics.ts`. The Traditional sentence needs a KK correction; until then the Simplified line is the safer reading of the same trial.

## Out of scope / not done

- Did not edit `src/data/topics.ts`, `src/data/extra-topics.ts`, or `src/data/procedure-day-topics.ts`.
- Did not bump `CONTENT_VERSION`.
- Did not copy `topics-zh-hans.ts` or audio onto this branch.
- Did not re-score zh-Hans topics after t-cataract. Those packs belong to later QA batches.
- Did not listen to the `.m4a` files. Script text only.
