# zh-Hans readability QA — batch 2 (topics 16–43)

**Task:** C5B  
**Auditor:** grok-compliance  
**Date:** 2026-12-23 (HKT)  
**Source branch (read-only):** `origin/feat/mistral-i18n-and-audio-pilot` @ `032838a0a1ab6eb98fd6e944249c01038522f346`  
**File audited:** `src/i18n/topics-zh-hans.ts` (`HAN_PACKS`)  
**Compared with canonical topics on:** `feat/compliance-and-audio-ui` (`src/data/topics.ts` and `src/data/extra-topics.ts`; this audit did not edit topic copy)  
**Scope:** t-warm, t-demodex, t-dry, t-drops, t-iol, t-early, t-yag, t-mfiol, t-octm, t-presbyopia, t-tacrolimus-eyelid, t-ptk, t-rd, t-entropion, t-epiblepharon, t-ptosis, t-nldo, t-strab, t-child, t-cl, t-steroid, t-ted, t-roles, t-dilate, t-pterygium, t-lube, t-rvo, t-lasik  
**Topic numbers:** 16–43, the 28 packs after t-cataract through t-lasik

This is a legal and clinical education QA of the naturalized Simplified packs. It is not Cap. 231 certification and not Medical Council advice.

Binding standard used: PR #140 (EyesInfo, Evidence, and Cap), 22 Dec 2026. Homepage emergency banner and `/urgent` were not part of this diff and were not edited.

## Verdict

| Gate | Result |
|---|---|
| Zero `本港` / `急症室` / Cantonese leaks in the 28 packs | **PASS** |
| Residual Traditional characters | **PASS** (0 hits on Traditional-only glyphs) |
| Clinical faithfulness to canonical zh-Hant | **PASS with notes** (see Findings) |
| Brand names, guarantees, testimonials, clinic contact / booking | **PASS** |
| Visible-999 body parity | **PASS** (t-strab, t-child, t-rvo keep 999; the other 25 packs add none) |
| `scripts/check-999-parity.mjs` on this batch | **PASS** (0 drifts). Full mistral `topics-zh-hans.ts` vs this worktree’s canonical files: **0 drifts** |
| d2-style OTC / home care vs prescription where these packs discuss drops | **PASS** |
| Myth-card quote and negation | **PASS** (t-strab, t-cl, t-steroid) |
| Cap. 231 / MCHK drift | **PASS** (t-roles restates the canonical role split; no Cap. 231 citation and no Council endorsement) |

**Overall:** the 28 packs are fit to keep as the Simplified reading of topics 16–43. Do not copy `topics-zh-hans.ts` onto this branch in this task. Do not turn locale 999 reporting into an `npm run check:compliance` failure.

## Method

1. Fetched `origin/feat/mistral-i18n-and-audio-pilot` read-only at `032838a`. Did not check out that branch and did not copy the pack into this worktree.
2. Parsed the 28 `HAN_PACKS` entries with `parseLocalePack` and the matching canonical objects with `parseCanonicalTopics`.
3. Scanned the 28 bodies for `本港`, `急症室`, `專題`, Cantonese particles (`睇`, `唔`, `嘅`, `咗`, `啲`, `喺`, `冇`, `佢`, `嘢`), Traditional-only glyphs, the site brand and contact lists, and guarantee / booking patterns.
4. Ran `run999Parity` with this worktree’s canonical topic files plus the mistral `topics-zh-hans.ts` in a temp root.
5. Read every pack against the canonical zh-Hant sentences, including red-flag paths, prescription boundaries, and literature hedges.

`TopicPack` does not carry `refs`, `category`, `seekCareLevel`, or `isAcuteEmergency`. Those fields stay on the canonical object.

A&E wording in the packs uses **急诊室**. The path is the same as canonical 立即急症室. Same-day dilated lines stay 尽快（最好当日）散瞳.

## 999 parity

Visible-999 topics inside this batch (canonical object contains `999`): **t-strab, t-child, t-rvo**.

t-early, t-rd and t-rvo also set `isAcuteEmergency: true`. Locale packs are compared with literal digits only. t-early and t-rd keep 立即前往急诊室 and do not add 999, matching the visible canonical sentences.

| Topic | Canonical digits `999` | `isAcuteEmergency` | zh-Hans digits `999` | Script | Reading |
|---|---|---|---|---|---|
| t-warm … t-presbyopia | no | t-early yes | no | aligned | A&E lines stay 急诊室. No added 999 |
| t-tacrolimus-eyelid … t-nldo | no | t-rd yes | no | aligned | t-rd keeps 立即前往急诊室. No added 999 |
| t-strab | yes | no | yes | aligned | 无法前往：999 kept, including 急诊室／999 |
| t-child | yes | no | yes | aligned | 急诊室／999 kept on the nystagmus red-flag line |
| t-cl … t-lasik | t-rvo yes | t-rvo yes | t-rvo yes | aligned | t-rvo keeps 致电 999. Other packs in this span add none |

## OTC / home care vs prescription

Where these packs discuss drops, the canonical split holds:

- t-warm: warm compress and lid cleaning are home care that follows the consultation
- t-dry / t-lube: preservative-free lubricants relieve symptoms; ciclosporin-class drops stay prescription; punctal plugs and in-clinic devices stay doctor-discussed
- t-demodex: home lid care is non-drug; oral antibiotics / antiparasitics stay prescription; unregistered overseas drops must not be imported
- t-steroid: steroid drops are prescription; do not reuse leftover “whitening” drops
- t-tacrolimus-eyelid: off-label eyelid use; do not buy or use as drops
- t-presbyopia: miotic drops need a prescription and a prior fundus exam; unregistered overseas products must not be bought online
- t-cl: do not buy antibiotic or steroid drops yourself to “clear redness”

No pack tells the reader to start, share, or stop a prescription medicine on their own.

## Myth cards

- t-strab 「常见误解（家长向）」 quotes parent beliefs and rejects them in the next cell (flat nasal bridge does not prove pseudoesotropia; growing up does not guarantee alignment).
- t-cl 「常见误解（卫生方面）」 quotes hygiene myths and rejects them (boiled water is not a contact-lens disinfection system; buying steroid drops to clear redness can worsen infection).
- t-steroid 「常见误解」 rejects red-eye-always-needs-steroid, whitening drops as lubricant, and self-stopping or endless continuation.

No bare disease name, mnemonic, exam label, or emergency instruction is labelled as a myth.

## Brands, contact, Cap. 231 / MCHK

No trade names from the site brand list. LASIK / SMILE / PRK stay procedure classes. Lubricant ingredients stay classes (hyaluronate, carboxymethylcellulose, and the rest of the canonical list).

`保证` / `预约` / `根治` / `成功率` occur only inside denials (不是保证, 不作预约, 不是根治, 不是诊所成功率). No WhatsApp, WeChat, `tel:`, `mailto:`, +852, or booking pitch.

t-roles restates the canonical split: Hong Kong ophthalmologists are Medical Council registered doctors on the specialist register; optometrists register under the Supplementary Medical Professions Ordinance; opticians make spectacles and do not diagnose. The pack does not cite Cap. 231 and does not say the Council has approved the page. 「发现眼病应转介医生」 is the canonical professional-role sentence, not a site referral offer.

Literature numbers stay study results. DREAM omega-3, EAGLE, Stapleton / Lam contact-lens rates, PEDIG occlusion, and LASIK risk lists are still labelled as not a personal probability or clinic success rate.

## Faithfulness notes

Naturalization that keeps the clinical point: 本港 → 香港; 急症室 → 急诊室; 專題 → 专题; 常用嘅 / 唔好自己開療程 → standard Simplified; 眼白啲 → 「增白眼药水」; 大力擠壓 → 用力挤压. t-strab drops the aside 本港常称斗鸡眼、瞓眼、斜眼 and keeps the clinical definition.

Two sentences are not a straight conversion:

1. **t-dry, red-flag line.** Canonical: 不對稱紅腫大量分泌. Simplified: 单侧明显红肿伴大量分泌物. 不對稱 means the two eyes differ; 单侧 means one side only. The rest of the line (sudden vision drop, photophobia, dry mouth / joint pain / rash) is unchanged, and the path is still “not ordinary dry eye”. This audit does not edit the mistral pack.
2. **t-nldo, after acute dacryocystitis.** Canonical: 根治通道多留待炎症消退後評估. Simplified: 是否修复通道多留待炎症消退后评估. The Simplified line drops 根治 and keeps the timing: repair of the passage waits until inflammation settles. The clinical sequence is intact.

## Out of scope / not done

- Did not edit `src/data/topics.ts`, `src/data/extra-topics.ts`, or `src/data/procedure-day-topics.ts`.
- Did not bump `CONTENT_VERSION`.
- Did not copy `topics-zh-hans.ts` onto this branch.
- Did not re-score zh-Hans topics 1–15 or 44–71.
- Did not audit audio scripts. This batch is the 28 Simplified packs named above.
