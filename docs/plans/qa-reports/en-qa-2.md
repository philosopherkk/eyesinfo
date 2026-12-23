# English readability QA — batch 2 (topics 16–43)

**Task:** C6B  
**Auditor:** grok-compliance  
**Date:** 2026-12-23 (HKT)  
**Source branch (read-only):** `origin/feat/mistral-i18n-and-audio-pilot` @ `032838a0a1ab6eb98fd6e944249c01038522f346`  
**File audited:** `src/i18n/topics-en.ts` (`EN_PACKS`, 66 keys)  
**Compared with canonical topics on:** `feat/compliance-and-audio-ui` (`src/data/topics.ts` and `src/data/extra-topics.ts`; this audit did not edit topic copy)  
**Scope:** t-warm, t-demodex, t-dry, t-drops, t-iol, t-early, t-yag, t-mfiol, t-octm, t-presbyopia, t-tacrolimus-eyelid, t-ptk, t-rd, t-entropion, t-epiblepharon, t-ptosis, t-nldo, t-strab, t-child, t-cl, t-steroid, t-ted, t-roles, t-dilate, t-pterygium, t-lube, t-rvo, t-lasik  
**Topic numbers:** 16–43, the 28 packs after t-cataract through t-lasik

This is a legal and clinical education QA of the polished English packs. It is not Cap. 231 certification and not Medical Council advice.

Binding standard used: PR #140 (EyesInfo, Evidence, and Cap), 22 Dec 2026. Homepage emergency banner and `/urgent` were not part of this diff and were not edited.

## Verdict

| Gate | Result |
|---|---|
| Plain British / HK English | **PASS with notes** (British `anaesthetic`, `oedema`, `colour`, `paediatric`; two American spellings noted below) |
| Clinical alignment with canonical zh-Hant | **PASS with notes** (see Findings) |
| Zero leaked Exact jargon, CJK, or editorial markers | **PASS** |
| Brand names, guarantees, testimonials, clinic contact / booking | **PASS** |
| Visible-999 body parity | **PASS** (t-strab, t-child, t-rvo keep 999; the other 25 packs add none) |
| `scripts/check-999-parity.mjs` on this batch | **PASS** (0 drifts) |
| OTC / home care vs prescription | **PASS** |
| Myth-card quote and negation | **PASS** (t-strab, t-cl, t-steroid) |
| Cap. 231 / MCHK drift | **PASS** (t-roles restates the canonical role split) |

**Overall:** the 28 packs are fit to keep as the English reading of topics 16–43. Do not copy `topics-en.ts` onto this branch in this task.

## Method

1. Fetched `origin/feat/mistral-i18n-and-audio-pilot` read-only at `032838a`. Did not check out that branch and did not copy the pack into this worktree.
2. Parsed the 28 `EN_PACKS` entries and the matching canonical objects.
3. Scanned for CJK, Exact markers, American spellings, brands, contact patterns, and guarantee / booking language.
4. Compared literal `999` digits topic by topic and ran `run999Parity` on a temp root with this worktree’s canonical files plus the mistral English pack.
5. Read every pack against the canonical zh-Hant sentences.

A&E wording uses **A&E** / **go to A&E now**. Same-day dilated lines stay as soon as possible, ideally the same day.

## 999 parity

Visible-999 topics inside this batch: **t-strab, t-child, t-rvo**. Digits match. t-early and t-rd set `isAcuteEmergency: true` and keep go to A&E now without adding 999, matching the visible canonical sentences.

## OTC / home care vs prescription

- t-warm: warm compresses and lid-margin cleaning follow the examining doctor
- t-dry / t-lube: preservative-free tears relieve symptoms; ciclosporin-class drops stay prescription; punctal plugs and clinic devices stay doctor-discussed
- t-demodex: home lid care is non-medicine; oral antibiotics / antiparasitics stay prescription; unregistered overseas drops must not be imported
- t-steroid: steroid drops are prescription; do not reuse leftover “white-of-eye” drops
- t-tacrolimus-eyelid: off-label; do not buy or use as drops
- t-presbyopia: miotic drops need a prescription and a fundus exam; do not buy unregistered overseas products online
- t-cl: do not buy a steroid drop to clear redness

## Myth cards

t-strab, t-cl and t-steroid quote a belief and reject it. No bare disease name, mnemonic, exam label, or emergency instruction is labelled as a myth.

## Brands, contact, Cap. 231 / MCHK

No trade names. `guarantee` / `cure` / `success rate` / `booking` occur only inside denials. No WhatsApp, WeChat, `tel:`, `mailto:`, +852, or booking pitch.

t-roles restates the canonical split: Hong Kong ophthalmologists are Medical Council registered doctors on the specialist register; optometrists register under the Supplementary Medical Professions Ordinance; dispensing opticians do not diagnose. No Cap. 231 citation and no Council endorsement.

Literature numbers stay study results: DREAM, EAGLE, Stapleton / Lam, PEDIG, and LASIK risk lists.

## Faithfulness notes

Naturalization keeps the clinical point: 本港 → Hong Kong; 急症室 → A&E; 大力眼藥水 / 眼白啲 → leftover “white-of-eye” drops; 清眼 is not used. British forms in the batch include `anaesthetic`, `oedema`, `colour`, `paediatric`, and `ciclosporin` on t-dry.

Three items are not a straight reading of the Traditional line:

1. **t-early, dropped discussion paragraphs.** Canonical lists features worth discussing with an ophthalmologist (shallow central anterior chamber, anterior lens vault, moderate-to-high hyperopia, previous attack in either eye, first-degree angle-closure history, peripheral anterior synechiae) and a later paragraph that an over-ripe nucleus needs more energy if cataract surgery is already decided. The English pack keeps the EAGLE paragraph and the A&E warn, but those two paragraphs are absent. The emergency path is unchanged. This audit does not edit the mistral pack.
2. **t-dry, red-flag line.** Canonical: 不對稱紅腫大量分泌. English: “one-sided red swelling with heavy discharge” / “one red and swollen eye”. Asymmetry is not the same as one side only. The rest of the red-flag split is intact.
3. **Register.** t-steroid uses American `cyclosporine`; t-dry uses British `ciclosporin`. t-lube uses `blurry` where other packs use `blurred`. t-strab keeps the official study name Pediatric Eye Disease Investigator Group.

## Out of scope / not done

- Did not edit canonical zh-Hant topic files.
- Did not bump `CONTENT_VERSION`.
- Did not copy `topics-en.ts` onto this branch.
- Did not re-score English topics 1–15 or 44–71.
- Did not audit `procedure-day-en.ts`.
