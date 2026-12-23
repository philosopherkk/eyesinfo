# zh-Hant readability drafts QA — staged batches 01–08

**Task:** C8  
**Auditor:** grok-compliance  
**Date:** 2026-12-23 (HKT)  
**Source branch (read-only):** `origin/feat/mistral-i18n-and-audio-pilot` @ `032838a0a1ab6eb98fd6e944249c01038522f346`  
**Drafts audited:** `docs/plans/zh-hant-readability-drafts/batch-01.md` … `batch-08.md`  
**Canonical files checked:** `src/data/topics.ts`, `src/data/extra-topics.ts`, `src/data/procedure-day-topics.ts`  
**Compared with:** `origin/main` and this worktree `feat/compliance-and-audio-ui`  
**This audit did not edit topic copy**

This is a legal and clinical education QA of staged Traditional Chinese readability proposals. It is not Cap. 231 certification and not Medical Council advice. The drafts are not live copy.

Binding standard used: PR #140 (EyesInfo, Evidence, and Cap), 22 Dec 2026. Homepage emergency banner and `/urgent` were not part of this diff and were not edited.

## Verdict

| Gate | Result |
|---|---|
| Mistral left `extra-topics.ts` and `procedure-day-topics.ts` unchanged vs `origin/main` | **PASS** |
| Mistral left `topics.ts` unchanged vs `origin/main` | **PASS** |
| Drafts are proposals only; canonical source untouched on the mistral branch | **PASS** |
| Invented 999 on topics whose canonical page has neither the digits nor a quoted canonical 999 line | **PASS** |
| 999 kept only where the draft quotes an existing canonical 999 sentence | **PASS** |
| d1–d10 drafts add no emergency number | **PASS** |
| d2 OTC / home care vs prescription (Cap. 161 / Cap. 138) | **PASS** |
| Myth-card quote and negation | **PASS with KK confirms** |
| Cap. 231 / MCHK drift | **PASS** |
| Brand names, guarantees, clinic contact / booking in proposed wording | **PASS** |

**Overall:** the eight draft batches are fit for KK to review as readability proposals. They are not approved for source edits. KK still needs to confirm the FACT sentence, a few plain-language rewrites, and every paragraph split before any canonical file is changed. Do not copy these drafts into `src/data/*.ts` in this task. Do not bump `CONTENT_VERSION`.

## Canonical-file check

`git diff origin/main origin/feat/mistral-i18n-and-audio-pilot -- src/data/topics.ts src/data/extra-topics.ts src/data/procedure-day-topics.ts` is empty. Mistral did not modify the three canonical topic files relative to `origin/main`.

This worktree’s `src/data/topics.ts` differs from both `origin/main` and the mistral branch by one FACT sentence on t-cataract. This worktree reads `未顯示臨床優勢，不能把飛秒寫成「標準升級」`. `origin/main` and the mistral branch read `未顯示臨床優勢可把飛秒寫成「標準升級」`, with no `不能`. That difference is already on this compliance branch. It is not a mistral edit of the canonical file.

The draft for t-cataract quotes the main/mistral FACT sentence, flags the missing negation, and refuses to insert `不能` without KK. That is the correct staging stance. KK should decide whether the live Traditional line should restore `不能`, matching this worktree and the safer reading already used in the English, Simplified, and Japanese packs.

## Method

1. Fetched `origin/feat/mistral-i18n-and-audio-pilot` read-only at `032838a`. Did not check out that branch and did not copy the drafts into this worktree as live copy.
2. Diffed the three canonical topic files on the mistral branch against `origin/main` and against this worktree.
3. Read all eight draft files. Listed the 71 topics covered. Checked each batch’s review rules, proposed wording, safety checks, and KK checklist.
4. Mapped every `999` / `致電 999` mention in the drafts to a topic and compared it with the canonical visible-999 set.
5. Checked d2 and later drop / home-care passages, myth-card examples, Cap. 231 / Medical Council wording, brands, and booking / contact patterns.

## Coverage

| Batch | Topics |
|---|---|
| 01 | d1, d2, d3, d4, d5, d6, d7, d8, d9 |
| 02 | d10, t-allergy, t-vegf, t-chalazion, t-myopia, t-cataract, t-warm, t-demodex, t-dry |
| 03 | t-drops, t-iol, t-early, t-yag, t-mfiol, t-octm, t-presbyopia, t-tacrolimus-eyelid, t-ptk |
| 04 | t-rd, t-entropion, t-epiblepharon, t-ptosis, t-nldo, t-strab, t-child, t-cl, t-steroid |
| 05 | t-ted, t-roles, t-dilate, t-pterygium, t-lube, t-rvo, t-lasik, t-uveitis, t-gldrops |
| 06 | t-migraine, t-strabsx, t-scleritis, t-gca, t-chem, t-high-myopia-pathology, t-keratoconus, t-allergy-hk, t-bluelight |
| 07 | t-colour-vision, t-steroid-sparing, t-glaucoma-monitor, t-optic-neuritis, t-corneal-transplant, t-nystagmus, t-ocular-tumours, t-macular-hole, t-erm |
| 08 | t-mlt, t-elt-migs, t-pal-stairs, t-ivt-day, t-chalazion-day, t-barrier-laser, t-yag-cap, t-cataract-day |

All 71 canonical topics appear once.

## 999 parity

Batch 01 (d1–d9) adds no `999`. d4 and d8 keep the existing `立即急症室` wording and do not rewrite the emergency instruction. d4 already contains visible `999` on the canonical page; the draft leaves that sentence outside the readability rewrite.

Later batches quote `999` only on topics whose canonical page already contains the digits, including t-chalazion, t-strab, t-child, t-rvo, t-strabsx, t-gca, t-chem, t-high-myopia-pathology, t-keratoconus, t-allergy-hk, t-bluelight, t-colour-vision, t-steroid-sparing, t-glaucoma-monitor, t-optic-neuritis, t-corneal-transplant, t-nystagmus, t-ocular-tumours, t-macular-hole, t-erm, t-mlt, t-elt-migs, and the five procedure-day topics.

t-pal-stairs stays off the A&E path. t-cataract-day keeps the first emergency key point without a number, matching the canonical split.

`scripts/check-999-parity.mjs` is a locale/audio tool. These drafts are markdown proposals, not locale packs. The per-topic check above is the draft equivalent.

## OTC / home care vs prescription

d2 keeps:

- 無防腐劑人工淚液屬減輕症狀的潤滑劑
- 熱敷後按摩瞼緣並清潔，屬 MGD 常用的家居護理
- prescription anti-inflammatory drops under the registered doctor
- punctal plugs as a doctor discussion, not universal home care

Later drafts keep the same split for steroid drops, ciclosporin, eyelid tacrolimus, miotic drops, glaucoma drops, and procedure-day prescribed medicines. t-chalazion-day keeps warm compress and lid hygiene as home care.

## Myth cards

t-cataract keeps the quoted belief and its negation in the same clause: 「白內障要等熟透／全矇才做手術」多屬舊印象，並不是現今超乳時代的通用規則.

t-steroid proposes `紅眼不一定是炎症，也不一定需要類固醇` for the canonical fragment `紅眼不一定是炎症要類固醇`. KK should confirm that rewrite before any source edit.

t-cl keeps quoted hygiene myths with their corrections. Later batches instruct that any derived myth card must keep the quote and negation together. No bare disease name, mnemonic, exam label, or emergency instruction is labelled as a myth.

## Cap. 231 / MCHK, brands, contact

The drafts do not cite Cap. 231 and do not say the Medical Council has approved a page. t-roles keeps the canonical Medical Council / specialist-register / Cap. 138 role split and asks KK to confirm the public explanation.

No trade names, WhatsApp, clinic phone, +852, or booking pitch appear in the proposed wording. `保證` / `根治` / `購買` / `預約` / `轉介` occur as canonical denials or as instructions to keep those denials.

## Items ready for KK approval

Ready as readability proposals, after KK reads the 繁體:

- Paragraph splits that keep the canonical sentences and care levels
- First-use glosses for abbreviations and symbols, if KK accepts the gloss
- The d4 typography fix `随访` → `隨訪`
- Keeping emergency wording byte-for-byte unchanged

Hold for KK confirmation before any source edit:

1. **t-cataract FACT sentence.** Restore `不能`, or keep the current main/mistral wording. The draft correctly refuses to decide.
2. **d2 DEWS phrasing.** `高滲透壓惡性循環` → `淚液滲透壓上升與炎症相互加重的循環`.
3. **t-steroid myth rewrite.** Confirm the expanded red-eye sentence.
4. **t-pterygium location wording, t-lube frequency wording, t-uveitis opening wording.** Flagged in batch 05.
5. **Jargon expansions** listed in each batch checklist, including `≠本站Exact` if that internal phrase still appears on a public page.

## Out of scope / not done

- Did not edit `src/data/topics.ts`, `src/data/extra-topics.ts`, or `src/data/procedure-day-topics.ts`.
- Did not bump `CONTENT_VERSION`.
- Did not apply any draft sentence to live copy.
- Did not copy the mistral draft files onto this branch.
- Did not audit EN / JA / zh-Hans packs in this task.
