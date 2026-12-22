# zh-Hant readability drafts — batch 03/8

**Status:** Internal draft for KK clinical approval only; not live copy.

**Scope:** `t-drops`, `t-iol`, `t-early`, `t-yag`, `t-mfiol`, `t-octm`, `t-presbyopia`, `t-tacrolimus-eyelid`, and `t-ptk`, read from `src/data/topics.ts`.

**Canonical:** Traditional Chinese remains authoritative. This file contains proposals only; no source topic, translation, audio script, emergency page, or site-version edit is included.

## Review rules applied

- These are readability proposals only: split dense paragraphs, use clearer Hong Kong public phrasing, and flag jargon for KK. They do not change diagnoses, treatment scope, citations, care levels, or study limitations.
- Emergency wording is not rewritten. No new emergency number or emergency instruction is proposed. Where the canonical page says `立即急症室`, `急症室`, `立即到急症室`, or a same-day dilated-assessment route, that wording and care level stay unchanged. `t-early` has `isAcuteEmergency: true`; its canonical warning is still preserved verbatim.
- OTC/home-care and registered-doctor-prescribed boundaries stay exactly aligned with the canonical `zh-Hant` text. Lubricating tears and warm-compress/lid hygiene remain symptom-relieving or common home-care options where the canonical page says so; prescription anti-inflammatory drops, steroids, punctal plugs, laser, clinic procedures, and surgery remain doctor-led decisions.
- Abbreviations, symbols, study names, and internal phrasing are flagged rather than silently deleted. If an abbreviation or symbol is expanded, the original meaning, units, and study limitation must remain. Internal jargon/notation such as `≠本站Exact` must not be carried into public copy; KK must confirm any plain-language replacement.
- If myth-card copy is later derived from these passages, a quoted false belief and its negation must stay in the same clause; never emit a bare medical label.
- No EN, JA, zh-Hans, audio script, homepage banner, `/urgent`, or `CONTENT_VERSION` change is included in this batch.

---

## t-drops — 正確使用眼藥水

### Dense opening and closing paragraphs

**Proposal:** split the opening into the educational scope, the adherence point, and the two topic links. Split the final paragraph into the instruction and the prohibition on inventing a fixed schedule.

**Proposed wording:**

1. 以下為已獲處方後的用法教育，不是推介購買任何藥水。
2. 漏滴可以令眼壓控制唔穩，是可改善的因素之一，但不是唯一原因。
3. 青光眼五類藥水見專題「青光眼眼藥水」；潤眼液成分類別見「潤眼液與眼表潤滑劑」。
4. 使用時間、次序、貯存及開瓶後期限一律按該製劑說明書及醫生指示。
5. 不要只根據本頁自行改成固定時刻或固定棄置日。

Keep the existing ordered list as separate steps. Do not turn the list into a self-prescribed dosing schedule: the canonical wording already says that the amount, location, punctal occlusion, intervals, and after-opening period follow the particular product's leaflet and the doctor's demonstration.

### Jargon / notation flags

- `結膜囊`, `淚點`, `開瓶後期限`, and `製劑`: consider a first-use plain-language gloss or a link to the relevant product-use topic; do not add a dosing instruction.
- `不是推介購買任何藥水` and `本頁唔係你的用法`: keep these negations attached to their scope statements so a myth card cannot emit a bare sales or dosing label.

**Safety check for KK:** the canonical topic has no emergency block in the reviewed text. This draft adds no emergency instruction or emergency number. It does not make lubricating tears or home care prescription-only; it only preserves the boundary for already-prescribed drops.

---

## t-iol — 人工晶體選擇細節

### Dense paragraph after the table

**Proposal:** split the paragraph into the astigmatism discussion, the non-promotion point, contraindication/caution context, and the procedure link. Keep the table values and their qualifiers unchanged.

**Proposed wording:**

1. 角膜規則散光約 ≥0.75–1.00 D 時，醫生或會討論散光矯正晶體；旋轉 1° 約損失 3.3% 矯正量。
2. 最新型號或較高收費不等於最適合。
3. 黃斑病變、嚴重乾眼、青光眼明顯視野缺損，不宜多焦及多數延伸景深設計。
4. 品牌選擇屬術前個別討論，本頁不列出商品名。
5. 植入當日的次序見「白內障手術與人工晶體植入當日過程」。
6. 本頁仍只講光學類別，不列商品名。

The final two non-promotion sentences are repetitive in the canonical paragraph. KK may choose to retain one after confirming that no scope or safety meaning is lost; this draft does not silently delete either statement.

### Table and notation readability

- Retain the existing rows for `單焦點`, `增強單焦`, `散光矯正`, `延伸景深`, and `多焦／三焦`, and the existing `遠 / 中 / 近 / 眩光／光暈 / 黃斑病變` columns.
- Add a first-use explanation of `D`, `1°`, `散光矯正`, `延伸景深`, and `多焦` if KK approves. Do not turn the table into a promise of better vision or a brand comparison.
- Keep `最新型號或較高收費不等於最適合` and `沒有一款適合所有人` with their negations in the same clause.

### Jargon / notation flags

- `≥0.75–1.00 D`, `旋轉 1°`, `3.3%`, `術前`, `眩光／光暈`, and `視野缺損`: flag for public explanation or a detailed-topic link; retain the approximate values and uncertainty.
- `單焦`, `增強單焦`, `散光矯正`, `延伸景深`, and `多焦／三焦` are optical classes, not product recommendations. No IOL brand name is introduced.

**Safety check for KK:** the canonical topic has no emergency block in the reviewed text. This draft adds no emergency instruction or emergency number. Lens selection, astigmatism correction, multifocal/extended-depth designs, and implantation remain individual pre-operative doctor discussions.

---

## t-early — 遠視、淺前房與晶體

### Dense opening paragraph

**Proposal:** split the anatomical relationship, age-related lens change, population context, and non-surgery advocacy into separate short paragraphs.

**Proposed wording:**

1. 遠視眼球較短、前房較淺、房角較窄。
2. 晶體隨年齡增厚，進一步擠佔前房。
3. 華人閉角型青光眼比例高於西方。
4. 這不是呼籲所有遠視人士做白內障手術。

### Acute warning: preserve verbatim

**Proposal:** keep the canonical warning as a separate warning block; do not merge it with the study paragraph or rewrite its care route.

> 急性閉角型青光眼發作時眼壓可升至數十毫米汞柱：劇痛、嘔吐、虹視、霧濛角膜、橢圓固定瞳孔。數小時未處理可永久損傷視神經。請立即到急症室，不要自行點散瞳藥或等候私家診所。

The key point `急性閉角發作：劇痛、嘔吐、虹視、霧濛角膜——立即急症室；勿自行點散瞳藥。` also remains unchanged. No emergency number is added.

### Dense EAGLE paragraph

**Proposal:** split study population, comparison, and interpretation limits into three paragraphs. Keep the study qualifiers and do not generalize the result.

**Proposed wording:**

1. EAGLE 試驗（Lancet 2016）納入年齡 ≥50 歲、沒有明顯影響視力的白內障、新診斷的原發性房角關閉且眼壓 ≥30 mmHg，或原發性閉角型青光眼。
2. 比較早期晶體摘除與周邊虹膜激光造孔。
3. 結果屬公開文獻，不能推論到所有淺房角或遠視人士。

KK should confirm the grouping of the eligibility criteria before any source edit; this readability pass does not silently reorder or reinterpret them.

### Dense risk-factor and surgery paragraphs

**Proposal:** split the risk-factor list from the treatment decision, and separate the surgical risk explanation from the non-urgency statement.

**Proposed wording:**

1. 值得與眼科專科醫生討論房角的特徵包括：中央前房偏淺、晶體明顯前凸、中高度遠視。
2. 本人或對側曾發作、一等親閉角史、已有周邊虹膜前粘連。
3. 是否激光造孔、藥物或晶體手術，只可由檢查決定。
4. 若已決定需要白內障手術，過熟核所需能量較高，後囊破裂及內皮損傷風險可以上升。
5. 這是風險說明，不是催促接受手術。

Keep `這不是呼籲所有遠視人士做白內障手術` and `不是催促接受手術` in the same clauses as their respective statements. The EAGLE citation remains `EAGLE 文獻：Azuara-Blanco A et al. Lancet 2016。`

### Jargon / notation flags

- `EAGLE`, `原發性房角關閉`, `周邊虹膜激光造孔`, `周邊虹膜前粘連`, `≥50 歲`, `≥30 mmHg`, `過熟核`, and `內皮損傷`: flag for first-use explanations or detailed-topic links where KK approves.
- Do not turn the study or risk factors into a personal diagnosis, a guaranteed prevention benefit, or an instruction to self-select laser, drops, or surgery.

**Safety check for KK:** the canonical topic is marked `isAcuteEmergency: true`. Its `立即急症室` / `立即到急症室` wording and the prohibition on self-administered dilating drops or waiting for a private clinic remain unchanged. This draft adds no emergency number and no new treatment instruction.

---

## t-yag — YAG 後囊切開與視網膜屏障激光

### Dense YAG paragraph

**Proposal:** split mechanism, frequency/uncertainty, procedure context, possible effects, and the two different post-laser care routes. Keep the red-flag sentences separate and verbatim.

**Proposed wording:**

1. 不是白內障「再生」，是囊袋上皮細胞增生令後囊混濁。
2. 術後數年文獻報告不一，後囊混濁並不少見，比例因人而異。
3. 屬門診激光，無切口。
4. 並非所有視矇都需要 YAG，須醫生評估是否影響視功能。
5. 可能出現眼壓短暫上升、飛蚊暫增；視網膜裂孔少見。
6. YAG 後：新閃光或大量新飛蚊、沒有簾幕、沒有突然失明、沒有劇痛——須即日散瞳眼底檢查。
7. 簾幕、突然失明或劇痛：立即急症室。
8. 當日過程與圖解見「後囊切開當日」。

### Dense barrier-laser paragraph

**Proposal:** split mechanism, eligible context, activity restrictions, and the non-repair limitation. Keep the duplicate final limitation flagged for KK rather than silently removing it.

**Proposed wording:**

1. 在裂孔周圍造成瘢痕，減少液體進入視網膜下。
2. 用於尚未脫離或局部有裂孔的選定情況。
3. 術後活動限制視裂孔位置、範圍及醫生個別指示而定，不是一律兩週禁止劇烈運動。
4. 激光不能修復已經脫離的視網膜；一旦簾幕擴大須按脫離急症處理。
5. 當日過程與圖解見「氬激光視網膜屏障光凝當日過程」。
6. 本段不是治療配方。

The canonical paragraph repeats `激光不能修復已經脫離的視網膜` at the end. KK should confirm whether to retain one instance in a later source edit; this draft does not delete it.

### Jargon / notation flags

- `釔鋁石榴石（YAG）`, `後囊混濁`, `囊袋上皮細胞增生`, `門診激光`, `散瞳眼底檢查`, `瘢痕`, and `視網膜下`: use first-use explanations or links where KK approves.
- Preserve the same-clause negations around `不是白內障「再生」`, `並非所有視矇都需要 YAG`, `不是一律兩週禁止劇烈運動`, `激光不能修復已經脫離的視網膜`, and `本段不是治療配方`.

**Safety check for KK:** the canonical key points and warning distinguish `即日散瞳眼底檢查` for the specified new flashes/floaters without the listed red flags from `立即急症室` for a curtain, sudden blindness, or severe pain. Leave both routes unchanged; this draft adds no emergency number and does not alter the same-day assessment threshold.

---

## t-mfiol — 多焦晶體術前篩選原則

### Dense opening paragraph

**Proposal:** split the purpose, absence of an absolute threshold, and face-to-face consent requirement.

**Proposed wording:**

1. 以下為術前評估的病人可讀摘要，方便理解醫生為何有時不建議多焦點晶體。
2. 沒有單一測量值是絕對門檻。
3. 最終選擇仍須面診及知情同意，不是推介任何型號。

### Dense final paragraph

**Proposal:** convert the long list into grouped bullets without changing any listed condition or its qualitative meaning. Keep the list heading that these are not numerical thresholds.

**Proposed structure:**

- 不宜多焦及多數延伸景深：不規則角膜或瘢痕、圓錐角膜／擴張、濕性黃斑病變。
- 明顯前膜、顯著黃斑水腫、明顯青光眼視野缺損。
- 瞳孔異常、活動性葡萄膜炎、弱視最佳矯正明顯差、難治嚴重乾眼。
- 夜間駕駛需求高者亦須審慎。

Keep the existing qualitative list above it as a separate scanning section. Do not invent a numerical cut-off or turn `期望不切實際` into a personal judgement.

### Jargon / notation flags

- `多焦點晶體`, `延伸景深`, `不規則散光`, `角膜擴張`, `淚膜不穩`, `視神經疾病`, `視野缺損`, `瞳孔過小或夜間過大`, `角膜屈光手術`, `弱視最佳矯正`, and `活動性葡萄膜炎`: flag for first-use explanations or detailed-topic links where KK approves.
- Keep `沒有單一測量值是絕對門檻` and `不是推介任何型號` with their negations intact; no model or brand comparison is added.

**Safety check for KK:** the canonical topic has no emergency block in the reviewed text. This draft adds no emergency instruction or emergency number. Final lens selection remains a face-to-face assessment and informed-consent decision.

---

## t-octm — 黃斑 OCT：濕性黃斑病變／糖尿黃斑水腫／靜脈阻塞

### Dense opening paragraph

**Proposal:** split the retinal role, the purpose and limitation of OCT, and the thickness/machine-comparison caveat.

**Proposed wording:**

1. 黃斑掌管精細視力。
2. 光學相干斷層掃描用作量化比較，不能代替散瞳眼底檢查。
3. 正常中心視網膜厚度常約 250–300 微米，機器之間不能直接互比。

Keep the existing IRF/SRF/PED/high-reflectivity bullets as separate items. Do not turn an imaging finding into a self-diagnosis or an automatic injection decision.

### Dense wet-AMD paragraph

**Proposal:** split symptoms, risk context, the registered-doctor decision, study limitations, and the procedure link. The repeated doctor-decision sentence should be retained or consolidated only after KK approval.

**Proposed wording:**

1. 濕性年齡相關性黃斑病變：新出現視物變形須盡快求診。
2. 吸煙顯著增加風險。
3. 是否玻璃體內注射、用哪一種已註冊藥物，只可由眼科專科醫生按本港註冊適應症決定。
4. 大型試驗結果不能保證個人視力。
5. 注射當日過程見「抗血管內皮生長因子注射當日過程」。
6. 是否注射仍由眼科專科醫生按檢查決定。

### Dense diabetes and vein-occlusion paragraphs

**Proposal:** split systemic follow-up from the prescribing decision, and separate the vein-occlusion systemic assessment from the post-injection red flag.

**Proposed wording:**

1. 糖尿病黃斑水腫：全身糖化血紅蛋白、血壓控制與眼部處理同樣重要，須內科跟進。
2. 藥物選擇屬處方決定。
3. 視網膜靜脈阻塞：必須檢查血壓等全身因素。
4. 中心視網膜厚度可以很高。
5. 注射後劇痛、視力急降須排除眼內炎，立即到急症室。

Keep `不能代替散瞳眼底檢查` and `不能保證個人視力` with their negations in the same clauses. Do not turn trial results into personal prognosis.

### Jargon / notation flags

- `OCT`, `IRF`, `SRF`, `PED`, `中心凹`, `玻璃體內注射`, `已註冊藥物`, `糖化血紅蛋白`, and `眼內炎`: use first-use Chinese explanations or links where KK approves; retain the imaging qualifiers.
- The key point says `立即急症室`, while the body says `立即到急症室`. Do not silently harmonize or shorten either canonical wording.

**Safety check for KK:** the canonical same-day assessment and `立即急症室` / `立即到急症室` routes remain unchanged. This draft adds no emergency number. Injection, registered drug selection, and follow-up remain ophthalmology decisions; systemic diabetes and blood-pressure follow-up remain coordinated care.

---

## t-presbyopia — 老花（老視）是甚麼、怎樣處理

### Dense definition and introduction

**Proposal:** split the mechanism, typical age/onset, classification nuance, irreversibility, and future adjustment into separate short paragraphs.

**Proposed wording:**

1. 老花（老視）是晶狀體變硬、調節力隨年齡下降，近距離對焦變得吃力。
2. 多數人在四十歲前後開始需要把手機或菜單拿遠一點。
3. 嚴格上屬調節能力退化，不是傳統屈光不正（近視／遠視／散光），惟因光學處理相近而一併討論。
4. 沒有方法令晶體恢復二十歲時的彈性。
5. 老花會繼續進展，任何方案都要預期數年後再調整。
6. 以下五類是醫生或視光師或會討論的方向，不是排序「最好」，亦不是售賣。
7. 是否適合只可由檢查（包括眼表、眼底、角膜地形）決定。

Keep `不是傳統屈光不正`, `沒有方法令晶體恢復二十歲時的彈性`, `不是排序「最好」`, and `亦不是售賣` in the same clauses as their statements.

### Five option sections: structural readability

- **1. Eye glasses:** split the description of single-vision, progressive, bifocal, and indoor intermediate/near options from the table. Retain the statement that existing myopia/hyperopia/astigmatism may be combined with the near-addition.
- **2. Contact lenses:** split the description of monovision, multifocal lenses, and wearing distance lenses plus reading glasses from the fitting and infection-warning links. Retain `須合資格人士驗配` and `不是人人適應`.
- **3. Presbyopia miotic drops:** split the mechanism and limitation from the registration/prescribing paragraph. Keep the drops as a prescription and eye-examination decision, not an OTC recommendation.
- **4. Corneal laser:** split the laser mechanism, the presbyopia designs, the topic link, and the statement that the lens cannot regain accommodation.
- **5. Intraocular lens surgery:** split the removal/implantation overview, the stricter indication for clear-lens exchange, the optical-class link, and the procedure-day link. Do not expand the clear-lens exchange procedure in this readability pass.

### Dense miotic-drop registration paragraph

**Proposal:** split registration status, individual decision, scope, and the prohibition on unregistered purchase into four short paragraphs.

**Proposed wording:**

1. 海外有處方縮瞳類老花滴眼液，唔等於香港已註冊或可零售。
2. 有冇得用、用邊類，只可以由醫生按藥物辦公室註冊同眼底檢查決定。
3. 本頁不列成分當選項表。
4. 未註冊製品不得售賣；不要從網站或水貨購買。

Replace the symbolic key-point phrasing `海外核准≠本港已註冊` only with a KK-approved plain sentence such as `海外核准不等於香港已註冊`; retain the registration and retail restrictions. KK should confirm the intended meaning of `藥物辦公室註冊` before any source edit rather than inventing a legal expansion.

### Laser and IOL paragraphs

**Proposed laser split:**

1. 用準分子或飛秒激光改變角膜弧度。
2. 為老花時，或會做成單眼視覺、或角膜多焦／延景深形態。
3. LASIK 與 SMILE 分別見激光矯視專題。
4. 不能令晶體再調節，老花仍會隨年齡加重。

**Proposed IOL split:**

1. 摘除自身晶體、放入人工晶體。
2. 可在有視覺意義的白內障時，或在晶體仍清時作為屈光晶體交換——後者適應症更嚴。
3. 光學類別見晶體視力示意與超聲波乳化專題。
4. 已有白內障而做的手術，當日過程見「白內障手術與人工晶體植入當日過程」。
5. 晶體仍清時的屈光晶體交換，適應症更嚴，不在該頁展開。

KK should clarify the phrase `有視覺意義的白內障` before any clinical rewrite; this draft does not silently change its meaning.

### Tables and warning

- Keep each option's benefit/limitation table separate from its explanatory paragraph. Retain all qualifiers such as `仍非保證脫鏡`, `不是人人適應`, `不能「治好」老花`, and `不是人人不用眼鏡`.
- Keep the final warning unchanged, including `沒有一種方法適合所有人，也沒有「根治老花」`, `本頁不比較診所、不報價、不保證視力`, and the existing emergency and same-day dilated-assessment sentences.
- In particular, preserve `視野簾幕或突然視力下降：立即急症室。` and `新出現閃光或飛蚊明顯增多，但沒有簾幕、沒有突然失明：應盡快（最好當日）散瞳眼底檢查。` Do not replace them with a different emergency instruction. The key point's shorter `急症室` / `盡快（最好當日）散瞳` wording also remains unchanged.

### Jargon / notation flags

- `調節力`, `單眼視覺`, `針孔效應`, `角膜地形`, `LASIK`, `SMILE`, `延景深`, `屈光晶體交換`, `後囊混濁`, and `YAG`: flag for first-use explanations or detailed-topic links where KK approves.
- `≠`, `本站`, and any internal notation such as `≠本站Exact` should not be left as unexplained public shorthand. Preserve the original negation and scope in any KK-approved plain-language replacement.
- Preserve same-clause negations around `不能恢復晶體調節`, `不能令晶體再調節`, `沒有「根治老花」`, and `不是人人適應` so myth cards never emit bare medical labels.

**Safety check for KK:** glasses, contact-lens fitting, miotic drops, corneal laser, and IOL surgery remain individual professional decisions with the canonical registration and prescribing boundaries. The canonical warning uses `立即急症室` and a same-day dilated route; this draft adds no emergency number and does not alter those care levels.

---

## t-tacrolimus-eyelid — 他克莫司用於眼瞼（標籤外）

### Dense opening paragraph

**Proposal:** split local registration context, off-label eyelid use, the prohibition on eye-drop use/self-purchase, the doctor decision, and the topic link.

**Proposed wording:**

1. 他克莫司軟膏在香港主要註冊於皮膚科用途。
2. 用於眼瞼控制異位性角結膜炎屬標籤外使用，不可自行購買點眼或當眼藥水。
3. 是否採用須由眼科專科醫生評估。
4. 完整機理、求醫紅旗、誤解與文獻見專題「類固醇節約用藥」；本頁只作短指引，不作第二套正文。

### Warning block

**Proposal:** keep the warning as separate bullets, preserving every qualifier and the existing care route; do not add a new emergency number or convert `立即求診` into a different instruction.

- 標籤外：不可當眼藥水滴入；兩歲以下一般不用；本頁不寫濃度／次數／療程。
- 劇痛加劇、視力驟降、群聚小水泡（需排除疱疹）或黃綠膿液：停用並立即求診。
- 說明書載有惡性腫瘤風險關注（因果未完全確立）。
- 不要自行購買或使用。

Keep `不可當眼藥水滴入`, `不可自行購買點眼或當眼藥水`, and `不要自行購買或使用` in the same clauses as their warnings.

### Jargon / notation flags

- `他克莫司`, `軟膏`, `標籤外`, `異位性角結膜炎`, `皮膚科註冊`, `濃度／次數／療程`, `群聚小水泡`, and `黃綠膿液`: flag for first-use explanations or links where KK approves.
- Retain the qualifier `因果未完全確立`; do not turn the malignant-tumor risk statement into a guarantee or a personal prognosis.

**Safety check for KK:** this is an off-label, registered-doctor-assessed use. It must not be presented as eye drops, a self-purchase instruction, or a dosing schedule. The canonical `停用並立即求診` route remains unchanged; this draft adds no emergency instruction or emergency number.

---

## t-ptk — 復發性角膜侵蝕與治療性角膜切削

### Dense opening paragraph

**Proposal:** split the anchoring mechanism from the trigger and the symptom/recurrence description.

**Proposed wording:**

1. 上皮靠半橋粒及 VII 型膠原錨在前彈力層（Bowman）。
2. 外傷或地圖點指紋狀上皮基底膜變性，可令清晨睜眼把鬆脫上皮撕開。
3. 可出現劇痛、畏光、流淚，數小時至數日可緩又再發。

### Treatment-ladder list

**Proposal:** keep the three existing levels, but split long items at their existing sentence boundaries. Do not turn the educational ladder into a self-treatment protocol.

**Proposed structure and wording:**

1. 一線家居及藥物護理：夜間潤滑或高滲鹽等係醫生成日會先試嘅方向，成效因人而異，尤其上皮基底膜變性較易再發。
2. 用幾耐、要唔要繃帶鏡，由醫生決定。
3. 二線程序：醫生或會討論鑽石磨頭拋光；周邊病灶或考慮前基質穿刺，視軸中央一般不宜。
4. 三線：準分子激光治療性角膜切削術（PTK）消融前彈力層表面數微米，重建附著。
5. 長期是否減少復發因人而異，不能保證不再發。

This preserves the canonical distinction between common home/lubricant care and doctor-decided duration, bandage contact lenses, polishing/puncture, and PTK. It does not make every home-care option prescription-only, and it does not make PTK a home laser.

### Post-operative paragraph

**Proposal:** split the bandage-contact-lens possibility, refractive drift, and herpes-history warning into separate sentences.

**Proposed wording:**

1. 若進行 PTK，術後或需繃帶鏡數天。
2. 淺層消融可有輕微遠視漂移。
3. 曾有單純疱疹角膜炎者須告知醫生，因有再激活風險。

### Jargon / notation flags

- `半橋粒`, `VII 型膠原`, `前彈力層（Bowman）`, `地圖點指紋狀上皮基底膜變性`, `高滲鹽`, `鑽石磨頭拋光`, `前基質穿刺`, `準分子激光`, `消融`, `PTK`, `繃帶鏡`, and `單純疱疹角膜炎`: flag for first-use explanations or detailed-topic links where KK approves.
- Keep `不是家用激光`, `視軸中央一般不宜`, and `不能保證不再發` with their negations in the same clauses. No instrument brand comparison or guaranteed recurrence prevention is added.

**Safety check for KK:** the canonical key point says `突然視力下降或嚴重紅痛畏光：按急症／同日路徑求醫，不要自行拖。` Leave that route unchanged. This draft adds no emergency number, no new emergency instruction, and no self-directed procedure instruction; PTK and related procedures remain specialist decisions.

---

## KK approval checklist for this batch

- [ ] Approve or reject each proposed paragraph split individually.
- [ ] Confirm that every jargon expansion, notation change, and paragraph rewrite preserves the canonical meaning, units, care level, and study limitations.
- [ ] Resolve the EAGLE eligibility grouping and the `有視覺意義的白內障` wording before any clinical copy is changed.
- [ ] Confirm that emergency instructions remain byte-for-byte unchanged and no emergency number is copied to a topic that does not already state it.
- [ ] Confirm that OTC/home-care and prescription boundaries remain exactly as in the canonical `zh-Hant` pages.
- [ ] Confirm that any future myth-card text retains the quoted false belief and its negation in the same clause.
- [ ] Keep this file as an internal draft; no source topic, translation, audio script, emergency page, or site-version edit is authorized by this batch.

> 呢個只係公開衛生教育，不能代替註冊醫生；所有資料以本站繁體中文版為準（eyesinfo.org），即以繁體中文為準。
