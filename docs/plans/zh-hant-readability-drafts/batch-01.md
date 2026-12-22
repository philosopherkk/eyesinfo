# zh-Hant readability drafts — batch 01/8

**Status:** Internal draft for KK clinical approval only; not live copy.
**Scope:** `d1`–`d9`, read from `src/data/topics.ts`.
**Canonical:** Traditional Chinese remains authoritative. This draft cannot replace a registered doctor; the site remains governed by its Traditional Chinese version.

> 本草稿只供 KK 臨床審閱，不能代替註冊醫生，以繁體中文為準。沒有修改正規內容，也沒有更改網站版本。

## Review rules applied

- These are readability proposals only: split dense paragraphs, use clearer Hong Kong public phrasing, and flag jargon for KK. They do not change diagnoses, treatment scope, citations, or care levels.
- Emergency wording is not rewritten. No new emergency number or new “call” instruction is proposed; where the canonical page says to go to A&E, that wording stays unchanged.
- OTC/home-care and registered-doctor-prescribed boundaries stay exactly aligned with the canonical `zh-Hant` text. In particular, lubricating tears and warm-compress/lid hygiene remain home-care or symptom-relieving options; prescription anti-inflammatory drops, steroids, punctal plugs, laser, and surgery remain doctor-led decisions.
- Abbreviations and symbols are flagged rather than silently deleted. If an abbreviation is expanded, the original meaning and any study limitation must remain.
- If myth-card copy is later derived from these passages, a quoted false belief and its negation must stay in the same clause; never emit a bare medical label.
- No EN, JA, zh-Hans, audio script, homepage banner, `/urgent`, or `CONTENT_VERSION` change is included in this batch.

---

## d1 — 屈光不正

### Dense paragraph:「是甚麼」

**Proposal:** split the current paragraph into four paragraphs: focusing/vision effects; presbyopia; refractive units and axial length; local prevalence and study differences.

**Proposed wording:**

1. 光線無法準確聚焦在視網膜上。近視看遠模糊，遠視看近吃力，散光影像變形。
2. 老花（老視）是晶狀體調節力隨年齡下降。嚴格上屬調節能力退化，不是傳統屈光不正，但因處理方式相近而一併歸類。
3. 香港臨床習慣以「度」說明：100 度相當於 1.00 D；高度近視通常指 600 度或以上（−6.00 D）。近視本質多為眼軸過長。眼軸每延長約 1 mm，近視約增加 2.5–3.00 D。
4. 本港學童近視很普遍。較早本地學校篩查報告中中學階段可超過八成；近年較大型問卷調查約六至七成。兩組數字因研究方法而異：學校篩查是散瞳驗光，問卷是自我報告，不能直接互比，亦不是你孩子的個人預後。

### Other readability edits

- Split the note before the risk table from the table itself. Keep the explanation that the figures are relative-risk estimates, not individual absolute risk.
- Replace the symbolic comparison `篩查散瞳驗光 ≠ 問卷自報` with the plain sentence in paragraph 4 above.
- Replace the symbolic interpretation `十至二十倍＝十至二十個人就有一個` with: `「倍數」不是個人機率，也不能直接換算成人數比例。` Keep the negation attached to the interpretation.
- Keep `100 度 = 1.00 D` and `≥ 600 度` only with a first-use explanation such as `100 度相當於 1.00 D` and `600 度或以上`; the symbols should not carry the whole explanation.

### Jargon / notation flags

- `D`, `mm`, `≥`, `≠`, `＝`: add a short public explanation at first use; do not leave readers to infer the comparison.
- `病理近視` and `近視性黃斑病變`: retain the existing links to the detailed topics rather than adding new clinical detail here.

**Safety check for KK:** the existing `立即急症室` red-flag wording and the distinction between same-day dilated assessment and emergency care remain unchanged.

---

## d2 — 乾眼症

### Dense paragraph:「是甚麼」

**Proposal:** split into tear-film definition, evaporative dry eye/MGD, triggers, and the international consensus concept.

**Proposed wording:**

1. 淚膜無法穩定覆蓋眼表。乾眼在香港都市極常見。
2. 蒸發型乾眼多因瞼板腺功能障礙（MGD）：眼瞼約 25–40 條瞼板腺分泌的油脂層不足，淚液迅速蒸發。
3. 螢幕、空調、隱形眼鏡、部分藥物及更年期都會加重乾眼。
4. 國際乾眼工作小組（TFOS DEWS II）將乾眼視為眼表多因素疾病，常有炎症及淚液滲透壓上升與炎症相互加重的循環。

### Care-boundary wording to preserve

- Keep `無防腐劑人工淚液屬減輕症狀的潤滑劑` as a symptom-relieving lubricant; do not turn it into a prescription or a guaranteed treatment.
- Keep `熱敷後按摩瞼緣並清潔，屬 MGD 常用的家居護理，須溫度適中` as common home care.
- Keep prescription anti-inflammatory drops, including the class example already in the canonical page, under the registered doctor's decision. Keep punctal plugs and other clinic procedures as individual doctor discussions, not universal requirements.

### Jargon / notation flags

- `MGD`: use `瞼板腺功能障礙（MGD）` at first mention, then the abbreviation is acceptable.
- `TFOS DEWS II`: retain the organization name, but avoid using the acronym as the only explanation of the consensus.
- `高滲透壓惡性循環`: proposed public phrasing is `淚液滲透壓上升與炎症相互加重的循環`; KK should confirm that this is the intended plain-language equivalent.

**Safety check for KK:** the canonical same-day and `立即急症室` instructions remain unchanged; this draft adds no emergency number.

---

## d3 — 白內障

### Dense paragraph:「是甚麼」

**Proposal:** split causes, the operation overview, and the doctor-led decision into separate paragraphs.

**Proposed wording:**

1. 晶狀體蛋白質退化而混濁。年齡是最常見原因，亦與紫外線、糖尿病、長期類固醇、外傷、高度近視有關。
2. 本港臨床稱白內障手術多為超聲波乳化白內障摘除術，並同時植入人工晶體。
3. 是否需要手術，須按生活影響及檢查，由眼科專科醫生決定，不是廣告推介。

### Dense warning: surgery timing

**Proposal:** keep the false belief and its negation in the same clause, then split the technical explanation from the practical timing guidance.

**Proposed wording:**

1. 「要熟透才做手術」並非現代超聲波乳化年代的常規準則。
2. 晶體愈硬，所需超聲波能量往往愈高，角膜內皮損傷及其他併發症風險可以上升。
3. 合適時機是視力或眩光已影響日常生活、駕駛或監察眼底，而不是等「全熟」。

### Jargon / notation flags

- `超聲波乳化白內障摘除術`: flag for a first-use plain-language gloss if KK wants one; do not turn the overview into a procedure instruction.
- `人工晶體`, `後囊混濁`: keep as class/condition terminology; no product or device names should be introduced.
- The existing list links to the detailed cataract and procedure topics; retain those links rather than duplicating procedural detail.

**Safety check for KK:** surgery remains a face-to-face decision based on function and examination. The canonical emergency red flag in the key points is not rewritten.

---

## d4 — 青光眼

This page has several unusually dense paragraphs. The safest readability proposal is structural splitting plus first-use glosses, not a clinical rewrite.

### Proposed paragraph splits

1. **「是甚麼」:** split into (a) optic-nerve damage and the relationship with eye pressure, (b) irreversible loss of visual field/nerve fibres, and (c) the statement that classification requires an ophthalmologist's face-to-face assessment.
2. **「1. 原發性開角型青光眼」:** split into (a) drainage-channel mechanism, (b) early symptoms and risk factors, (c) doctor-discussed prescription drops/laser/surgery, and (d) long-term pressure, visual-field and optic-nerve OCT monitoring.
3. **「2. 正常眼壓性青光眼」:** split into (a) the definition and the approximate pressure boundary, (b) possible associated factors, (c) the CNTGS and intention-to-treat findings with their limitations, and (d) the need for a doctor to exclude other optic-nerve disease.
4. **「3. 高眼壓症」:** split into (a) definition, (b) what OHTS and risk factors show, and (c) the need for ongoing review. Keep `不是每一個高眼壓都等於青光眼` and the warning that a normal visual field now does not guarantee the same result years later.
5. **「4. 房角關閉與急性閉角型發作」:** split the long research paragraph into (a) general context, (b) the Liwan Eye Study findings, (c) the ZAP Trial design and findings, and (d) the individual doctor decision about preventive laser. Preserve all original numbers, study-population qualifiers, and limitations.
6. **「散瞳與藥物」:** split into (a) the pupil-blocking mechanism, (b) who should tell the examiner about narrow angles or prior attacks, (c) systemic/OTC medicine caution, and (d) dark-room/emotional-trigger education. Keep `不要自行購買散瞳藥「清眼」` in the same clause as the warning.
7. **「醫生或會討論的三大處理方向」:** split the long laser bullet into separate SLT, MLT, and LPI discussions, and the surgery bullet into separate procedure-class discussions. Keep the trial results, individual assessment, and absence of product/clinic success claims.

### Jargon / notation flags and proposed public phrasing

| Current wording | Readability proposal |
| --- | --- |
| `随访` | Correct the character to `隨訪` as a readability/typography fix only. |
| `OCT` | Use `視神經掃描（OCT）` at first mention. |
| `CNTGS` | Keep the study identifier, but add a short plain-language lead-in such as `CNTGS 研究顯示`; KK should confirm the preferred full study name rather than inventing one. |
| `意向治療分析` | Add a brief explanation such as `意向治療分析（按研究原本分組作分析）`; retain the original result and its limitations. |
| `PACS` / `PACG` | Use the existing full Chinese terms first: `原發性房角關閉嫌疑（PACS）` and `閉角型青光眼（PACG）`. |
| `LPI` | Use `周邊虹膜激光造孔（LPI）` at first mention. |
| `SLT` / `MLT` | Use `選擇性激光小梁成形術（SLT）` and `微脈衝激光小梁成形術（MLT）` at first mention. |
| `MIGS` / `ELT` | Use `微創青光眼手術（MIGS）` and `準分子激光小梁造口（ELT）` at first mention. |
| `≥`, `→`, `／` chains | Replace dense symbol chains with short sentences or separate bullets; do not change the underlying care level. |

### Guardrails for KK

- Prescription eye-pressure drops, laser, and surgery remain options for individual assessment by the ophthalmologist; this draft does not make them universal or self-directed.
- The acute angle-closure warning and any existing emergency-number wording are outside the readability rewrite. No new emergency instruction is proposed.
- Study results remain study results, not personal prognosis, product comparison, or a clinic effectiveness claim.

---

## d5 — 年齡相關性黃斑病變

### Dense paragraph:「是甚麼」

**Proposal:** split into definition/types, PCV context, molecular mechanisms, and the registered-doctor decision. The molecular paragraph can remain technical, but it should no longer be one continuous block.

**Proposed wording:**

1. 黃斑負責中央精細視力。年齡相關性黃斑病變（AMD）在本港亦常稱老年黃斑病變。
2. 乾性型較多，以玻璃膜疣及地圖狀萎縮為主；濕性型因脈絡膜新生血管滲漏出血，可在短時間內嚴重損視。
3. 華人濕性型當中，息肉樣脈絡膜血管病變（PCV）並不少見。
4. 濕性型黃斑新生血管／滲漏涉及多條訊號。血管內皮生長因子 A（VEGF-A）促使內皮增生、新生血管與通透性增加，是臨床抗 VEGF 治療的主要靶點之一；血管生成素-2（Ang-2）可經 Tie-2 途徑削弱血管穩定、並使血管對 VEGF 更敏感。
5. 文獻亦討論同家族／相關因子如 PlGF、PDGF 等參與血管成熟與纖維化相關過程，不是單一分子能解釋全部病人。
6. 是否注射、選哪一類註冊藥物，一律由眼科專科醫生按適應症決定；本頁不比較商品。

### Other readability edits

- Split the AREDS2 bullet after `戒煙、控制血壓血脂。` Keep the qualification that the nutrition formula is mainly discussed for people with moderate AMD changes, is not for every healthy eye, and cannot replace smoking cessation.
- Split the wet-AMD injection bullet from the follow-up interval/OCT bullet so the treatment decision and monitoring schedule are easier to scan.
- Keep `突然失明或明顯簾幕：立即急症室` unchanged; do not substitute a different emergency instruction.

### Jargon / notation flags

- `AMD`, `PCV`, `VEGF-A`, `Ang-2`, `Tie-2`, `PlGF`, `PDGF`: first-use Chinese explanations or a link to the detailed mechanism topic are preferred; do not remove the existing uncertainty about Ang-2's independent clinical contribution.
- `OCT`: use `光學相干斷層掃描（OCT）` at first mention.
- `AREDS2`: retain the study name and the existing limitation; do not present the nutrition formula as a universal preventive product.

**Safety check for KK:** no brand names, personal prognosis, or new treatment recommendation are added.

---

## d6 — 糖尿病視網膜病變

### Dense paragraph:「是甚麼」

**Proposal:** split the disease mechanism, the early-symptom warning, and the coordination of care.

**Proposed wording:**

1. 糖尿病視網膜病變（本港常稱糖尿上眼）是長期高血糖損傷視網膜微血管，造成滲漏、黃斑水腫、缺血及異常新生血管，可致玻璃體出血或牽引性視網膜脫離。
2. 早期可以完全沒有感覺，故不能等「睇唔到」才檢查。
3. 此病屬內分泌疾病在眼部的併發症，診治須由註冊醫生協調內科及眼科。

### Dense study bullet: UKPDS

**Proposal:** split the study association, the relative-versus-absolute-risk explanation, and responsibility for care into three sentences/paragraphs.

**Proposed wording:**

1. UKPDS 等試驗顯示：較積極的血糖控制與較低的微血管併發症（包括視網膜病變）風險有關。
2. 文獻常報告的是相對風險下降；絕對風險下降視基線風險而定，不是把某一個百分比直接套在你身上。
3. 血糖目標由內科決定；眼科負責眼底檢查。

### Other readability edits

- Split the long diabetic macular edema bullet from the procedure-day link and the proliferative-disease bullet.
- Keep `抗 VEGF 類別` as a class-level reference; do not introduce brand names or a personal prognosis.
- Keep the existing red flags and care levels unchanged. In particular, retain `立即急症室` where the canonical page uses it and add no emergency number.

### Jargon / notation flags

- `UKPDS`: use `UKPDS 等試驗` as the lead-in and retain the study limitation.
- `抗 VEGF`: explain as a drug class at first mention if KK wants a plainer overview; do not turn it into a product recommendation.
- `增生期`, `玻璃體切除術`, `視網膜激光光凝`: flag for first-use plain-language explanations or detailed-topic links, rather than adding procedural instructions here.

---

## d7 — 結膜炎

### Dense paragraphs: classification and causes

**Proposal:** split the overview, viral/bacterial infection, allergic disease, and medication-related inflammation into separate paragraphs.

**Proposed wording:**

1. 結膜發炎。以下按教學分成三類：感染性、過敏性（包括較重的 VKC／AKC），以及藥物相關。
2. 不是每一次紅眼都可用同一樽剩餘藥水。
3. 病毒性結膜炎常分泌物水樣，易經手－眼接觸及共用毛巾傳染（公開衛生教育見 CDC／AAO 等指引精神）。細菌性結膜炎分泌物較黏。
4. 成人若同時有性接觸傳播風險，醫生或會教育／排查衣原體、淋球菌相關結膜炎（公開醫學參考如 MSD Manual 等）——不是自行買藥。不要自行買類固醇點眼。
5. 多以奇癢為主。春季卡他性結膜炎（VKC）及異位性角結膜炎（AKC）屬較重慢性過敏，可有盾形角膜潰瘍風險，不能當普通紅眼；不要自行買類固醇。
6. 多劑量眼藥水常用防腐劑苯扎氯銨（BAK）可刺激眼表。長期點眼（尤其青光眼藥水）文獻亦討論藥物誘發的瘢痕性／擬類天疱瘡樣結膜炎——須由眼科專科醫生評估，不是自行停藥或換藥的手冊。

### Dense care list: split without changing red flags

**Proposal:** turn the final long list item into four separate bullets, retaining the canonical wording and care levels:

- 眼球劇痛兼頭痛嘔吐：立即急症室（需排除急性閉角型青光眼）。
- 突然視力下降或突然失明：立即急症室。
- 嚴重畏光、劇痛但沒有上述紅旗：盡快同日眼科評估，要排除角膜炎。
- 隱形眼鏡相關紅痛、畏光：除鏡後仍痛不要拖，盡快同日眼科評估。

### Jargon / notation flags

- `VKC` / `AKC`: the full Chinese names already appear in the canonical page; use them at first mention and then the abbreviations.
- `BAK`: use `防腐劑苯扎氯銨（BAK）` at first mention; keep the citation with the statement.
- `CDC／AAO` and `MSD Manual`: retain as public references, but avoid letting citations interrupt the main sentence; move them to a separate reference clause if KK prefers.
- Preserve the same-clause negations around `不是自行買藥`, `不要自行買類固醇`, and `不是自行停藥或換藥的手冊` so myth-card extraction cannot emit a bare false claim.

**Safety check for KK:** steroids and antibiotics remain prescription decisions; general allergy options remain subject to the canonical registered-product/doctor-or-pharmacist wording. No emergency number is added.

---

## d8 — 飛蚊症與視網膜脫離風險

### Dense paragraph:「是甚麼」

**Proposal:** split the mechanism, the usual benign explanation, and the high-myopia risk context.

**Proposed wording:**

1. 玻璃體液化收縮，膠原纖維聚集成混濁物，在視網膜上投影出黑點或飄浮物（飛蚊）。
2. 大多數是良性玻璃體後脫離（PVD）；少數是視網膜裂孔或出血的警號。
3. 高度近視（600 度或以上）可提早至二、三十歲出現，裂孔及脫離風險較高。

### Other readability edits

- Keep the existing headings for same-day dilated assessment and `立即急症室` as separate scanning sections; do not merge the two care levels.
- Split the long first care bullet only at its existing sentence boundary: new floaters/flashes need prompt dilated assessment, and the reader must not self-diagnose `「只是飛蚊」`. Keep the negation in that clause.
- Split the laser/YAG/vitrectomy bullet into separate options, while retaining the doctor assessment, risks, and the statement that laser depends on the dilated examination rather than a single percentage.

### Jargon / notation flags

- `PVD`: use `玻璃體後脫離（PVD）` at first mention.
- `YAG`: the canonical page already gives `釔鋁石榴石（YAG）`; use the abbreviation only after that explanation.
- `≥ 600 度`: proposed public wording is `600 度或以上`; retain the original degree threshold.
- `屏障激光` versus `YAG 玻璃體溶解`: keep the distinction explicit; do not present them as the same procedure.

**Safety check for KK:** the canonical `立即急症室` headings and red flags remain unchanged. This draft adds no emergency number and no new treatment instruction.

---

## d9 — 瞼緣炎、麥粒腫與霰粒腫

### Dense paragraph:「是甚麼」

**Proposal:** give each condition its own sentence/paragraph, then separate home care from a doctor-decided procedure.

**Proposed wording:**

1. 瞼緣炎是睫毛根部慢性炎症，常與瞼板腺功能障礙、蠕形蟎、皮脂溢出有關。
2. 麥粒腫是急性細菌感染的痛腫。
3. 霰粒腫是瞼板腺阻塞形成的肉芽腫，多數不太痛。
4. 家居護理無效才考慮切開刮除，須由醫生決定。

### Care and procedure wording to preserve

- Keep warm compress, massage, and lid cleaning as common home-care directions, with time and method following the face-to-face instruction; keep `不要自行擠壓`.
- Keep prescription antibiotics for styes and doctor assessment for recurrent disease; do not make blood-sugar testing automatic for every recurrence.
- Keep incision/curettage as a doctor-decided procedure and retain the existing qualifier that not every recurrent chalazion is automatically sent for pathology.

### Dense final bullet: split only the sentences

**Proposed wording:**

1. 非典型、久不消退、或反覆出現兼有睫毛脫落、潰瘍、變厚，尤其較年長病人，醫生或會考慮病理化驗以排除惡性腫瘤。
2. 不是每一個復發霰粒腫都自動送檢。

### Jargon / notation flags

- `肉芽腫`: flag for a first-use plain-language gloss if KK wants one; do not change the condition definition as part of this readability pass.
- `結膜面切口`: flag for explanation in the detailed procedure topic rather than adding a new procedure description here.
- `病理化驗`: keep the doctor-decision and exclusion framing; do not turn it into a blanket referral or testing recommendation.

**Safety check for KK:** existing care and emergency wording is not rewritten, and this draft adds no emergency number.

---

## KK approval checklist for this batch

- [ ] Approve or reject each proposed paragraph split individually.
- [ ] Confirm that every jargon expansion preserves the canonical meaning and study limitations.
- [ ] Confirm that emergency instructions and care levels are byte-for-byte unchanged if copied into the canonical source later.
- [ ] Confirm that OTC/home-care and prescription boundaries remain exactly as in the canonical `zh-Hant` pages.
- [ ] Confirm that any future myth-card text retains the quoted false belief and its negation in the same clause.
- [ ] Keep this file as an internal draft; no source topic, translation, audio script, emergency page, or site-version edit is authorized by this batch.
