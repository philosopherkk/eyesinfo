# zh-Hant readability drafts — batch 06/8

**Status:** Internal draft for KK clinical approval only; not live copy.

**Scope:** `t-migraine`, `t-strabsx`, `t-scleritis`, `t-gca`, `t-chem`, `t-high-myopia-pathology`, `t-keratoconus`, `t-allergy-hk`, and `t-bluelight`, all read from `src/data/extra-topics.ts`. The source file was read-only.

**Canonical:** Traditional Chinese remains authoritative. This file contains proposals only; no source topic, translation, audio script, emergency page, homepage banner, or site-version edit is included.

## Review rules applied

- These are readability proposals only: split dense paragraphs, use clearer Hong Kong public phrasing, and flag jargon for KK. They do not change diagnoses, treatment scope, citations, care levels, or study limitations.
- Emergency wording is not rewritten. No new emergency number or emergency instruction is proposed. Where the canonical page says `立即急症室`, `急症室`, or a same-day assessment route, that wording and care level stay unchanged. Emergency-number parity is strict: an existing number instruction remains only in its exact canonical context and is not copied to another topic, warning, key point, or red-flag list. Any later teaching-page red-flag link should point back to `/urgent`; this batch does not edit that page or the homepage banner.
- OTC/home-care and registered-doctor-prescribed boundaries stay exactly aligned with the canonical `zh-Hant` text. Lubricating tears and warm-compress/lid hygiene remain symptom-relieving or common home-care options where the canonical page says so. Prescription anti-inflammatory drops, steroids, punctal plugs, laser, clinic procedures, and surgery remain doctor-led decisions; this draft does not broaden or narrow that boundary.
- Abbreviations, symbols, study names, and internal phrasing are flagged rather than silently deleted. If an abbreviation or symbol is expanded, the original meaning, units, and study limitation must remain. Internal jargon/notation such as `≠本站Exact` must not be carried into public copy; KK must confirm any plain-language replacement.
- If myth-card copy is later derived from these passages, a quoted false belief and its negation must stay in the same clause; never emit a bare medical label. The proposed examples below keep the quote and its correction together.
- No EN, JA, zh-Hans, audio script, homepage banner, `/urgent`, or `CONTENT_VERSION` change is included in this batch.

---

## t-migraine — 偏頭痛與眼科

### Dense opening and visual-aura paragraphs

**Proposal:** split the definition, typical aura, the limits of reversibility, visual snow, and the ophthalmology scope into short paragraphs. Keep the first-episode/changed-form assessment qualifier attached to the aura discussion.

**Proposed wording:**

1. 偏頭痛是神經系統疾病，部分人有視覺先兆。
2. 典型先兆可為鋸齒狀閃光、城堡樣擴大的閃輝，其後可留下暫時暗點；多為雙眼，常持續約 20–60 分鐘。
3. 先兆本身多數可逆，但第一次出現、形式改變或伴隨其他神經徵狀，仍須醫生評估。
4. 「視覺雪花」（visual snow）是另一種持續的點狀視覺干擾，與典型閃輝先兆不同，須由醫生鑑別，不是本頁可自診的標籤。
5. 眼科要把「典型、可逆的雙眼視覺先兆」與可致盲或危及生命的血管急症分開。本頁是教育，不能代替神經科或眼科面診，亦不處理預約。

Keep the comparison table's rows separate: typical bilateral, positive, gradually developing aura versus sudden monocular/fixed vascular loss. Do not turn the table into a home diagnostic test.

### Retinal migraine and headache red flags

**Proposal:** keep the retinal-migraine diagnosis, thunderclap headache, stroke signs, third-nerve palsy, GCA, and IIH as separate scanning blocks. Do not merge their different differential diagnoses or care routes.

Preserve these canonical sentences as separate items:

- `單眼突然視矇或突然視力下降：不要先當偏頭痛——立即急症室（與本站急症頁一致）。`
- `數分鐘內升至極痛的首次或最劇頭痛（霹靂樣）：立即急症室，不要當偏頭痛硬撐。`
- `中風徵狀不論是否『先兆』：立即急症室。`
- `新發上瞼下垂、複視，合併瞳孔散大：立即急症室，須排除後交通動脈瘤等。`

For the GCA list, separate the systemic clues from the sudden-vision-loss warning and the related retinal/ischemic optic-nerve events. For IIH, keep headache, pulsatile tinnitus, and papilledema together, followed by the specialist-assessment and non-self-treatment sentence.

### Jargon / notation flags

- `scintillating scotoma`, `visual snow`, `TIA`, `視網膜動脈阻塞`, `視網膜偏頭痛`, `霹靂樣`, `第三腦神經麻痺`, `後交通動脈瘤`, `叢集性頭痛`, `GCA`, `缺血性視神經病變`, `IIH`, and `視乳頭水腫`: use first-use plain-language explanations or detailed-topic links where KK approves.
- Keep `不要先當偏頭痛`, `不要當偏頭痛硬撐`, `不是本頁可自診的標籤`, `不推介任何藥物或吸入療法`, and `不是自行減重或停避孕藥可替代的診斷` with their negations in the same clauses.

**Safety check for KK:** the canonical topic does not state an emergency telephone number and does not have `isAcuteEmergency: true`. This draft adds none. Preserve every canonical `立即急症室` route and do not copy an emergency instruction from another topic.

---

## t-strabsx — 斜視手術

### Opening and preoperative assessment

**Proposal:** split the surgical purpose, non-booking/non-comparison scope, related topics, classification reminders, and preoperative measurements. Keep the doctor/orthoptist assessment boundary explicit.

**Proposed wording for the opening:**

1. 斜視手術透過調整眼外肌的附著或拉力，改善眼位與部分複視。
2. 本頁是手術相關公眾教育，不是預約菜單或術式成功率比較。
3. 何時求醫、弱視與急症紅旗見專題「斜視與弱視」。
4. 甲狀腺眼疾非活躍期的康復次序見「甲狀腺眼疾」。

Keep the classification list as two separate items: constant/intermittent and inward/outward/vertical; accommodative/non-accommodative and paralytic/restrictive. Retain the preoperative list items for prism cover, control, distance/near measurement, and Hess screen/other extraocular-muscle mapping, with interpretation by the examiner.

### Surgery concepts and glasses after surgery

**Proposal:** split the procedure concepts, adjustable-suture qualification, and glasses expectation. Do not turn the concepts into a public surgical dosing table.

**Proposed wording:**

1. 後退、縮短／切除、轉位等概念，按測量與目標由術者選擇。
2. 切口多在結膜下施行，一般沒有皮膚疤痕「賣點」——本頁不作外觀保證。
3. 可調整縫線是部分術者在選定成人（須能合作）採用的技術。
4. 它不是點選菜單，亦不是較準的保證；用不用由術者按病情決定。
5. 本頁不公開每稜鏡度對應毫米的手術劑量表（屬術者規程，不是公眾教育）。

**Proposed glasses paragraph:**

1. 手術對齊的是戴合適眼鏡後仍偏的眼位。
2. 遠視／調節性成分通常仍要戴鏡；不要預期「做完就不用戴眼鏡」。
3. 是否仍要戴，由覆診決定。

Keep `手術可改善眼位與部分複視，但不保證立體視恢復` as a separate item.

### Postoperative paragraphs and emergency parity

**Proposal:** split expected redness/foreign-body sensation, prescribed drops, under/over-correction, diplopia, and the need for examination. Keep the emergency warning and its key-point version in their original, slightly different canonical contexts.

**Proposed postoperative structure:**

1. 紅、異物感多屬預期。
2. 術後抗生素類與類固醇類滴眼（如有）一律由主診外科醫生處方；本頁不列藥名、不提供次數或週數。
3. 眼位可能欠矯或過矯，部分人需要再手術或暫時用稜鏡。
4. 成人術後短期複視不少見，多數隨腫消退或大腦適應而改善，但不保證消失。
5. 長期複視、需再手術與否，只能面診說明。

Preserve the canonical key point and warning without harmonizing their wording:

> 術後突發劇痛、視力急降、大量膿性分泌或發燒：立即急症室（無法前往：999）。

> 術後突發劇痛、視力急降、大量膿性分泌物、角膜霧混或發燒：須排除感染或眼前段缺血等——立即急症室（無法自行前往：致電 999）。感染並不常見，但可危及視力。不要自行加點剩餘類固醇。

### Jargon / notation flags

- `眼外肌`, `恒定性／間歇性`, `內斜／外斜／垂直偏斜`, `調節性／非調節性`, `麻痺性／限制性`, `稜鏡遮蓋`, `控制力`, `Hess 屏`, `弱視`, `後退`, `縮短／切除`, `轉位`, `結膜下`, `可調整縫線`, `稜鏡度對應毫米`, `欠矯／過矯`, and `眼眶減壓`: use first-use explanations or detailed-topic links where KK approves.
- Keep `「做完就不用戴眼鏡」` with `遠視／調節性成分通常仍要戴鏡` in the same clause; do not extract a bare glasses or surgery label for a myth card.
- Keep `不是點選菜單，亦不是較準的保證`, `本頁不作外觀保證`, `不保證立體視恢復`, and `不要自行加點剩餘類固醇` with their negations/warnings.

**Safety check for KK:** the canonical page already states the emergency number only in the key point and postoperative warning quoted above. This draft retains those exact contexts and adds no number instruction elsewhere. Antibiotic and steroid drop classes, further surgery, and prism use remain doctor-led; no brand, dose, booking, or outcome guarantee is added.

---

## t-scleritis — 表層鞏膜炎與鞏膜炎

### Dense definition and examination paragraphs

**Proposal:** split the anatomy, superficial versus deep inflammation, systemic associations, and non-self-labelling scope. Split the phenylephrine examination explanation from the prohibition on home experiments.

**Proposed wording for the definition:**

1. 表層鞏膜在結膜下、鞏膜之上。
2. 表層鞏膜炎多較輕、常特發、不少可自限。
3. 鞏膜炎發炎層較深，痛感通常較強，與全身風濕／血管炎等關聯較高，可威脅視力。
4. 兩者都不是普通「紅眼藥」可自行標籤。
5. 相關葡萄膜炎症見專題「葡萄膜炎」。

**Proposed examination paragraph:**

1. 面診時醫生或會用苯福林滴眼觀察表層血管是否變白（blanching）。
2. 這是檢查室工具，用來協助分辨表層與較深的充血。
3. 本頁不指示病人自行點用苯福林做實驗。

Keep the diffuse/nodular/necrotizing list as three separate items. For posterior scleritis, separate the subtle external appearance, eye-movement pain/visual change, B-scan/T-sign concept, and the statement that this is an imaging-room finding rather than a home instrument test.

### Systemic disease and treatment classes

**Proposed systemic-disease paragraph:**

1. 例如類風濕性關節炎、肉芽腫性多血管炎（GPA）及其他自體免疫／血管炎。
2. 是否抽血、影像或跨科會診，一律由醫生按病史安排。
3. 感染必須先排除，才考慮免疫抑制；未排除感染即抑制免疫，可令感染惡化。

Retain the treatment list as educational classes, not a public dosing schedule:

- 表層鞏膜炎：常先討論潤滑；短暫口服非類固醇抗炎藥是否合適由醫生決定。
- 鞏膜炎：或需全身非類固醇抗炎藥、皮質類固醇、類固醇節約免疫抑制，選定病例討論生物製劑類——一律專科監察。
- 本頁不列出生物製劑或口服藥商品名，亦不提供毫克／每日次數的公眾預設劑量表。

Do not over-restrict the canonical superficial-scleritis lubrication option; equally, do not turn it into a universal self-treatment protocol. Prescription anti-inflammatory drugs, corticosteroids, steroid-sparing immunosuppression, biologics, and procedures remain specialist decisions.

### Emergency and post-injury paragraphs

**Proposal:** split the emergency warning into its existing sentences without changing either immediate or same-day route. Split the post-surgery/trauma paragraph at the infection-exclusion and no-leftover-steroid boundaries.

Preserve these canonical sentences:

- `壞死性鞏膜炎（組織可變薄／壞死）或劇烈鑽痛、痛到醒：不要當可以等門診——立即急症室，或同日急症眼科。`
- `突然視力下降或突然失明、劇痛兼頭痛嘔吐：立即急症室。`
- `不要自行當結膜炎。`

**Proposed post-injury structure:**

1. 眼手術或外傷後（即使已過數月或更久）再出現眼紅、劇痛或膿樣分泌。
2. 須由眼科專科排除感染或術後壞死性炎症。
3. 不要自行當「風濕復發」或自行用剩餘類固醇。
4. 感染未排除不做免疫抑制。

Keep the red-eye differential list and `本頁不能代替裂隙燈檢查；有紅旗按急症頁處理` separate.

### Jargon / notation flags

- `表層鞏膜`, `鞏膜`, `特發`, `自限`, `苯福林`, `blanching`, `瀰漫性`, `結節性`, `壞死性`, `後鞏膜炎`, `B 超`, `T 徵`, `GPA`, `自體免疫／血管炎`, `皮質類固醇`, `類固醇節約免疫抑制`, and `生物製劑`: use first-use explanations or links where KK approves.
- Keep `兩者都不是普通「紅眼藥」可自行標籤`, `不是家用滴藥實驗`, `不是自行化驗套餐`, `感染未排除不做免疫抑制`, and `不要自行當結膜炎` with their negations in the same clauses.

**Safety check for KK:** the canonical topic does not state an emergency telephone number and does not have `isAcuteEmergency: true`. This draft adds none. Preserve the exact immediate and same-day routes above. Lubrication remains within the canonical superficial-care scope; all prescription treatment and immunosuppression remain doctor-led.

---

## t-gca — 巨細胞動脈炎

### Emergency warning and red-flag list

**Proposal:** split the warning into the visual red flags, potential irreversibility/protective purpose, and the instruction not to wait for temporal-artery testing. Keep each red-flag list item separate.

**Proposed warning structure:**

1. 疑似 GCA 而出現任何新的視覺徵狀（突然視力下降、突然失明、視野簾幕、短暫單眼黑矇、新發複視等）：立即急症室。
2. 已失去的視力往往不能恢復；急症處理是為保護尚存視力與對側眼。
3. 不要等顳動脈活檢或超聲波「先排期再算」才啟動急症路徑。

Retain the canonical list items for sudden vision loss/blindness or curtain, transient monocular blackout even after recovery, new diplopia, and severe pain with headache/vomiting. Preserve the standalone canonical item exactly:

> 無法自行前往：致電 999

Do not move that number instruction into the warning, key points, FAQs, or final note.

### Definition and systemic clues

**Proposal:** split the age/large-vessel context, potential visual loss, examples, plain-language summary, and education-only scope. Keep the systemic-clue list as a history-description aid, not a home score.

**Proposed definition:**

1. 巨細胞動脈炎（GCA，亦稱顳動脈炎）幾乎只見於約 50 歲或以上的成人；屬大血管炎。
2. 炎症可影響供應視神經與視網膜的動脈，在短時間內造成不可逆視力喪失。
3. 例如動脈炎性前部缺血性視神經病變（A-AION）、視網膜中央動脈阻塞等。
4. 簡單講：血管發炎，可以好快令視力永久受損，所以要當急症處理。
5. 本頁是公眾教育，不是風濕科或眼科的診斷工具，亦不處理預約。

**Proposed systemic-clue lead-out:**

1. 以上是協助求醫時描述病史的教育列表，不是自我評分表。
2. 亦不能用來自己「排除」GCA。
3. 有或沒有上述線索，只要出現新的視覺徵狀，仍按急症處理。

### No new visual symptoms, tests, and treatment

**Proposed no-visual-symptom paragraph:**

1. 五十歲或以上，若有上述可疑全身線索（例如新頭痛、顎跛行、頭皮觸痛、肩帶僵硬等），但暫時沒有任何新的視覺徵狀：應盡快（最好當日）由風濕科或眼科專科醫生評估。
2. 若當日無法見到專科，或其後出現任何新的視覺徵狀：立即急症室。
3. 不要自行開始服用或點用類固醇。

Keep the guideline note's same-day specialist goal and its emergency fallback separate. Retain the test list as doctor-ordered concepts; in particular, keep `正常值不能完全排除，異常亦非單一診斷` with both qualifiers.

**Proposed treatment structure:**

1. 高劑量皮質類固醇：視力受威脅與否，靜脈或口服途徑由專科決定；本頁不列毫克或每日次數。
2. 為減少長期使用類固醇，專科或會討論其他類別藥物（例如針對 IL-6 的生物製劑）。是否適用、本港有否註冊，由專科判斷。
3. 感染、血糖、骨質疏鬆等風險：專科會說明監測與預防安排；本頁不提供自行買藥清單。

Keep the FAQs as question/answer pairs. Do not turn the `舊偏頭痛` question, the transient-blackout question, or the no-visual-symptom question into a home steroid plan or a different care route.

### Jargon / notation flags

- `GCA`, `A-AION`, `PMR`, `ESR`, `CRP`, `IL-6`, `顳動脈活檢`, `風濕性多肌痛`, and `大血管炎`: use first-use plain-language explanations or detailed-topic links where KK approves.
- Keep `不要等顳動脈活檢…「先排期再算」才啟動急症路徑` as a quoted false belief with its correction in the same clause.
- Keep `不要自行當「舊偏頭痛」`, `不要自行開始、加減或停用全身類固醇`, and `正常值不能完全排除，異常亦非單一診斷` with their negations and uncertainty.

**Safety check for KK:** the canonical topic has `isAcuteEmergency: true` and already states the emergency number only in the standalone list item quoted above. This draft retains that exact item and adds no number instruction elsewhere. All immediate and best-same-day routes remain unchanged. Corticosteroids, biologic classes, tests, and procedures remain specialist decisions; no dose, purchase, clinic contact, booking, or referral is added.

---

## t-chem — 化學性眼損傷

### Immediate washing and transport

**Proposal:** retain the ordered first-aid list as separate steps and split only at existing sentence boundaries. Do not change the washing duration, fluid choices, contact-lens qualification, or prohibition on neutralizing/home experiments.

Preserve the canonical items:

1. `立刻用大量清水或生理鹽水持續沖洗至少 20–30 分鐘，張開眼瞼沖。運送途中盡量繼續沖。不必等特定沖洗液。`
2. `隱形眼鏡若容易除就除，不要為除鏡而中斷沖洗太久。`
3. `不要用中和劑、油、食醋／小蘇打「先睇下」，亦不要自行點剩餘眼藥水當急救。不要等私家診所開門才沖。`
4. `邊沖邊去急症室；無法自行前往：致電 999。若知道化學物名稱可帶上。`

Keep `唔需要先量酸鹼度才沖。家中沒有試紙不影響沖洗；量度是醫院的事。` as a separate paragraph. The key point also contains the canonical washing/emergency-number sentence; retain both original locations without adding the number to the final note or other sections.

### Definition and clinical assessment

**Proposed definition:**

1. 化學物濺入眼，可在數分鐘內損傷結膜與角膜，重者可傷及更深層組織。
2. 第一優先是即時大量沖洗，然後急症室。
3. 這是公眾教育，不是家用酸鹼中和實驗，亦不處理預約。

Keep the emergency-room/specialist list as separate concepts: continued washing/removal of particles and assessment; clinical pH monitoring rather than a home paper requirement; removal of lime/cement/solid particles without self-scraping the cornea; and staging terms as doctor judgments rather than self-scoring.

### Acid/base differences and post-injury care

**Proposal:** keep the acid/base bullets as three separate items, retaining the exception and the identical first-aid action. Split the post-injury treatment classes from long-term problems and related-topic links.

Retain the acid/base qualifiers, especially:

- `酸性物質多數較易使表面蛋白變性，穿透相對較淺——但仍可嚴重傷眼，不可掉以輕心`。
- `有少數化學物例外，處理由急症室判斷。對你而言做法一樣：即刻沖，即刻去`。

**Proposed post-injury treatment structure:**

1. 抗生素類：預防或處理感染風險——由醫生處方；本頁不列商品名或每日點藥次數。
2. 類固醇類：用唔用、幾時開始，要看角膜表面癒合情況，由專科決定。
3. 無防腐劑潤滑劑：保護眼表、減輕乾澀。
4. 散瞳／睫狀肌麻痺類：減輕痙攣與沾黏風險——處方與劑型由醫生決定。

Keep amniotic membrane/graft and later limbal stem-cell reconstruction options as specialist discussions after severe injury. Keep long-term conjunctival scarring, dry eye/ocular-surface instability, secondary glaucoma/cataract/corneal opacity, and LSCD follow-up as a separate list; do not turn them into a personal prognosis.

### Jargon / notation flags

- `化學性眼損傷`, `結膜`, `角膜`, `酸鹼度`, `角膜上皮`, `眼前段`, `角膜損傷分級`, `角膜緣缺血程度`, `LSCD`, `羊膜貼附／移植`, and `散瞳／睫狀肌麻痺類`: use first-use explanations or links where KK approves.
- Keep `「先睇下」` attached to `不要用中和劑、油、食醋／小蘇打`; keep `不必等特定沖洗液` attached to immediate water/saline washing; keep `不是病人須自備試紙才准沖` and `不要自己大力刮角膜` with their negations.
- Keep `不是用藥清單` and the doctor-prescription qualifiers; no brand, dose, or self-treatment schedule is introduced.

**Safety check for KK:** the canonical topic has `isAcuteEmergency: true` and already states the emergency number in the key point and the first ordered-list item quoted above. This draft preserves those exact contexts and adds no number instruction elsewhere. Preserve the canonical `20–30 分鐘` and no-neutralizer boundaries. Preservative-free lubricant remains the canonical ocular-surface protectant/dryness-relieving option, not a replacement for emergency care; antibiotics, steroids, cycloplegic classes, and procedures remain doctor-led.

---

## t-high-myopia-pathology — 高度近視的長遠風險

### Dense definition and structural-concept list

**Proposal:** split the definition, the distinction between ordinary high myopia and pathologic structural changes, and the maculopathy terminology. Keep the concept list as education rather than self-diagnosis.

**Proposed definition:**

1. 高度近視通常指屈光度較深、或眼軸明顯較長的近視。
2. 大多數高度近視人士日常戴眼鏡或隱形眼鏡已可看清，但部分眼睛會隨時間出現結構性改變。
3. 國際文獻把這類「連帶結構併發症」的狀態稱為病理近視（pathologic myopia）。
4. 其中黃斑區的一連串退行性改變統稱為近視性黃斑病變（myopic maculopathy）。

Keep axial elongation, posterior staphyloma, early/tigroid/atrophic changes, lacquer cracks, myopic CNV, MTM, and peripheral retinal hole/detachment as separate items. For MTM, split the mechanism from the possible foveoschisis/maculoschisis, lamellar/full-thickness hole, and severe macular detachment without changing the sequence or severity qualifiers.

For peripheral retinal disease, use:

1. 周邊視網膜裂孔／視網膜脫離：高度近視眼睛周邊變性較常見，裂孔可導致視網膜脫離。
2. 這與黃斑病變是不同位置、不同機制，但同樣屬於高度近視的長遠風險。
3. 若醫生建議屏障激光，當日過程見「氬激光視網膜屏障光凝當日過程」。

Retain `並非替代定期散瞳眼底檢查` and the distinction from childhood/adolescent myopia control.

### Symptoms and care routes

**Proposal:** split the symptom paragraph at the existing clinical distinctions: asymptomatic early disease, central visual change/distortion, shadow, new floaters/flashes, curtain, and contrast/reading difficulty. Keep the Amsler grid as an adjunct, not a replacement for examination.

**Proposed symptom structure:**

- 早期不少人無明顯症狀，只靠定期檢查發現。
- 中央視力逐漸或突然下降；視物變形（直線變彎、格子扭曲）——可用阿姆斯勒方格自行留意。
- 中央出現灰影、黑影或「看東西被遮住」。
- 眼前突然增加大量飛蚊、閃光；視野某一側出現「簾幕／黑影」逐步擴大（需高度警覺視網膜脫離）。
- 對比敏感度下降、閱讀困難。

Preserve the canonical key point and emergency heading exactly:

> 視野簾幕逐步擴大：立即急症室（無法前往：999）。

> 何時立即急症室（無法自行前往請致電 999）

Keep the emergency list items under that heading unchanged. Keep the best-same-day dilated-fundus list, including new Amsler distortion/defect, several days of worsening central vision, and persistent flashes or a clear increase in floaters, separate from the emergency route. Do not copy the number instruction into the same-day list or final note.

### Tests and myth-card structure

**Proposed examination paragraph:**

1. 視力、屈光、眼壓；必要時視野。
2. 散瞳眼底（後極＋周邊）；光學相干斷層掃描（OCT）；眼底影像。
3. 懷疑 CNV 時或需螢光素血管造影（FFA）；眼軸量度／後鞏膜葡萄腫評估；懷疑青光眼時視神經評估。
4. 因人而異，非保證清單。
5. 抗血管內皮生長因子注射或手術僅屬專科概念層次討論，本頁不列商品名、不作療效保證。

Keep every myth-table row as a quoted false belief plus its correction in the same row/clause. In particular, retain the full meanings of:

- `「有飛蚊＝一定係脫網」：飛蚊常見；但突然增多＋閃光或簾幕才屬紅旗。`
- `「漆裂紋＝已經失明」：漆裂紋是結構警示，需跟進；並非等同即時失明。`
- `「OCT 正常就一世唔使再檢查」：結構可隨時間改變；跟蹤頻率由醫生按風險決定。`

The same rule applies to the degree-stability, distortion, and prior-refractive-surgery rows. Flag the symbolic `＝` for KK rather than leaving an unexplained public shorthand or extracting a bare label.

### Jargon / notation flags

- `pathologic myopia`, `myopic maculopathy`, `posterior staphyloma`, `plus`, `lacquer cracks`, `myopic CNV`, `MTM`, `foveoschisis／maculoschisis`, `OCT`, `FFA`, and `抗血管內皮生長因子`: use first-use explanations or links where KK approves.
- Keep `相對風險教育，不是個人絕對機率`, `非自行對號入座`, `不能取代面診`, and `不作療效保證` with their limitations; do not convert literature into a personal prognosis.

**Safety check for KK:** the canonical topic does not have `isAcuteEmergency: true`; it already states the emergency number only in the key point and emergency heading quoted above. This draft preserves those exact contexts and adds no number instruction elsewhere. Laser, injection, and surgery remain individual specialist decisions; no brand, guarantee, or OTC/prescription boundary change is introduced.

---

## t-keratoconus — 圓錐角膜

### Dense definition and education list

**Proposal:** split the definition, irregular astigmatism/progressive myopia, and the limitations of spectacles. Keep the education list as separate items rather than a self-assessment checklist.

**Proposed definition:**

1. 圓錐角膜（keratoconus）是一種角膜擴張性疾病：角膜中央或旁中央逐漸變薄、向前錐狀突起。
2. 可造成不規則散光與近視加深，視力模糊且眼鏡往往難以完全矯正。

Keep the age/asymmetry, multifactorial causes, objective progression assessment, acute hydrops, and two treatment layers as separate items. For acute hydrops, use:

1. 急性角膜水腫（acute corneal hydrops）：後彈力層（Descemet membrane）等結構突然破裂，房水進入角膜基質。
2. 角膜急速混濁、視力驟降、可伴刺激與疼痛。
3. 這是已知但相對少見的急性併發症。

For the two treatment layers, keep stopping/slowing biomechanical deterioration (CXL class) separate from improving optical quality (spectacles, RGP, scleral lenses, and later transplant classes). Retain `不比較品牌、不報成功率`.

### Symptoms and emergency parity

**Proposal:** keep the symptom list as separate items, including gradual blur, rapid refractive change, dissatisfaction/repeated ghosting/glare, asymmetry, rubbing/allergy, acute hydrops, and the similarity to ordinary myopic astigmatism in early disease.

Preserve the canonical emergency heading exactly:

> 何時立即急症室（無法自行前往請致電 999）

Keep the acute-hydrops and contact-lens-related severe redness/pain/discharge items under that heading unchanged. Keep the key point's `立即急症室路徑` without adding a number to it. Keep the best-same-day specialist assessment and routine follow-up lists separate; do not copy the number instruction into those sections.

### Optical correction and CXL

**Proposed treatment structure:**

- 光學：框架眼鏡／軟性隱形眼鏡；硬透氣鏡（RGP）改善光學，本身不是阻止進展；鞏膜鏡／迷你鞏膜鏡；混合／piggyback 等類別——不列商品名。
- 角膜膠原交聯（CXL）：核黃素＋紫外線 A（UVA），目標強化生物力學、減慢或停止進展；上皮除去（epi-off）公開證據較多；對已證實進展者為重要考慮。
- 口服核黃素不能替代臨床交聯程序；交聯不保證視力回復至「正常」。
- 晚期或嚴重瘢痕／極薄角膜時，專科或會討論角膜移植等類別——個別評估，不作成功率比較。

Keep the canonical allergy/rubbing item as education plus doctor-prescribed medication: control allergy and stop rubbing, with medication prescribed by the doctor. Do not introduce a new drug or a home treatment protocol.

### Jargon / notation flags

- `keratoconus`, `不規則散光`, `生物力學`, `Descemet membrane`, `acute corneal hydrops`, `CXL`, `RGP`, `鞏膜鏡`, `piggyback`, and `epi-off`: use first-use explanations or links where KK approves.
- Keep every myth-table row's quoted false belief and correction together:
  - `「圓錐角膜＝激光矯視後遺症」不正確：圓錐角膜本身可存在；術前篩查正是為發現高風險或不適合激光的角膜。`
  - `「戴硬鏡就可以停止病情」不正確：硬透氣鏡主要改善光學品質，不能取代進展監測與交聯評估。`
  - `「交聯＝視力一定正常」不正確：交聯重在穩定生物力學、減慢進展；不保證視力回復。`
  - `「揉下眼無問題」不正確：用力揉眼與進展相關；過敏痕癢應求醫處理，不要當習慣。`
  - `「急性水腫＝一定立刻移植」不正確：多數先處理水腫與跟進；是否移植由專科按病情決定。`
  - `「兒童不會有圓錐角膜」不正確：年輕族群同樣需警覺；新診斷後常要評估是否仍在進展。`
- Flag the symbolic `＝` for KK; do not emit a bare disease, lens, CXL, transplant, or age label for a myth card.

**Safety check for KK:** the canonical topic does not have `isAcuteEmergency: true`; it already states the emergency number only in the heading quoted above. This draft preserves that heading and adds no number instruction to the key point, same-day list, routine list, or final note. Optical correction, CXL, transplantation, and allergy medication remain individual doctor decisions; no brand, success-rate comparison, or guarantee is added.

---

## t-allergy-hk — 眼部過敏與香港環境

### Dense opening and environmental triggers

**Proposal:** split the allergic-conjunctivitis definition, comparison with infectious red eye, severity distinctions, and the Hong Kong-environment scope. Split each environmental trigger from its qualitative limitation and practical measures.

**Proposed opening:**

1. 眼部過敏（過敏性結膜炎等）是結膜對致敏原產生的發炎反應，常與鼻過敏一齊出現。
2. 相對病毒／細菌「紅眼」，過敏更突出奇癢，分泌物多偏清稀，兩眼常同時或先後，可反覆與環境相關。
3. 較輕季節性／常年性與較重春季卡他性結膜炎（VKC）／異位性角結膜炎（AKC）（可傷角膜）不是同一嚴重度。
4. 後者不能當普通紅眼自行買藥；結膜炎總論見專題，藥物風險見過敏性結膜炎處理原則專題。
5. 本頁不替代結膜炎總論，只講香港環境誘因與何時不要當普通眼過敏。

**Proposed dust-mite paragraph:**

1. 亞洲多地（包括本港鼻過敏相關研究）屋塵蟎為重要甚至最常見可識別吸入致敏原。
2. 喜歡床褥、毛公仔、地毯與潮濕；眼癢、晨起明顯、家中久留加重——想到室內常年誘因。
3. 環境措施（非療效承諾）：合適溫度洗床品並乾透、減過濕、減積塵布偶／厚簾。
4. 防蟎套等由醫生／過敏評估個別建議；不能代替紅旗求醫。

**Proposed air-conditioning paragraph:**

1. 長時間冷氣易乾眼；人留在高濃度室內致敏原空間。
2. 乾澀加痕癢易狂擦眼加重發炎。
3. 出風勿直吹眼；濾網清潔（減塵黴刺激，並非保證消滅過敏）。

Keep the season/weather and pollen sections qualitative. Do not add an unverified citywide prevalence percentage or a prediction that a particular person is allergic to a particular trigger. Retain the other-trigger list and the contact-lens/“消紅” warnings.

### Symptoms and care routes

**Proposal:** split the symptom list into typical allergy features, high-alert features, and childhood/VKC/AKC concerns. Keep the immediate, best-same-day, and outpatient sections as separate routes.

Preserve the canonical emergency heading exactly:

> 何時立即急症室（無法自行前往請致電 999）

Keep the key point `劇痛兼頭痛嘔吐或突然視力下降／失明：立即急症室。` without adding a number to it. Keep the two items under the emergency heading unchanged, and keep the best-same-day list—including severe photophobia/pain, contact-lens redness after lens removal, corneal involvement/visual blur/purulent discharge, and worsening after unknown strong drops—separate. Do not copy the number instruction into the key point, same-day list, outpatient list, or final note.

### Examination and steroid boundary

**Proposed examination paragraph:**

1. 裂隙燈±螢光素排除角膜炎；問隱形眼鏡、上呼吸道感染、傳染接觸、用藥史（尤其類固醇）。
2. 按需過敏評估（皮膚點刺試驗／特異性 IgE）——是否需要由醫生決定。
3. 不能靠照片斷症。

Retain the behavior red lines as separate items:

- 無處方不要買「大力／類固醇眼水」消紅——感染時可惡化。
- 曾獲處方不可自行延長、加倍或留給家人；眼壓／白內障／感染風險見藥物原則專題。
- 奇癢≠可用類固醇許可證；輕症先避誘因、冷敷、抗組織胺／肥大細胞穩定劑等討論。
- VKC／AKC 或角膜受累：專科範圍，不可網購外地製劑。
- 隱形眼鏡紅痛：先除鏡求醫，不要邊戴邊點類固醇。

Keep `非類固醇成藥亦看成分與本港註冊；本頁不推介品牌。` as a separate scope note. Environmental measures and cold compress remain within the canonical home/comfort care scope; they are not presented as substitutes for red-flag assessment. Prescription steroids and VKC/AKC/corneal-disease management remain specialist decisions.

### Jargon / notation flags

- `過敏性結膜炎`, `VKC`, `AKC`, `屋塵蟎`, `室內致敏原`, `春季卡他性結膜炎`, `異位性角結膜炎`, `乳頭`, `裂隙燈±螢光素`, `特異性 IgE`, `抗組織胺`, `肥大細胞穩定劑`, and `血管收縮劑`: use first-use explanations or links where KK approves.
- Keep the symbolic `≠` in `奇癢≠可用類固醇許可證` attached to the full correction; flag it for KK rather than reducing it to a bare drug label.
- Keep every myth-table row as a quoted false belief plus its correction in the same row/clause:
  - `「香港無花粉所以無眼過敏」不正確：室內塵蟎等常年誘因更常被討論。`
  - `「開冷氣就唔會過敏」不正確：冷氣可留人在室內致敏原中，亦可加重乾眼。`
  - `「好痕就買類固醇」不正確：不能排除其他病；類固醇非成藥自助方案。`
  - `「兩眼紅＝傳染；一眼紅＝過敏」不正確：兩眼可過敏亦可感染；一眼急性劇痛畏光更要排除角膜炎。`
  - `「共用眼藥樽」不要共用：存在污染與交叉風險。`
  - `「對風扇猛吹」不正確：加重乾澀；出風勿直吹眼。`
  - Do not extract a bare infection, allergy, or steroid label.

**Safety check for KK:** the canonical topic does not have `isAcuteEmergency: true`; it already states the emergency number only in the heading quoted above. This draft preserves that heading and adds no number instruction elsewhere. Do not self-purchase, self-extend, double, share, or use leftover steroids; tests and prescription treatment remain doctor-led. No brand, purchase, booking, referral, unverified prevalence, or efficacy guarantee is added.

---

## t-bluelight — 藍光與屏幕：常見誤解

### Opening and sun/screen distinction

**Proposal:** split the education/non-commercial scope, sunlight/UV versus screen visible light, and the AAO position. Keep the two topics distinct rather than implying that sunglasses and screen filters address the same issue.

**Proposed wording:**

1. 公眾教育；不代替面診；不提供預約／購買／轉介。
2. 不推介眼鏡、貼膜、保健品或儀器品牌。
3. 陽光含紫外線及大量可見光（包括藍光）；長期過量紫外線與若干眼表／眼內問題風險相關。
4. 戶外宜遮陽／帽子／合格太陽眼鏡——與「手機藍光濾片」不是同一議題。
5. 手機／平板／電腦屏幕主要是可見光（含部分藍光），能量遠低於日照。
6. 美國眼科學會（AAO）：目前沒有科學證據顯示數碼裝置光損害眼睛；不建議為用電腦購買特別「防藍光」眼鏡。

### Myth one and emergency warning

**Proposal:** split the lack of clinical evidence, the laboratory-versus-real-world limitation, and the AAO conclusion. Keep the quoted myth and its correction in the same clause for any later myth-card extraction.

**Proposed wording:**

1. 一般日常使用強度下，未見足以支持「屏幕藍光造成人類視網膜毒性／年齡相關性黃斑病變（AMD）」的臨床證據。
2. AAO：實驗室細胞／動物藍光實驗並未模擬真人眼＋電腦屏幕條件；屏幕藍光與人類視網膜損害或 AMD 沒有有意義的關聯。

Optional KK-approved myth-card phrasing:

- `「屏幕藍光會弄壞視網膜／導致黃斑病變」這個說法沒有足夠臨床證據支持；日常使用強度下，不能因此斷言會造成毒性或 AMD。`

Preserve the canonical warning exactly:

> 突然視力下降、視野缺損、大量新飛蚊或閃光：立即急症室（無法自行前往請致電 999）——與是否購買防藍光產品無關。

Keep the key point's separate `立即急症室` sentence without adding the number to it; do not copy the number instruction to any other section.

### Myth two and practical habits

**Proposed wording:**

1. 較常見的是數碼視疲勞（digital eye strain）：長時間近距盯屏眨眼減少、淚膜不穩 → 乾、痠、暫時模糊。
2. 姿勢、距離、反光、環境光亦有關。
3. AAO：不適來自使用方式，並非屏幕「射出毒素」。

Keep the practical list as comfort advice, not an efficacy promise: the `20-20-20` mnemonic, approximate arm's-length/downward gaze, glare reduction, lower excessive brightness/contrast, artificial tears for local dryness relief where canonical, and persistent-symptom eye assessment. Contact-lens wearers may alternate with spectacles for comfort as canonical; this is not a treatment guarantee.

Optional KK-approved myth-card phrasing:

- `「眼乾、眼痠、頭痛＝藍光傷害，所以要買防藍光眼鏡」不是既定因果；較常見數碼視疲勞，不一定需要購買防藍光眼鏡。`

### Myth three and evidence limitations

**Proposal:** split the Cochrane outcomes, sleep uncertainty, macular-outcome limitation, and authors' public-health conclusion. Retain `大概`, `沒有`, and `不一致`; do not turn the evidence into a personal prognosis or a universal claim.

**Proposed wording:**

1. Cochrane 2023（CD013244）：藍光過濾眼鏡相對普通眼鏡，短期內大概很少或不能減輕電腦相關視疲勞。
2. 對最佳矯正視力大概很少或無影響；睡眠證據不一致。
3. 納入試驗沒有可據以下結論的黃斑健康結果。
4. 作者團隊：現有證據不支持向一般大眾常規配處藍光過濾鏡片。

Optional KK-approved myth-card phrasing:

- `「防藍光眼鏡／貼膜已獲證明能保護黃斑、治好視疲勞」現有證據不支持這個常規結論。`

Keep the site's non-sale/non-recommendation/non-ranking scope and its warning about unsupported medical advertising. Do not provide a homemade wavelength/illuminance cutoff table.

### Sleep, children, and jargon

**Proposed sleep paragraph:**

1. 藍光可影響晝夜節律。
2. AAO：睡前約兩至三小時減少屏幕；夜間／深色模式或有助，不必為此另行購買防藍光眼鏡。
3. 持續睡眠問題另循家庭醫生等——本頁不處理失眠診斷。

**Proposed children paragraph:**

1. AAO：沒有證據顯示屏幕傷害兒童眼睛或正在發育的視覺系統。
2. 限制屏幕仍可基於學習、睡眠、戶外等其他理由。
3. 兒童近視與戶外見兒童近視專題及兒童戶外時間工具——那些頁是日照／戶外與近視流行病學，不是「防藍光眼鏡替代戶外」。

- `AAO`, `Cochrane`, `CD013244`, `AMD`, `digital eye strain`, `20-20-20`, `best corrected visual acuity`, and `晝夜節律`: use first-use explanations or source links where KK approves.
- Keep `不是診斷替代；不是產品說明書`, `不是藍光「有害／無害」口號戰`, and `不是「防藍光眼鏡替代戶外」` with their negations.

**Safety check for KK:** the canonical topic does not have `isAcuteEmergency: true`; it already states the emergency number only in the warning quoted above. This draft preserves that warning and adds no number instruction to the key point or any other section. Artificial tears remain the canonical local symptom-relief option, with persistent symptoms assessed by an eye professional; no product brand, purchase, booking, referral, or medical-advertising endorsement is added.

---

## KK approval checklist for this batch

- [ ] Approve or reject each proposed paragraph split individually.
- [ ] Confirm that every jargon expansion, notation change, and paragraph rewrite preserves the canonical meaning, units, care level, and study limitations.
- [ ] Resolve the KK clarifications for English abbreviations and symbolic shorthand, especially `blanching`/`T 徵`, `LSCD`, `＝`/`≠`, `epi-off`/`piggyback`, and `CD013244` before any clinical copy is changed.
- [ ] Confirm that emergency instructions remain byte-for-byte unchanged and that no emergency number is copied to a topic, key point, warning, or list that does not already state it in that exact context.
- [ ] For `t-strabsx`, `t-gca`, `t-chem`, `t-high-myopia-pathology`, `t-keratoconus`, `t-allergy-hk`, and `t-bluelight`, confirm that existing number instructions remain only in their original canonical locations.
- [ ] For `t-migraine` and `t-scleritis`, confirm that no emergency number is introduced.
- [ ] Confirm that OTC/home-care and prescription boundaries remain exactly as in the canonical `zh-Hant` pages, especially the lubricant options in `t-scleritis` and `t-chem`, environmental/cold-compress care in `t-allergy-hk`, and artificial tears in `t-bluelight`.
- [ ] Confirm that any future myth-card text retains the quoted false belief and its negation in the same clause.
- [ ] Keep this file as an internal draft; no source topic, translation, audio script, emergency page, homepage banner, or site-version edit is authorized by this batch.

> 呢個只係公開衛生教育，不能代替註冊醫生；所有資料以本站繁體中文版為準（eyesinfo.org），即以繁體中文為準。
