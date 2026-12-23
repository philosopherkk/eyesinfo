# Japanese readability QA — batch 1 (topics 1–15)

**Task:** C7  
**Auditor:** grok-compliance  
**Date:** 2026-12-23 (HKT)  
**Source branch (read-only):** `origin/feat/mistral-i18n-and-audio-pilot` @ `032838a0a1ab6eb98fd6e944249c01038522f346`  
**Polish commits:** `36ae24a` (d1–d5), `d689baf` (d6–d10), `4729543` (t-allergy, t-vegf, t-chalazion, t-myopia, t-cataract)  
**Later batch-1 edits:** `e3a79f6` (`M-JA-999-FIX`) removed injected 999 clauses. The 15 packs in this batch otherwise follow the polish commits above.  
**File audited:** `src/i18n/topics-ja.ts` (`JA_PACKS`)  
**Compared with canonical topics on:** `feat/compliance-and-audio-ui` (`src/data/topics.ts`; this audit did not edit topic copy)  
**Scope:** d1, d2, d3, d4, d5, d6, d7, d8, d9, d10, t-allergy, t-vegf, t-chalazion, t-myopia, t-cataract  
**Also read:** Japanese pilot scripts `src/data/audio-scripts/ja/d1–d10.json` on the same commit (spoken form of the ten daily topics)

This is a legal and clinical education QA of the polished Japanese packs. It is not Cap. 231 certification and not Medical Council advice.

Binding standard used: PR #140 (EyesInfo, Evidence, and Cap), 22 Dec 2026. Homepage emergency banner and `/urgent` were not part of this diff and were not edited.

Audio notice placement follows the later KK end-only ruling already locked on this worktree (`M-AUDIO-PILOT-TTS-CLEAN`, C4B). The C7 queue text still says “once at the opening”; that earlier PR #140 line is superseded for spoken tracks. Reminder markers `再提醒一次：`, `再次提醒：`, `To repeat:`, and `繰り返しますが、` remain rejected.

## Verdict

| Gate | Result |
|---|---|
| Unified です・ます style | **PASS** (0 plain `だ。` / `である。` endings in the 15 packs) |
| Zero Chinese calques (`専題` / `本港` / `急症室`) and Cantonese leaks | **PASS** |
| Clinical alignment with canonical zh-Hant | **PASS with notes** (see Findings) |
| Brand names, guarantees, testimonials, clinic contact / booking | **PASS** |
| Invented 999 on topics whose canonical page has neither the digits nor `isAcuteEmergency: true` | **PASS** (0 / 11) |
| 999 kept where the visible canonical sentences already contain the digits | **PASS** (d4, d9, t-chalazion) |
| `scripts/check-999-parity.mjs` on this batch | **PASS** (0 drifts). Full mistral locale packs plus audio vs this worktree’s canonical files: **0 drifts** |
| d2 OTC / home care vs prescription (Cap. 161 / Cap. 138) | **PASS** |
| Myth-card quote and negation | **PASS** (one card, on t-cataract) |
| Cap. 231 / MCHK drift | **PASS** (no ordinance citation and no Council endorsement in these 15 packs) |
| ja d1–d10 audio: one end-only notice, no trailing reminder, 999 only on d4 / d8 / d9 | **PASS** |

**Overall:** the 15 packs are fit to keep as the Japanese reading of these topics after the `e3a79f6` 999 cleanup. Do not copy `topics-ja.ts` onto this branch in this task. Do not turn locale 999 reporting into an `npm run check:compliance` failure; this worktree’s compliance gate still does not include `check-999-parity.mjs`.

## Method

1. Fetched `origin/feat/mistral-i18n-and-audio-pilot` read-only at `032838a`. Did not check out that branch and did not copy the pack into this worktree.
2. Parsed the 15 `JA_PACKS` entries with `parseLocalePack` and the matching objects in `src/data/topics.ts` with `parseCanonicalTopics`.
3. Read every pack and every ja d1–d10 script in full against the canonical zh-Hant sentences and the PR #140 rules.
4. Scanned the 15 bodies for `専題` / `本港` / `急症室`, Cantonese particles, Traditional-only glyphs that Japanese does not use, Exact / editorial markers, the site brand and contact lists, guarantee / testimonial / booking patterns, and Cap. 161 / 138 / 231 and Medical Council wording.
5. Ran `run999Parity` with this worktree’s canonical topic files plus the mistral locale packs and Japanese audio scripts in a temp root. Ran the Japanese audio close and 999 scan on the ten scripts.

`TopicPack` does not carry `refs`, `category`, `seekCareLevel`, or `isAcuteEmergency`. Those fields stay on the canonical object. A lower string count in the pack is that metadata, not a dropped section.

Japanese uses `救急外来` for A&E. That is the Japanese reading of canonical `立即急症室`, not a calque of the Hong Kong Chinese term.

## 999 parity

Visible-999 topics inside this batch, using the parity script’s locale rule (canonical object contains `999`): **d4, d9, t-chalazion**.

d4 and d8 also set `isAcuteEmergency: true`. Locale packs are compared with literal digits only. Spoken audio still needs 999 when the canonical body contains the digits or sets that flag.

| Topic | Canonical digits `999` | `isAcuteEmergency` | JA digits `999` | Script | Reading |
|---|---|---|---|---|---|
| d1 | no | no | no | aligned | Same-day dilated path and すぐに救急外来 for a curtain or sudden drop. No added 999 |
| d2 | no | no | no | aligned | A&E lines stay すぐに救急外来. No added 999 |
| d3 | no | no | no | aligned | Acute angle-closure line is すぐに救急外来. No added 999 |
| d4 | yes | yes | yes | aligned | 999に電話 kept on the acute angle-closure lines, including the cannot-travel sentence |
| d5 | no | no | no | aligned | Same-day distortion / central dark patch; curtain or sudden blindness is 救急外来. No added 999 |
| d6 | no | no | no | aligned | New floaters without a curtain stay same-day dilated. Curtain or sudden drop is 救急外来. No added 999 |
| d7 | no | no | no | aligned | Pain with headache and vomiting, or sudden vision loss, is 救急外来. No added 999 |
| d8 | no | yes | no | aligned | Visible sentences match: すぐに救急外来, no digits. EmergencyShell still covers the acute flag. ja/d8 audio does say 999に電話 |
| d9 | yes | no | yes | aligned | Severe or cannot travel: 999に電話するか救急外来 kept |
| d10 | no | no | no | aligned | No 999 added. Surgery stays a doctor discussion |
| t-allergy | no | no | no | aligned | No 999 added. Red-flag path is delegated to the steroid-sparing page, as in zh-Hant |
| t-vegf | no | no | no | aligned | Endophthalmitis and curtain lines stay 救急外来. No added 999 |
| t-chalazion | yes | no | yes | aligned | Both 999 sentences kept, including cannot get there or severe: 999に電話するか救急外来 |
| t-myopia | no | no | no | aligned | Curtain or sudden blindness is 救急外来. No added 999 |
| t-cataract | no | no | no | aligned | Endophthalmitis and curtain lines are 救急外来. No added 999 |

A&E wording in the packs uses **救急外来**. The path is the same as canonical 立即急症室: go now, and do not send a true A&E reader only to “see an eye doctor soon”. Same-day dilated lines stay できるだけ早く、できれば当日、散瞳眼底検査.

## OTC / home care vs prescription

d2 matches the canonical split and the PR #140 ruling:

- 防腐剤を含まない人工涙液は、症状を和らげる潤滑剤です
- 温罨法の後、まぶたの縁をマッサージして清潔にすることは、MGDでよく行われる家庭でのケアです
- 抗炎症点眼薬（シクロスポリン類など）は処方薬です。登録医師が香港の登録適応に沿って使用を決めます。自分で購入して使う市販薬ではありません
- 涙点プラグ sits in the “医師は…話し合うことがあります” list, with すべての人に必要というわけではありません. It is not written as home care

ja/d2 says the same thing: preservative-free tears are a lubricant, warm compress plus lid massage and cleaning is home care, and prescription anti-inflammatory drops and punctal plugs are for a registered doctor to decide.

Elsewhere in the batch the same boundary holds. d7 and t-allergy: do not buy steroid drops yourself or extend the course; ciclosporin stays prescription; eyelid tacrolimus stays off-label and must not be used as drops. d9: warm compress, massage, and lid cleaning are home care that follows the consultation; antibiotics for a stye are prescribed. d10: a short anti-inflammatory drop, if used, is the doctor’s decision. t-myopia: low-dose atropine concentration and stopping are a registered doctor’s decision; parents do not dilute or buy unofficial preparations. Glaucoma drops on d4 stay prescription, with no trade names.

No pack tells the reader to start, share, or stop a prescription medicine on their own.

## Myth card

The only myth heading in the 15 packs is t-cataract: 「熟してから」手術？（よくある誤解）.

The next sentence quotes the belief and rejects it: 「白内障は熟透／完全に濁ってから手術をする」は、ほとんどが昔の考えで、現在の超音波乳化手術の一般的な基準ではありません. The page does not say everyone must have surgery now, and it does not say everyone must wait. No bare disease name, mnemonic, exam label, or emergency instruction is labelled as a myth.

d3’s warn block is the same rejection in short form (“熟してから手術を” is not the modern rule). It is not a separate myth card.

## Audio authority notice (ja d1–d10)

Each Japanese script starts with the teaching content. The registered-doctor disclaimer and Traditional Chinese authority notice appear once, at the end, in the approved close:

`これは公衆衛生の教育であり、登録医師に代わるものではありません。全ての資料は eyesinfo.org の繁体字中国語版に準拠します。`

None of the ten scripts contains `繰り返しますが、`, 再提醒一次, 再次提醒, or `To repeat:`. No raw Chinese parentheticals.

999 in these ten scripts is only on **d4, d8, and d9**. d1, d2, d3, d5, d6, d7, and d10 do not say 999.

d10 audio adds a general A&E line for sudden vision loss or severe eye pain with headache and vomiting. The canonical d10 page has no A&E sentence. That extra line does not invent 999.

Spoken tracks use **救急室**; the reading packs use **救急外来**. Both name the same A&E path.

## Brands, contact, Cap. 231 / MCHK

No trade names from the site brand list (Restasis, Xiidra, Lucentis, Eylea, Systane, IOL platforms, laser platforms, and the rest of that list). Anti-VEGF teaching uses the INNs ranibizumab, aflibercept, brolucizumab, faricimab and verteporfin, and says the EVEREST II figures are that trial’s results, not a personal forecast and not a product ranking.

`保証` / `成功率` occur only inside denials (保証するものではありません, クリニックの成功率ではありません, 成功率を示したりするものではありません). No WhatsApp, WeChat, `tel:`, `mailto:`, +852, or booking pitch in these 15 packs.

These 15 packs do not cite Cap. 231, Cap. 161, Cap. 138, or the Medical Council, and they do not say the Council has approved the page. Prescription lines say 登録医師 and 香港の登録適応. The site-wide “cannot replace a registered doctor” line stays in the shell and in the Japanese audio close; these daily and early teaching packs do not each repeat it, which matches the canonical topic objects.

Literature numbers stay study results. LAMP2 percentages (28.4 / 45.9 / 53.0), the Liwan “about one in five / about 20.5%” sentence, CNTGS intention-to-treat vs cataract-censored wording, OHTS, EAGLE, FACT, FEMCAT, ESCRS, AREDS2 and UKPDS are still labelled as not a personal probability.

## Faithfulness notes

Naturalization that keeps the clinical point: 流眼水 → 反射的に涙が出ます; 「清眼」→ 自分で散瞳薬を購入して「目をすっきり」させることはしないでください; 睇唔到 → 見え方に異常が出るまで待たないでください; 成藥 → 市販薬; 標籤外 → 適応外; 大力眼藥水 → 「強力な点眼薬」. d5 drops the aside 俗稱打眼底針 and keeps 硝子体内注射. d6 drops the aside 本港常稱糖尿上眼. The disease name and the red-flag split are unchanged.

d9 correctly glosses 屈光評估 as 屈折検査, with the “not every time” hedge intact.

t-vegf names wet AMD, diabetic macular oedema, and retinal vein occlusion, matching the canonical opening list.

Two sentences are not a straight reading of the Traditional line:

1. **d6, opening pathophysiology.** Canonical: 長期高血糖損傷視網膜微血管，造成滲漏、黃斑水腫、缺血及異常新生血管，可致玻璃體出血或牽引性視網膜脫離. Japanese: 長期にわたる高血糖は、網膜の毛細血管を傷つけることがあります. The later symptom and red-flag lines still cover floaters, curtain, and same-day dilated exam. The omitted leak / oedema / ischaemia / neovascular / vitreous-haemorrhage chain is a condensation, not a contradictory instruction. This audit does not edit the mistral pack.
2. **t-cataract, FACT clause.** Canonical zh-Hant on this worktree still reads 「未顯示臨床優勢，不能把飛秒寫成「標準升級」」. The mistral canonical copy of that sentence has lost 不能. The Japanese sentence restores the negation: 主要な視力の結果において、従来の超音波乳化に対してフェムト秒レーザーに「標準的な改良」と言える臨床的な優位性を示しませんでした. That matches FACT and the page’s refusal to call FLACS a standard upgrade. This audit does not edit `src/data/topics.ts`.

## Out of scope / not done

- Did not edit `src/data/topics.ts`, `src/data/extra-topics.ts`, or `src/data/procedure-day-topics.ts`.
- Did not bump `CONTENT_VERSION`.
- Did not copy `topics-ja.ts` or audio onto this branch.
- Did not re-score Japanese topics after t-cataract. Those packs belong to later QA batches.
- Did not listen to the `.m4a` files. Script text only.
- Did not audit `procedure-day-ja.ts`. This batch is the 15 topic packs named in M-JA-01..03.
