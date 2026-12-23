# Japanese readability QA — batch 2 (topics 16–43)

**Task:** C7B  
**Auditor:** grok-compliance  
**Date:** 2026-12-23 (HKT)  
**Source branch (read-only):** `origin/feat/mistral-i18n-and-audio-pilot` @ `032838a0a1ab6eb98fd6e944249c01038522f346`  
**File audited:** `src/i18n/topics-ja.ts` (`JA_PACKS`, 66 keys)  
**Compared with canonical topics on:** `feat/compliance-and-audio-ui` (`src/data/topics.ts` and `src/data/extra-topics.ts`; this audit did not edit topic copy)  
**Scope:** t-warm, t-demodex, t-dry, t-drops, t-iol, t-early, t-yag, t-mfiol, t-octm, t-presbyopia, t-tacrolimus-eyelid, t-ptk, t-rd, t-entropion, t-epiblepharon, t-ptosis, t-nldo, t-strab, t-child, t-cl, t-steroid, t-ted, t-roles, t-dilate, t-pterygium, t-lube, t-rvo, t-lasik  
**Topic numbers:** 16–43, the 28 packs after t-cataract through t-lasik

This is a legal and clinical education QA of the polished Japanese packs. It is not Cap. 231 certification and not Medical Council advice.

Binding standard used: PR #140 (EyesInfo, Evidence, and Cap), 22 Dec 2026. Homepage emergency banner and `/urgent` were not part of this diff and were not edited.

## Verdict

| Gate | Result |
|---|---|
| Unified です・ます style | **PASS** (0 plain `だ。` / `である。` endings in the 28 packs) |
| Zero Chinese calques (`専題` / `本港` / `急症室`) and Cantonese leaks | **PASS** |
| Clinical alignment with canonical zh-Hant | **PASS with notes** (see Findings) |
| Brand names, guarantees, testimonials, clinic contact / booking | **PASS** |
| Visible-999 body parity | **PASS** (t-strab, t-child, t-rvo keep 999; the other 25 packs add none) |
| `scripts/check-999-parity.mjs` on this batch | **PASS** (0 drifts) |
| OTC / home care vs prescription | **PASS** |
| Myth-card quote and negation | **PASS** (t-strab, t-cl, t-steroid) |
| Cap. 231 / MCHK / UMAO drift | **PASS** (t-roles restates the canonical role split and cites Cap. 138 for optometrists) |

**Overall:** the 28 packs are fit to keep as the Japanese reading of topics 16–43. Do not copy `topics-ja.ts` onto this branch in this task.

## Method

1. Fetched `origin/feat/mistral-i18n-and-audio-pilot` read-only at `032838a`. Did not check out that branch and did not copy the pack into this worktree.
2. Parsed the 28 `JA_PACKS` entries and the matching canonical objects.
3. Scanned for `専題` / `本港` / `急症室`, Cantonese particles, Traditional-only glyphs that Japanese does not use, plain-form endings, brands, contact patterns, and guarantee / booking language.
4. Compared literal `999` digits topic by topic and ran `run999Parity` on a temp root with this worktree’s canonical files plus the mistral Japanese pack.
5. Read every pack against the canonical zh-Hant sentences.

Japanese uses `救急外来` for A&E. Cross-references to the urgent page may say `急症` as the page name; that is not the Hong Kong Chinese A&E term `急症室`.

## 999 parity

Visible-999 topics inside this batch: **t-strab, t-child, t-rvo**. Digits match. t-early and t-rd set `isAcuteEmergency: true` and keep すぐに救急外来 without adding 999, matching the visible canonical sentences.

## OTC / home care vs prescription

- t-warm: warm compresses and lid cleaning follow the consultation
- t-dry / t-lube: preservative-free lubricants relieve symptoms; ciclosporin-class drops stay prescription; punctal plugs stay doctor-discussed
- t-demodex: home lid care is non-drug; oral antibiotics / antiparasitics stay prescription; unregistered overseas drops must not be imported
- t-steroid: steroid drops are prescription; do not reuse leftover “whitening” drops
- t-tacrolimus-eyelid: off-label; do not buy or use as drops
- t-presbyopia: miotic drops need a prescription and a fundus exam; do not buy unregistered overseas products online
- t-cl: do not buy antibiotic or steroid drops yourself

## Myth cards

t-strab 「よくある誤解（保護者向け）」, t-cl hygiene myths, and t-steroid 「よくある誤解」 quote a belief and reject it. No bare disease name, mnemonic, exam label, or emergency instruction is labelled as a myth.

## Brands, contact, Cap. 231 / MCHK / UMAO

No trade names. `保証` / `成功率` / `予約` / `根治` occur only inside denials. No WhatsApp, WeChat, `tel:`, `mailto:`, +852, or booking pitch.

t-roles restates the canonical split: Hong Kong ophthalmologists are Medical Council registered doctors on the specialist register; optometrists register under Cap. 138; dispensing staff do not diagnose. The pack does not cite Cap. 231 and does not say the Council has approved the page.

Literature numbers stay study results: DREAM, EAGLE, Stapleton / Lam, PEDIG, and LASIK risk lists.

## Faithfulness notes

Naturalization keeps the clinical point: 本港 → 香港; 急症室 → 救急外来; 專題 → 特集ページ / 専門ページ; 眼白啲 → 「白目を白くする」点眼薬. t-early keeps the canonical discussion features and the over-ripe-nucleus paragraph that the English pack dropped.

One sentence is not a straight reading of the Traditional line:

1. **t-dry, red-flag line.** Canonical: 不對稱紅腫大量分泌. Japanese: 片側だけが赤く腫れて分泌物が多量にある. Asymmetry is not the same as one side only. The rest of the red-flag split is intact. This audit does not edit the mistral pack.

## Out of scope / not done

- Did not edit canonical zh-Hant topic files.
- Did not bump `CONTENT_VERSION`.
- Did not copy `topics-ja.ts` onto this branch.
- Did not re-score Japanese topics 1–15 or 44–71.
- Did not audit `procedure-day-ja.ts`.
- Did not listen to the `.m4a` files.
