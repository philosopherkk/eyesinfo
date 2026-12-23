# zh-Hans readability QA — batch 3 (topics 44–71)

**Task:** C5C  
**Auditor:** grok-compliance  
**Date:** 2026-12-23 (HKT)  
**Source branch (read-only):** `origin/feat/mistral-i18n-and-audio-pilot` @ `032838a0a1ab6eb98fd6e944249c01038522f346`  
**File audited:** `src/i18n/topics-zh-hans.ts` (`HAN_PACKS`, 71 keys)  
**Compared with canonical topics on:** `feat/compliance-and-audio-ui` (`src/data/extra-topics.ts` and `src/data/procedure-day-topics.ts`; this audit did not edit topic copy)  
**Scope:** t-uveitis, t-gldrops, t-migraine, t-strabsx, t-scleritis, t-gca, t-chem, t-high-myopia-pathology, t-keratoconus, t-allergy-hk, t-bluelight, t-colour-vision, t-steroid-sparing, t-glaucoma-monitor, t-optic-neuritis, t-corneal-transplant, t-nystagmus, t-ocular-tumours, t-macular-hole, t-erm, t-mlt, t-elt-migs, t-pal-stairs, t-ivt-day, t-chalazion-day, t-barrier-laser, t-yag-cap, t-cataract-day  
**Topic numbers:** 44–71

This is a legal and clinical education QA of the naturalized Simplified packs. It is not Cap. 231 certification and not Medical Council advice.

Binding standard used: PR #140 (EyesInfo, Evidence, and Cap), 22 Dec 2026. Homepage emergency banner and `/urgent` were not part of this diff and were not edited.

## Verdict

| Gate | Result |
|---|---|
| Zero `本港` / `急症室` / Cantonese leaks in the 28 packs | **PASS** |
| Residual Traditional characters | **PASS** |
| Clinical faithfulness to canonical zh-Hant | **PASS with notes** (see Findings) |
| Brand names, guarantees, testimonials, clinic contact / booking | **PASS** |
| Visible-999 body parity | **PASS** (digits match on all 28) |
| `scripts/check-999-parity.mjs` on this batch | **PASS** (0 drifts) |
| OTC / home care vs prescription | **PASS** |
| Myth-card quote and negation | **PASS** |
| Cap. 231 / MCHK drift | **PASS** |

**Overall:** the 28 packs are fit to keep as the Simplified reading of topics 44–71, including the five procedure-day packs. Do not copy `topics-zh-hans.ts` onto this branch in this task.

## Method

1. Fetched `origin/feat/mistral-i18n-and-audio-pilot` read-only at `032838a`. Did not check out that branch and did not copy the pack into this worktree.
2. Parsed the 28 `HAN_PACKS` entries and the matching canonical objects.
3. Scanned for `本港`, `急症室`, `專題`, Cantonese particles, Traditional-only glyphs, brands, contact patterns, and guarantee / booking language.
4. Compared literal `999` digits topic by topic. Ran `run999Parity` on the temp root that combines this worktree’s canonical files with the mistral Simplified pack.
5. Read red-flag paths, prescription boundaries, myth cards, literature hedges, and the five procedure-day cannot-travel 999 lines against the canonical sentences.

A&E wording uses **急诊室**. True A&E cannot-travel lines keep 致电 999. Same-day dilated lines stay 尽快（最好当日）散瞳.

## 999 parity

Visible-999 topics in this batch match the canonical digit set: t-strabsx, t-gca, t-chem, t-high-myopia-pathology, t-keratoconus, t-allergy-hk, t-bluelight, t-colour-vision, t-steroid-sparing, t-glaucoma-monitor, t-optic-neuritis, t-corneal-transplant, t-nystagmus, t-ocular-tumours, t-macular-hole, t-erm, t-mlt, t-elt-migs, t-ivt-day, t-chalazion-day, t-barrier-laser, t-yag-cap, t-cataract-day.

Topics without canonical digits also add none: t-uveitis, t-gldrops, t-migraine, t-scleritis, t-pal-stairs.

t-gca and t-chem set `isAcuteEmergency: true` and already contain visible 999. Procedure-day packs keep 无法自行前往：致电 999 on the cannot-travel lines.

t-pal-stairs correctly stays off the A&E path: 回原配镜处检查——不是急诊室路径.

## OTC / home care vs prescription

- t-uveitis / t-scleritis: do not use leftover steroid drops; immunosuppression waits until infection is excluded
- t-gldrops: five drop classes stay prescription; do not change dose, stop, or lend leftover bottles; oral acetazolamide is not a home rescue pill
- t-gca: do not start, taper, or stop systemic steroids yourself
- t-chem: rinse first; antibiotics, steroids, and cycloplegics after emergency care are doctor-prescribed
- t-allergy-hk / t-steroid-sparing: do not buy steroid drops to stop itch; ciclosporin is prescription; eyelid tacrolimus stays off-label and is not a drop
- t-corneal-transplant: do not increase drop dose yourself when RSVP symptoms appear
- Procedure-day packs: postoperative drops follow the written prescription; no DIY timetable

## Myth cards

Myth tables on t-high-myopia-pathology, t-keratoconus, t-allergy-hk, t-colour-vision, t-steroid-sparing, t-optic-neuritis, t-corneal-transplant, t-nystagmus, t-ocular-tumours, t-macular-hole, t-erm, t-mlt, and t-elt-migs quote a belief and reject it in the next cell. t-bluelight restates three product claims and rejects them with AAO / Cochrane wording. No bare disease name, mnemonic, exam label, or emergency instruction is labelled as a myth.

## Brands, contact, Cap. 231 / MCHK

No trade names. Glaucoma drops stay classes, including brimonidine as a class example as in canonical. Anti-VEGF teaching stays INN / class. MLT, ELT, and MIGS stay mechanism education, not product ranking.

`保证` / `预约` / `根治` / `成功率` occur only inside denials. No WhatsApp, WeChat, `tel:`, `mailto:`, +852, or booking pitch. These packs do not cite Cap. 231 and do not say the Medical Council has approved the page.

Literature numbers stay study results: Lord multifocal falls OR 2.29, BMES / MESA ERM rates, Beaver Dam FTMH, Chew 1999, COMS, ONTT, Cochrane 2023 CD013244, and Durr 2020 ELT review limits.

## Faithfulness notes

Naturalization keeps the clinical point: 本港 → 香港; 急症室 → 急诊室; 專題 → 专题; 眼白啲 → 增白眼药水; 短暫單眼黑矇 → 短暂单眼视力丧失; 勝算比 → 优势比. Procedure-day packs keep the same-day sequence and the cannot-travel 999 lines.

One punctuation defect:

1. **t-gca.** The sentence `与视网膜动脉阻塞的急症重叠见专题‘视网膜血管阻塞’।` ends with a Devanagari danda `।` instead of a Chinese full stop. The clinical cross-reference is intact. This audit does not edit the mistral pack.

t-bluelight’s opening key point adds `无法前往：致电 999`. The canonical key point on that page does not print the digits, but the canonical warn block does, so the topic object still requires visible 999. The path remains A&E, independent of blue-light products.

## Out of scope / not done

- Did not edit canonical zh-Hant topic files.
- Did not bump `CONTENT_VERSION`.
- Did not copy `topics-zh-hans.ts` onto this branch.
- Did not re-score zh-Hans topics 1–43.
- Did not audit audio scripts.
