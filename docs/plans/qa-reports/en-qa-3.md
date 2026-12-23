# English readability QA — batch 3 (topics 44–71)

**Task:** C6C  
**Auditor:** grok-compliance  
**Date:** 2026-12-23 (HKT)  
**Source branch (read-only):** `origin/feat/mistral-i18n-and-audio-pilot` @ `032838a0a1ab6eb98fd6e944249c01038522f346`  
**Files audited:** `src/i18n/topics-en.ts` (topics 44–66) and `src/i18n/procedure-day-en.ts` (topics 67–71)  
**Compared with canonical topics on:** `feat/compliance-and-audio-ui` (`src/data/extra-topics.ts` and `src/data/procedure-day-topics.ts`; this audit did not edit topic copy)  
**Scope:** t-uveitis, t-gldrops, t-migraine, t-strabsx, t-scleritis, t-gca, t-chem, t-high-myopia-pathology, t-keratoconus, t-allergy-hk, t-bluelight, t-colour-vision, t-steroid-sparing, t-glaucoma-monitor, t-optic-neuritis, t-corneal-transplant, t-nystagmus, t-ocular-tumours, t-macular-hole, t-erm, t-mlt, t-elt-migs, t-pal-stairs, t-ivt-day, t-chalazion-day, t-barrier-laser, t-yag-cap, t-cataract-day

This is a legal and clinical education QA of the polished English packs. It is not Cap. 231 certification and not Medical Council advice.

Binding standard used: PR #140 (EyesInfo, Evidence, and Cap), 22 Dec 2026. Homepage emergency banner and `/urgent` were not part of this diff and were not edited.

## Verdict

| Gate | Result |
|---|---|
| Plain British / HK English | **PASS with notes** (British `oedema`, `colour`, `paediatric` / `neovascularisation`; t-uveitis uses American `cyclosporine`) |
| Clinical alignment with canonical zh-Hant | **PASS** |
| Zero leaked Exact jargon, CJK, or editorial markers | **PASS** |
| Brand names, guarantees, testimonials, clinic contact / booking | **PASS** |
| Visible-999 body parity | **PASS** (digits match on all 28) |
| `scripts/check-999-parity.mjs` on this batch | **PASS** (0 drifts) |
| OTC / home care vs prescription | **PASS** |
| Myth-card quote and negation | **PASS** |
| Cap. 231 / MCHK drift | **PASS** |
| Procedure-day cannot-travel 999 | **PASS** (all five packs keep call 999) |

**Overall:** the 28 packs are fit to keep as the English reading of topics 44–71, including `procedure-day-en.ts`. Do not copy the English packs onto this branch in this task.

## Method

1. Fetched `origin/feat/mistral-i18n-and-audio-pilot` read-only at `032838a`. Did not check out that branch and did not copy the packs into this worktree.
2. Parsed `EN_PACKS` for topics 44–66 and `PROCEDURE_DAY_EN` for the five procedure-day topics. Parsed the matching canonical objects.
3. Scanned for CJK, Exact markers, American spellings, brands, contact patterns, and guarantee / booking language.
4. Compared literal `999` digits topic by topic and ran `run999Parity` on a temp root with this worktree’s canonical files plus both mistral English files.
5. Read red-flag paths, prescription boundaries, myth cards, literature hedges, and procedure-day cannot-travel lines against the canonical sentences.

A&E wording uses **A&E** / **go to A&E now**. True A&E cannot-travel lines keep **call 999**. Same-day dilated lines stay as soon as possible, ideally the same day.

## 999 parity

Visible-999 topics in this batch match the canonical digit set. Topics without canonical digits also add none: t-uveitis, t-gldrops, t-migraine, t-scleritis, t-pal-stairs.

t-gca and t-chem keep go to A&E now and call 999 if you cannot get there. All five procedure-day packs keep call 999 on the cannot-travel lines.

t-pal-stairs correctly stays off the A&E path: return to the original lens dispenser; this is not an A&E path.

## OTC / home care vs prescription

- t-uveitis / t-scleritis: do not use leftover steroid drops; immunosuppression waits until infection is excluded
- t-gldrops: five drop classes stay prescription; do not change dose, stop, or share leftover bottles
- t-gca: do not start, taper, or stop systemic steroids yourself
- t-chem: rinse first; later antibiotics, steroids, and cycloplegics are doctor-prescribed
- t-allergy-hk / t-steroid-sparing: do not buy steroid drops to stop itch; ciclosporin is prescription; eyelid tacrolimus stays off-label
- t-corneal-transplant: do not increase drop dose yourself when RSVP symptoms appear
- Procedure-day packs: postoperative drops follow the written prescription; no DIY timetable

## Myth cards

Myth tables quote a belief and reject it on t-high-myopia-pathology, t-keratoconus, t-allergy-hk, t-colour-vision, t-steroid-sparing, t-mlt, t-elt-migs, t-erm, and the related later topics that carry 常見誤解. t-bluelight restates three product claims and rejects them with AAO / Cochrane wording. No bare disease name, mnemonic, exam label, or emergency instruction is labelled as a myth.

## Brands, contact, Cap. 231 / MCHK

No trade names. Glaucoma drops stay classes. Anti-VEGF teaching stays INN / class. MLT, ELT, and MIGS stay mechanism education. Procedure-day packs list IOL classes only.

`guarantee` / `cure` / `success rate` / `booking` occur only inside denials. No WhatsApp, WeChat, `tel:`, `mailto:`, +852, or booking pitch. These packs do not cite Cap. 231 and do not say the Medical Council has approved the page.

Literature numbers stay study results: Lord multifocal falls OR 2.29, BMES / MESA, Beaver Dam, Chew 1999, COMS, ONTT, Cochrane 2023, and LiGHT figures kept on SLT rather than moved onto MLT.

## Faithfulness notes

The 28 packs track the canonical red-flag split, prescription boundary, and literature hedges. Procedure-day packs keep the same-day sequence and the cannot-travel 999 lines. t-cataract-day refuses to call femtosecond assistance an upgrade and points FACT / FEMCAT back to the existing cataract page.

One register note: t-uveitis uses American `cyclosporine` in the immunosuppressant class list. t-steroid-sparing uses British `ciclosporin` and notes the American spelling. This audit does not edit the mistral pack.

## Out of scope / not done

- Did not edit canonical zh-Hant topic files.
- Did not bump `CONTENT_VERSION`.
- Did not copy `topics-en.ts` or `procedure-day-en.ts` onto this branch.
- Did not re-score English topics 1–43.
- Did not audit audio scripts.
