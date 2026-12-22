# zh-Hant readability drafts — batch 07/8

**Status:** Internal draft for KK clinical approval only; not live copy.

**Scope:** `t-colour-vision`, `t-steroid-sparing`, `t-glaucoma-monitor`, `t-optic-neuritis`, `t-corneal-transplant`, `t-nystagmus`, `t-ocular-tumours`, `t-macular-hole`, and `t-erm`, all read from `src/data/extra-topics.ts`. The source file was read-only.

**Canonical:** Traditional Chinese remains authoritative. This file contains proposals only; no source topic, translation, audio script, emergency page, homepage banner, or site-version edit is included.

## Review rules applied

- These are readability proposals only: split dense paragraphs, use clearer Hong Kong public phrasing, and flag jargon for KK. They do not change diagnoses, treatment scope, citations, care levels, or study limitations.
- Emergency wording is not rewritten. No new emergency number or emergency instruction is proposed. Where the canonical page says `立即急症室`, `急症室`, or a same-day assessment route, that wording and care level stay unchanged. Emergency-number parity is strict: an existing number instruction remains only in its exact canonical context and is not copied to another topic, warning, key point, or red-flag list. Any later teaching-page red-flag link should point back to `/urgent`; this batch does not edit that page or the homepage banner.
- OTC/home-care and registered-doctor-prescribed boundaries stay exactly aligned with the canonical `zh-Hant` text. Lubricating tears and warm-compress/lid hygiene remain symptom-relieving or common home-care options where the canonical page says so. Prescription anti-inflammatory drops, steroids, punctal plugs, laser, clinic procedures, and surgery remain doctor-led decisions; this draft does not broaden or narrow that boundary.
- Abbreviations, symbols, study names, and internal phrasing are flagged rather than silently deleted. If an abbreviation or symbol is expanded, the original meaning, units, and study limitation must remain. Internal jargon/notation such as `≠本站Exact` must not be carried into public copy; KK must confirm any plain-language replacement.
- If myth-card copy is later derived from these passages, a quoted false belief and its negation must stay in the same clause; never emit a bare medical label. The proposed examples below keep the quote and its correction together.
- No EN, JA, zh-Hans, audio script, homepage banner, `/urgent`, or `CONTENT_VERSION` change is included in this batch.

---

## t-colour-vision — 色覺異常：先天與後天；檢查與日常／職業須知

### Dense opening and congenital/acquired paragraphs

**Proposal:** split the definition, CVD terminology, congenital/acquired distinction, and the reason for not listing prevalence figures. Keep the congenital and acquired lists as separate scanning blocks, and retain the Köllner rule's rough, non-absolute qualifier.

**Proposed wording for the opening:**

1. 色覺是眼睛與大腦分辨顏色的能力。
2. 色覺異常（colour vision deficiency, CVD；俗稱色弱／色盲）大致可分先天與後天。
3. 本頁不寫「男性百分之幾」等盛行率數字。

Keep the congenital list items for X-linked inheritance, stable bilateral findings, and the limited role of medication. Keep the acquired list items for possible eye, optic-nerve, brain visual-pathway, systemic, drug, or chemical causes, including possible fluctuation or worsening.

For the Köllner rule, use a short explanatory structure rather than one long bullet:

1. Köllner 規則只能作粗略參考，不是絕對規則。
2. 早期後天藍－黃較常聯想視網膜／外層或屈光間質；紅－綠較常聯想視神經／內層。
3. 晚期或特定藥物毒性可不符合，不能依規則自行斷症。

### Occupation, driving, and examination paragraphs

**Proposal:** split the dense occupation/driving paragraph into local variation, occupational sectors, official Hong Kong checking, and the site's lack of individual qualification decisions. Split the examination paragraph into history/examination, test selection, congenital management, and acquired-cause assessment.

**Proposed occupation paragraph:**

1. 各地對私家車駕駛是否強制色覺合格不一致。
2. 部分指引指出私家／商用未必統一色覺標準，但應告知顯著異常者留意交通燈位置與適應。
3. 航空、航海、鐵路、電氣、化學、印染、某些紀律部隊／醫護等，僱主或規管機構可能設獨立要求，常需指定測驗而非僅假同色表。
4. 香港具體要求請向運輸署、相關規管機構或僱主職健單位查核。
5. 本站不作個別資格裁決。

**Proposed examination structure:**

1. 病史包括自幼／家族／單雙眼／藥物／全身病／中毒。
2. 視力、瞳孔、眼前節與眼底；後天型加強視神經與黃斑。
3. 按需要選用色覺測驗組合，以及視野、光學相干斷層掃描（OCT）、電生理、神經影像或藥物毒性檢查。
4. 先天型重視遺傳與生活適應；一般無「治癒療程」可推銷。
5. 後天型要找出並處理可逆病因，註冊醫生決定處理方案。

### Myth-card structure and jargon

Keep every myth-table row as a quoted false belief plus its correction in the same row/clause. In particular, retain the full meanings of:

- `「假同色表不合格＝一定唔可以揸車」`：規管因地區與車輛類別而異；查運輸署等官方要求。
- `「特製眼鏡＝一定考到職業色覺標準」`：輔助濾鏡屬個人輔助；職業正式測驗以規管機構為準，本站不作合格承諾。
- `「護眼保健品可治好色弱」`：先天感光色素異常一般不能靠保健品矯正。

Flag `CVD`, `protan`, `deutan`, `tritan`, `Köllner`, `Ishihara`, `Farnsworth D-15`, `HRR`, `anomaloscope`, and `OCT` for first-use explanations or links where KK approves. Flag the symbolic `＝` in myth rows rather than leaving an unexplained public shorthand or extracting a bare driving, lens, or supplement label.

### Emergency parity

Preserve the canonical heading exactly:

> 何時立即急症室（無法自行前往請致電 999）

Keep the key point `色覺驟變合併突然視力下降、視野缺損、複視或劇烈頭痛眼痛伴噁心：立即急症室。` and the emergency list item unchanged. Do not copy the number instruction into the key point, the same-day list, the occupation section, or the final note.

**Safety check for KK:** the reviewed topic does not contain `isAcuteEmergency: true`; it already states the emergency number only in the heading quoted above. This draft adds none and preserves every canonical immediate and same-day route. Acquired causes and any treatment remain registered-doctor decisions; no occupational qualification guarantee, brand, supplement recommendation, or purchase instruction is added.

---

## t-steroid-sparing — 類固醇節約用藥：環孢素滴眼液與他克莫司

### Dense opening and cyclosporine paragraphs

**Proposal:** split the definition, purpose of steroid-sparing treatment, the two educational classes, and the warning against self-use. Split the cyclosporine mechanism, local prescribing/registration context, overseas evidence, and VKC/AKC distinction.

**Proposed wording for the opening:**

1. 「類固醇節約」（steroid-sparing）是在需較長時間控制眼表／眼瞼發炎時，醫生或會加入非類固醇局部免疫調節，以減少長期糖皮質激素的眼壓、白內障、感染風險。
2. 本頁討論的兩類是：環孢素滴眼液／眼用乳劑；以及他克莫司軟膏用於眼瞼。
3. 他克莫司用於眼瞼在本港多屬標籤外；本頁是處方藥類別教育，不是成藥自助或推介購買。
4. 活躍感染期間通常不宜自行加免疫抑制。

**Proposed cyclosporine structure:**

1. 環孢素（cyclosporine）眼用製劑屬處方藥免疫調節類別；機制教育是抑制部分 T 淋巴細胞相關發炎。
2. 起效常需數週，常見點藥灼熱刺痛；活躍感染通常停用，由醫生判斷。
3. 是否適合、用哪一種製品，以主診醫生及當時說明書／本港註冊情況為準。
4. 歐盟等公開資訊中，部分環孢素眼用乳劑的適應症描述為成人乾眼病合併嚴重角膜炎且淚液替代品未改善；本港以本地說明書為準。
5. 海外另有同濃度環孢素乳劑註冊於嚴重 VKC 等用途，不能把本港乾眼用途的環孢素乳劑／滴眼液寫成本港已核准嚴重 VKC 用藥。
6. VKC／AKC 用環孢素類或屬標籤外／不同產品；本頁不比較品牌療效。

Keep the existing table rows for cyclosporine, VKC/AKC, tacrolimus, and long-term steroids as educational categories, not a dosing or purchasing table.

### Tacrolimus paragraph

**Proposal:** split registration/off-label status, prohibited self-use, age caution, adverse-effect warning, and the limits of the small studies into separate sentences.

**Proposed wording:**

1. 他克莫司軟膏在本港主要用於皮膚科；眼瞼控制 AKC 相關發炎多屬標籤外。
2. 不可當眼藥水滴入；不可自行購買用於眼睛；兩歲以下一般不用。
3. 本頁不寫濃度／次數／療程。常見初期灼熱；劇痛、視力驟降、疱疹樣水泡、膿樣分泌後停用求診。
4. 說明書中的惡性腫瘤風險關注，因果未完全確立。
5. 小型研究比較眼瞼他克莫司與類固醇軟膏於 AKC 相關眼瞼濕疹，不作個人保證。

### Myth-card structure and jargon

Keep every myth-table row's quoted false belief and correction together, especially:

- `「自己把類固醇換成環孢素／他克莫司就安全」`：須醫生評估；活躍感染時亂加免疫抑制可惡化。
- `「環孢素滴眼液是成藥，可根治乾眼／過敏」`：本港為處方藥；非成藥自助，亦不保證根治。
- `「海外 VKC 用的同濃度環孢素＝本港已核准嚴重 VKC」`：海外與本港註冊適應症可以不同；不能把本港乾眼用途寫成 VKC 核准藥。
- `「他克莫司軟膏可當眼藥水滴入」`：不可。眼瞼外塗多數標籤外；只可由醫生決定。
- `「這類藥沒有副作用」`：灼熱常見；感染、視力驟降等紅旗須停用求診。
- `「兩歲以下也可以自行買來用」`：兩歲以下一般不用；不可自行購買用於眼睛。

Flag `steroid-sparing`, `T lymphocyte`, `cyclosporine`, `tacrolimus`, `VKC`, `AKC`, `off-label`, and `immunosuppression` for first-use explanations or links where KK approves. Keep INN/class terminology only; flag `＝` in myth rows and do not emit bare drug or disease labels.

### Emergency parity

Preserve the canonical heading exactly:

> 何時立即急症室（無法自行前往請致電 999）

Keep the key point `突然視力下降或劇痛兼頭痛嘔吐：立即急症室。` and all emergency-list items unchanged. Do not copy the number instruction into the key point, the same-day assessment list, the risk list, or the final note.

**Safety check for KK:** the reviewed topic does not contain `isAcuteEmergency: true`; it already states the emergency number only in the heading quoted above. This draft adds none and preserves every canonical immediate and same-day route. Cyclosporine, tacrolimus, steroid-sparing treatment, and all dose/registration decisions remain registered-doctor-led; no OTC self-use, brand, purchase, booking, referral, or efficacy guarantee is added.

---

## t-glaucoma-monitor — 青光眼監察：目標眼壓、OCT／視野與報告解讀

### Dense opening and monitoring-purpose paragraphs

**Proposal:** split the page purpose, the three monitoring components, and the prohibition on report scoring or self medication changes. Split the irreversible-damage statement, EMGT evidence context, monitoring components, and individualized follow-up interval.

**Proposed wording for the opening:**

1. 本頁是青光眼長期監察的公眾教育。
2. 監察包括目標眼壓的教學約數、結構（OCT）與功能（視野）怎樣一齊看，以及報告上的顏色圖代表甚麼。
3. 本頁不是替你的報告打分，亦不是教你自行改藥或停藥。
4. 病型分類見青光眼總論；五類降眼壓藥水見專題「青光眼眼藥水」。

**Proposed monitoring-purpose structure:**

1. 已損失的視神經纖維與視野通常不能還原。
2. Early Manifest Glaucoma Trial（EMGT）等文獻精神是：降低眼壓可減慢部分人惡化，不是治癒，亦不是個人保證。
3. 監察通常包括眼壓、結構（OCT 視網膜神經纖維層／神經節細胞層相關指標）、功能（自動視野）。
4. 覆診密度由風險與進展速度決定，不是人人同一時間表。

### Target pressure and OCT/visual-field paragraphs

**Proposal:** split the relative-reduction literature context from the doctor's individual target and the DIY-score warning. Split the OCT colour-scale explanation, GCC sensitivity, automatic-perimetry indices, and learning effect into short paragraphs.

**Proposed target-pressure structure:**

1. 文獻多談相對降幅精神：正常眼壓性青光眼（CNTGS）常討論再降約三成；高眼壓症（OHTS）常討論約兩成。
2. 實際毫米汞柱與降幅一律由眼科專科醫生決定；本頁不代替面診。
3. 影響目標的教育因素包括視神經損害、視野、進展速度、年齡、薄角膜、視盤出血、家族史。
4. 這是列表，不是 DIY 計分，亦不是你的處方目標。

**Proposed OCT/visual-field structure:**

1. OCT 顏色圖多與該機器同齡常模比較：綠多為統計上常見範圍、黃為邊界、紅為少見範圍。
2. 這是統計提示，不是判詞，亦不是「已盲」。
3. 黃斑／神經節細胞複合體（GCC 等）對中央型缺損較敏感。
4. 自動視野：平均偏差（MD）愈負通常反映整體敏感度下降；模式標準差（PSD）反映局灶缺損；青光眼半球測試（GHT）比較上下半視野。KK should confirm a brand-free public label for the canonical perimetry device terminology.
5. 首次測試常有學習效應，需重複建立基線。

Keep the paragraph about obvious OCT thinning with relatively preserved visual field as a discussion point with the doctor, not a guarantee of saving vision. Keep the report-list items separate, including `紅色≠已盲`, instrument-to-instrument comparability, false positives/fixation/cataract/small pupil effects, repeat testing, and the warning not to treat photographs sent to non-primary clinicians as a formal interpretation.

### Jargon / notation flags and myth-card safety

Flag `EMGT`, `CNTGS`, `OHTS`, `OCT`, `RNFL`, `GCL`, `GCC`, `MD`, `PSD`, `GHT`, `cup-disc ratio`, and `disc hemorrhage` for first-use explanations or links where KK approves. KK should also confirm a brand-free public label for the canonical perimetry device terminology. Flag `≠` and `≠本站Exact`-style internal shorthand; KK must confirm any plain-language replacement.

If a myth card is derived from the report colours, keep the false belief and correction in one clause, for example: `「報告顯示紅色＝已盲」這個說法不正確：紅色只是統計提示，假陽性、固視差、白內障、瞳孔小等都會影響。` Do not emit a bare `紅色` or `已盲` label.

### Emergency parity

Retain the existing number instruction only in these canonical contexts, without harmonising or extending them:

- Key point: `急性閉角發作或突然視力下降／失明：立即急症室（無法前往：999）。`
- Heading: `何時立即急症室（無法自行前往請致電 999）`
- Emergency item: `急性閉角型發作：眼紅劇痛、頭痛嘔吐、虹視、視力急降——立即急症室；無法前往：致電 999（見急症頁、青光眼總論、遠視／淺前房專題）`

Keep the same-day assessment list and final note separate; do not copy the number instruction there.

**Safety check for KK:** the reviewed topic does not contain `isAcuteEmergency: true`; the canonical page already contains the number only in the contexts quoted above. This draft adds none and preserves every immediate and same-day route. Glaucoma drops, dose changes, stopping medication, and sharing drops remain outside self-care and are doctor-led; no brand comparison, report score, booking, referral, or outcome guarantee is added.

---

## t-optic-neuritis — 視神經炎：是甚麼、何時求醫與醫生或會討論

### Dense definition and causes paragraphs

**Proposal:** split the optic-nerve definition, typical visual symptoms, the eye-fatigue distinction, and the need for assessment. Split infectious versus non-infectious/immune causes from the demyelinating/MS and AQP4/MOG discussion, keeping the no-self-classification warning.

**Proposed wording for the definition:**

1. 視神經炎（optic neuritis）是視神經出現炎症；視神經把視網膜訊號傳到大腦。
2. 常見徵狀包括單眼（或偶發雙眼）視力在數日至數週內下降、眼球轉動時疼痛、顏色變淡／變灰，以及對比敏感度下降。
3. 部分人休息後「眼攰」會改善；若伴隨上述視力／顏色／轉動痛改變，不要當純粹眼疲勞，應求醫評估。

**Proposed causes structure:**

1. 原因可分感染相關（相對少見）與非感染／免疫相關（較常被討論）。
2. 「典型」脫髓鞘性視神經炎與中樞神經系統脫髓鞘疾病（包括多發性硬化）的關聯，屬專科評估範疇。
3. 亞洲人群亦會討論其他抗體相關視神經炎類型（如抗 AQP4／抗 MOG 相關譜系）。
4. 是否抽血、是否屬哪一類，不是自行對號；本頁只談類別與原則，不比較診所、不報個人治癒率。

### Treatment paragraph and myth-card structure

**Proposal:** split the treatment class, the ONTT trial setting and route comparison, the personal-outcome limitation, and other antibody-related types. Do not turn the paragraph into a public steroid schedule.

**Proposed treatment structure:**

1. 對部分急性視神經炎，醫生或會討論短程高劑量皮質類固醇，以加快視力恢復速度。
2. 公開大型隨機試驗（ONTT）的結果只適用於該試驗設定：在該設定下，靜脈後接口服類固醇可加速恢復；單獨口服較低劑量方案並非該試驗支持的做法。
3. 最終視力差異需按該試驗結果解讀，不是保證你個人結果。
4. 其他類型（如某些抗體相關視神經炎）策略可能不同，只可由醫生決定。
5. 本頁不列商品名、不提供預約／處方／購買。

Keep every myth-table row as a quoted false belief plus its correction in the same row/clause:

- `「眼攰就係視神經炎」`：多數眼疲勞休息後改善；伴隨視力／顏色／轉動痛改變才需排除視神經炎等。
- `「一定係多發性硬化」`：視神經炎有多種原因；MS 風險依影像與臨床分層，不是人人一樣。
- `「打完類固醇就一定完全復原」`：許多人視力明顯改善，但顏色／對比可長期改變；不是治癒保證。
- `「亞裔一定要用免疫抑制長期食」`：是否長期免疫調節屬專科個別化決定，本頁不寫食譜。

Flag `optic neuritis`, `demyelination`, `central nervous system`, `MS`, `AQP4`, `MOG`, `ONTT`, `relative afferent pupillary defect`, `OCT`, `MRI`, and `corticosteroid` for first-use explanations or links where KK approves. Keep all negations and uncertainty attached to the quoted myths.

### Emergency parity

Retain the existing number instruction only in these canonical contexts, without harmonising or extending them:

- Key point: `伴隨劇烈頭痛、嘔吐、肢體無力、複視或意識改變：急症室／999。`
- Heading: `何時立即急症室（無法自行前往請致電 999）`
- Emergency item: `伴隨劇烈頭痛、嘔吐、肢體無力、複視、意識改變等神經症狀 → 急症室／999`
- Final note: `急症請往急症室／打 999。`

Keep the same-day visual-change route and outpatient follow-up separate; do not copy the number instruction there.

**Safety check for KK:** the reviewed topic does not contain `isAcuteEmergency: true`; the canonical page already contains the number only in the contexts quoted above. This draft adds none and preserves every immediate and same-day route. Corticosteroids, immunosuppression, tests, and cross-specialty assessment remain doctor-led; no brand, dose, booking, referral, purchase, or personal prognosis is added.

---

## t-corneal-transplant — 角膜移植：全層與層狀概念、術後護理與 RSVP

### Dense definition and selection paragraphs

**Proposal:** split the graft purpose, the full-thickness and lamellar concepts, and the individual selection factors. Keep the two surgical concepts as an educational list, not a clinic comparison or a ranking of the "best" procedure.

**Proposed wording for the opening:**

1. 角膜移植（角膜移植手術／keratoplasty）是以捐贈角膜組織置換受損、混濁或功能不足的角膜。
2. 目標通常是改善視力、減輕疼痛或修復結構。
3. 全層角膜移植（穿透性角膜移植，PK）置換角膜全厚度。
4. 板層／層狀移植只置換部分層次：前部板層著重基質／前表面問題；內皮／後部板層著重內皮功能不足。
5. 哪一種適合，取決於病變層次、疤痕、感染史、眼壓與整體眼球狀況，只可由角膜專科評估。
6. 本頁不比較「哪種最好」或診所成功率。

### Postoperative and RSVP paragraphs

**Proposal:** split immune rejection, the non-zero risk, routine postoperative care, and long-term graft changes. Split the RSVP mnemonic, its four symptoms, and the instruction not to increase drops oneself.

**Proposed postoperative structure:**

1. 移植組織對身體而言是外來組織，免疫系統可能發動排斥反應。
2. 角膜因相對「免疫特權」性質，排斥風險因人／病情而異，但絕非零風險。
3. 術後常見需要：保護眼睛、避免碰撞與用力揉眼；按指示使用抗炎／抗排斥相關滴眼液（類別，不列商品名）；依時覆診監測感染、眼壓、縫線與移植物透明度。
4. 捐贈角膜內皮細胞密度會隨時間下降；部分移植物多年後可因內皮衰竭、排斥、感染或原病復發而混濁。
5. 是否再手術由醫生個別決定。

**Proposed RSVP structure:**

1. 英文口訣 RSVP 常用作術後自我留意（教育用）：Redness（眼紅）、Sensitivity to light（畏光）、Vision change（視力變差）、Pain（疼痛）。
2. 出現其中一項或多項，不要自行加大劑量滴藥。
3. 應盡快聯絡手術醫生或往急症室，因排斥、感染、縫線問題或眼壓升高等均可出現相似症狀。

Keep the doctor-discussion list as educational concepts: indication, surgical type, sutures/tamponade where applicable, postoperative drop plan and pressure monitoring, steroid-related risks, rejection recognition/treatment, and possible re-transplant. All remain individual doctor decisions.

### Myth-card structure and jargon

Keep every myth-table row as a quoted false belief plus its correction in the same row/clause:

- `「護理好就一定成功」`：護理重要，但原病、血管化、曾排斥、手術類型等同樣關鍵。
- `「角膜移植永不排斥」`：排斥可發生於術後任何時期；需長期警覺。
- `「層狀＝零排斥」`：某些層狀術式可降低特定排斥風險，不是保證。
- `「失敗就不能再做」`：再移植可行，但風險常隨次數增加；個別評估。
- `「成功率人人一樣高」`：公開登記存活曲線因適應症差異大；不是個人預後。

Flag `keratoplasty`, `PK`, `lamellar`, `anterior/posterior lamellar`, `endothelial`, `immune privilege`, `RSVP`, `rejection`, and `re-transplant` for first-use explanations or links where KK approves. Flag `＝` in myth rows and keep the full negation with each false belief.

### Emergency parity

Retain the existing number instruction only in these canonical contexts, without harmonising or extending them:

- Key point: `伴隨劇痛、大量分泌物、視力驟降：急症室／999。`
- Heading: `何時立即急症室（無法自行前往請致電 999）`
- Emergency item: `伴隨劇痛、大量分泌物、視力驟降 → 急症室／999`
- Final note: `術後急症請往急症室／999。`

Keep the RSVP route `盡快聯絡手術醫生或往急症室` separate; do not add the number instruction to that RSVP key point or to any other section.

**Safety check for KK:** the reviewed topic does not contain `isAcuteEmergency: true`; the canonical page already contains the number only in the contexts quoted above. This draft adds none and preserves every immediate and same-day route. Postoperative anti-inflammatory/rejection drops, dose changes, laser, and further surgery remain registered-doctor decisions; no self-increased dosing, brand, purchase, booking, referral, or success guarantee is added.

---

## t-nystagmus — 眼球震顫：嬰幼兒型與後天型、何時求醫

### Dense definition and type paragraphs

**Proposal:** split the definition, direction of eye movements, congenital/infantile versus acquired onset, and the association with sensory/vestibular/neurological/drug/metabolic causes. Split the three educational types and keep the CEMAS terminology as a jargon flag rather than a self-classification tool.

**Proposed wording for the definition:**

1. 眼球震顫（nystagmus）是眼球不自主、重複的擺動或跳動，可為水平、垂直、旋轉或混合。
2. 正常注視穩定目標時，眼球不應持續無法控制地震動。
3. 震顫可自幼出現，或較遲出現（後天型）。
4. 後天型需較積極排除神經系統、前庭系統、藥物／毒物或視路問題。
5. 部分嬰幼兒型與感覺視覺障礙相關；亦有在排除後稱為特發性者。
6. 分類與術語多年來有更新，包括 CEMAS 取向的症候群命名；公眾毋須自行對號。

**Proposed type structure:**

1. 嬰幼兒起病：多在出生後數月內被發現，可為特發性或伴隨感覺系統異常。
2. 部分兒童自己無「環境在搖」的感覺（無明顯 oscillopsia），家人較易先發現眼震或異常頭位。
3. 融合發育相關／潛伏型震顫：可與斜視等幼兒眼位問題相關；遮蓋一眼時震顫方向改變等特徵由醫生檢查。
4. 後天型：可與周邊前庭問題、中樞神經系統疾病、藥物、代謝等相關；常較易有晃視（oscillopsia）、眩暈、平衡差、複視等伴隨症狀。

### Doctor-discussion and treatment-goal paragraphs

**Proposal:** split the examination concepts from the surgical goal. Keep the null zone/head-posture discussion separate from any claim of cure or normal vision, and retain the literature-versus-personal-prognosis limitation.

**Proposed wording:**

1. 醫生或會檢查視力、屈光、色覺／立體視、震顫方向與強度、null zone、異常頭位、斜視，以及裂隙燈與眼底。
2. 需要時或討論電生理、基因諮詢、神經科評估、影像或前庭檢查。
3. 光學矯正及少數情況的稜鏡，按個別情況討論。
4. 對明顯異常頭位者，或會討論眼外肌手術把 null zone 移向正前方。
5. 後天型或部分嚴重晃視，專科或會討論藥物類別；本頁不列商品名、不提供處方。
6. 嬰幼兒型手術討論多圍繞改善異常頭位／尋找較安靜的視線方向（null zone／head posture）等功能目標。
7. 這不是保證「治癒震顫」或視力升至正常；公開綜述與學會評估的結論不是你的個人預後，亦不是品牌比較。

### Myth-card structure and jargon

Keep every myth-table row as a quoted false belief plus its correction in the same row/clause:

- `「眼震一定係腦瘤」`：多數嬰幼兒型並非腫瘤；但後天新發需認真排除中樞原因。
- `「小朋友眼震不用理」`：需排除感覺病因與弱視風險；宜眼科評估。
- `「手術一定治癒」`：手術常改善頭位；震顫波形可能仍在；結果因人而異。不是保證治癒震顫。
- `「食藥一排就好」`：部分前庭病變可改善，但時程與是否藥物由醫生決定；不是保證。

Flag `nystagmus`, `CEMAS`, `oscillopsia`, `null zone`, `head posture`, `latent nystagmus`, `prism`, and `extraocular-muscle surgery` for first-use explanations or links where KK approves. Keep the negations around cure, medication, and tumour claims intact.

### Emergency parity

Retain the existing number instruction only in these canonical contexts, without harmonising or extending them:

- Key point: `新出現眼震兼不對稱、複視、劇烈眩暈、嘔吐、步態不穩或肢體無力：急症室／999。`
- Heading: `何時立即急症室（無法自行前往請致電 999）`
- Emergency item: `新出現的眼震（尤其年長兒童或成人）伴隨不對稱／單側為主、複視、劇烈眩暈、嘔吐、步態不穩、肢體無力、劇烈頭痛、意識改變 → 急症室／999`
- Final note: `急症請往急症室／999。`

Keep the key point that known stable, long-term, isolated congenital/infantile nystagmus is not automatically an immediate emergency, and keep the same-day assessment list separate. Do not copy the number instruction into either section.

**Safety check for KK:** the reviewed topic does not contain `isAcuteEmergency: true`; the canonical page already contains the number only in the contexts quoted above. This draft adds none and preserves every immediate and same-day route. Prisms, medication, and surgery remain individual doctor decisions; no brand, dose, booking, referral, cure guarantee, or change to the stable-infantile pathway is added.

---

## t-ocular-tumours — 眼睛腫瘤：眼瞼、眼眶與眼內（公眾教育）

### Dense opening and adult/child paragraphs

**Proposal:** split tumour locations, possible signs, and the statement that early intraocular lesions may be asymptomatic. Split the adult uveal/choroidal melanoma discussion from the COMS trial setting and result, and split the retinoblastoma genetics and parental warning signs.

**Proposed opening structure:**

1. 「眼睛腫瘤」在公眾教育上常包括眼瞼及眼表、眼眶（眼球周圍組織）、眼內三大位置；良性與惡性都可能出現。
2. 眼瞼腫物惡性時或見進行性增大、潰瘍、出血、睫毛局部脫失等，宜檢查，勿自行「當眼瘡」。
3. 眼眶病變可影響眼球轉動（複視）、造成眼球前突或壓迫視神經（視野／視力改變）。
4. 成人較常討論的眼內惡性例子包括葡萄膜黑色素瘤；兒童則以視網膜母細胞瘤為重要教育主題。
5. 小的眼內病灶早期可無症狀，因此不適合作自我掃描恐懼；有新飛蚊、閃光、視物變形、視野缺損或兒童警示徵象時應求醫。
6. 本頁只做公眾教育分類與求醫路徑，不比較診所、不報個人存活率保證。

**Proposed adult melanoma structure:**

1. 葡萄膜黑色素瘤是成人最常被討論的原發眼內惡性腫瘤之一。
2. 診斷主要靠臨床檢查與影像（超音波等）。
3. 治療選項（概念）可包括放射斑塊／近距離放射、摘除眼球及其他專科策略。
4. 大型多中心隨機試驗 Collaborative Ocular Melanoma Study（COMS）在符合條件的中等大小脈絡膜黑色素瘤，比較碘-125 近距離放射與摘除眼球。
5. 隨訪中整體存活未顯示一種明顯優於另一種——這是該試驗族群結果，不是你的個人預後，亦不是品牌／中心比較。
6. 是否適合保眼放射，只可由眼腫瘤專科決定。

**Proposed retinoblastoma structure:**

1. 視網膜母細胞瘤是幼兒最重要的眼內惡性腫瘤教育主題之一，與 RB1 等基因途徑相關。
2. 部分為遺傳性／生殖系變異，部分為非遺傳性；家族史有或無都可能發生。
3. 是否基因檢測由專科／遺傳諮詢決定。
4. 家長可留意的軟性警示（不是自行診斷）：閃光燈相片出現白瞳反射（leukocoria；兩眼紅光反射不對稱）、新出現或進展的斜視、兒童視力行為明顯變差、眼球紅痛（較晚期才較常見）。
5. 有上述情況應盡快小兒眼科／眼科散瞳檢查。
6. 治療原則公開教育常強調：優先考慮生命安全，其次保眼，再談視力；具體局部治療（激光／冷凍等類別）、全身或局部路徑化療、放射或摘除等，只可由兒童眼腫瘤團隊決定。
7. 本頁不保證「及早一定保到眼／一定治癒」。

### Myth-card structure and jargon

Keep every myth-table row as a quoted false belief plus its correction in the same row/clause:

- `「癌症=老人專利」`：成人與兒童各有不同腫瘤譜；兒童白瞳／斜視同樣要認真。
- `「無痛就無問題」`：眼內腫瘤早期可無痛；有警示徵象仍應檢查。
- `「及早一定治癒／保眼」`：較早評估有助規劃；結果因類型與期別而異，不是保證。
- `「保眼治療一定比摘除差／好」`：COMS 等顯示在特定中等大小黑色素瘤，兩種策略存活相若；個別選擇複雜。
- `「最新化療方法人人適用」`：路徑與適應因期別與中心經驗而異；本頁不推銷技術。

Flag `uveal/choroidal melanoma`, `COMS`, `iodine-125 brachytherapy`, `retinoblastoma`, `RB1`, `leukocoria`, `organ-sparing radiation`, and `systemic/topical chemotherapy` for first-use explanations or links where KK approves. Flag `=` in myth rows and retain the full correction; never emit a bare tumour, treatment, or age label.

### Emergency parity

Retain the existing number instruction only in these canonical contexts, without harmonising or extending them:

- Key point: `劇烈眼痛伴噁心嘔吐、突發嚴重視力喪失或全身情況不穩：急症室／999。`
- Heading: `何時立即急症室（無法自行前往請致電 999）`
- Emergency item: `劇烈眼痛伴噁心嘔吐、突發嚴重視力喪失、或全身情況不穩 → 急症室／999`
- Final note: `急症請往急症室／999。`

Keep the same-day list, including eyelid masses, diplopia/limited eye movement/proptosis, unexplained visual-field or painless visual loss, and childhood white-pupil/new-strabismus/visual-behaviour warnings, separate. Do not copy the number instruction into that list.

**Safety check for KK:** the reviewed topic does not contain `isAcuteEmergency: true`; the canonical page already contains the number only in the contexts quoted above. This draft adds none and preserves every immediate and same-day route. Laser, cryotherapy, chemotherapy, radiation, enucleation, genetic testing, and other treatment decisions remain with the appropriate specialist team; no brand, purchase, booking, referral, cure, or survival guarantee is added.

---

## t-macular-hole — 黃斑裂孔

### Dense definition, causes, and staging paragraphs

**Proposal:** split the macular-hole definition, full-thickness/lamellar/pseudo-hole distinction, symptoms, causes, and the limits of self-staging. Keep the three hole concepts separate because their management differs.

**Proposed wording for the definition:**

1. 黃斑裂孔（macular hole）是黃斑出現缺損或層狀分離；黃斑是中央視力最敏銳的視網膜區域。
2. 「全層黃斑裂孔」是指該處視網膜全層中斷。
3. 板層裂孔與由黃斑前膜收縮造成的假性裂孔不同：假性裂孔表面像孔，但 OCT 顯示並非全層缺損。
4. 三者處理不同，不能自行對號。

**Proposed symptoms and causes structure:**

1. 常見自覺包括中央視力模糊、閱讀困難、直線變彎／影像變形，以及中央固定暗點或「缺一塊」的感覺。
2. 多數特發性全層裂孔與玻璃體對黃斑的牽拉／玻璃體黃斑介面改變有關。
3. 高度近視、外傷、其他視網膜疾病亦可相關。
4. 是否屬哪一類，由醫生判斷。

**Proposed staging structure:**

1. 公開文獻中，Gass 等以臨床／生物顯微鏡觀察描述特發性黃斑裂孔的早期階段與發病機制，其後有再評估分期。
2. 近代則常以 OCT 及國際玻璃體黃斑牽引研究組（IVTS）等影像分類輔助溝通。
3. 本頁不教你自行分期；分期用語只供理解醫生報告時的詞彙方向。

### Prevalence and natural-history paragraphs

**Proposal:** split the Beaver Dam study name/design, the age range, the full-thickness estimate, other interface abnormalities, and the repeated personal-risk/brand/clinic limitations. Split each natural-history study from its limitation and keep the self-closure warning.

**Proposed prevalence structure:**

1. Beaver Dam Eye Study（SD-OCT，Meuer 等，2015）在該次約 63–102 歲可分級掃描的參與者中，估計全層黃斑裂孔（FTMH）盛行率約 0.4%。
2. 同研究亦報告板層孔、前膜等介面異常。
3. 數字是該研究、該方法、該年齡層的結果，不是你的個人風險，亦不是品牌比較，亦不是任何診所的比較。
4. 全層黃斑裂孔在人口研究中相對少見；OCT 普及後「介面異常」被看見的機會提高，不等于人人都會變成全層孔。

**Proposed natural-history structure:**

1. Eye Disease Case-Control Study（Chew 等，1999）：已有黃斑裂孔的眼，隨訪中部分孔徑擴大、部分視力下降；對側原本未受影響眼其後新發裂孔的比例在該研究隨訪分層中相對不高。不是預測你個人會否惡化。
2. Vitrectomy for Macular Hole Study（Kim 等，1995）：部分第 2 期全層孔在觀察組隨訪中多數進展至更大分期，支持「全層孔常非穩定不動」的教育方向，仍非個人時間表。
3. 自發閉合可發生，但公開系列顯示並非多數全層孔的可靠預期；勿自行假設「會自己好」。

Flag the internal editorial phrases `禁止裸列「每萬人 X 宗」而無研究名稱` and `不以 scare stack 堆疊未引用數字` for KK; they are not proposed as public copy. KK must confirm any plain-language replacement without removing the requirement to name studies and retain their limitations.

### Care routes, treatment, and myth-card structure

Keep the same-day central-vision/distortion route, the emergency route, and the new-flashes/floaters dilated-fundus route as separate blocks. Preserve the canonical emergency and same-day wording without adding a number instruction to the same-day block.

**Proposal:** split the surgical concept, historical series, randomised trials, technical variants, outcome limitations, and postoperative gas/flight/anaesthesia warnings. Keep these as doctor-discussion concepts, not a home procedure schedule.

**Proposed treatment structure:**

1. 對有症狀的全層黃斑裂孔，醫生或會討論平坦部玻璃體切除，解除牽拉，常配合內界膜相關處理，並以眼內氣體頂壓促進解剖閉合。
2. 部分情況會討論頭位（如俯臥）；日數與是否必須，只可由醫生個別化，本頁不寫食譜。
3. Kelly／Wendel 早期系列、Freeman 等多中心隨機試驗、Moorfields 隨機試驗，以及較大裂孔的內界膜翻瓣等技術變體，只作術式選項與試驗設定教育，不比較診所技術優劣。
4. 閉合與否因病程、孔徑、個別情況而異，仍非保證；病程愈短往往較有利，不是「愈早一定完全復原」。
5. 有自身晶體者術後白內障常加速；眼內仍有膨脹氣體時禁止乘搭飛機及禁止氧化亞氮麻醉，氣泡未吸收前視力矇屬預期。

Keep every myth-table row as a quoted false belief plus its correction in the same row/clause:

- `「黃斑裂孔＝視網膜脫離，一定即刻開刀」`：兩者不同；有簾幕／突然失明走急症。全層黃斑裂孔是否手術由專科按 OCT 與症狀決定。
- `「有孔就一定失明」`：影響主要在中央視力；程度因人而異，不是單一結局。
- `「手術一定閉合、視力一定回升」`：解剖閉合與視力改善相關但非保證；白內障等亦可影響術後視力。
- `「OCT 看到介面異常＝全層孔」`：前膜、牽引、板層孔、假性裂孔與全層孔不同，須由醫生判讀。
- `「對側眼很快一定中招」`：命名隨訪研究顯示對側新發比例有限分層；不是個人風險保證。

Flag `macular hole`, `FTMH`, `lamellar hole`, `pseudo-hole`, `OCT`, `IVTS`, `Gass`, `vitrectomy`, `internal limiting membrane`, `tamponade`, and the named studies for first-use explanations or links where KK approves. Flag `＝` and internal editorial shorthand; keep all study limitations and negations with the quoted myths.

### Emergency parity

Retain the existing number instruction only in these canonical contexts, without harmonising or extending them:

- Key point: `視野簾幕、大片缺損或突然失明：急症室／999（見視網膜脫離專題）。`
- Emergency list item: `急症室／999（並見視網膜脫離專題）：視野簾幕、大片缺損、突然失明；劇痛兼嘔吐、穿通傷、化學濺入等（見急症頁）。`
- Final note: `急症請往急症室／打 999。`

Keep the same-day central-vision/distortion assessment and the new-flashes/floaters dilated-fundus assessment separate; do not copy the number instruction into either. The canonical topic has no separate emergency heading with a number, so this draft adds none.

**Safety check for KK:** the reviewed topic does not contain `isAcuteEmergency: true`; the canonical page already contains the number only in the contexts quoted above. This draft adds none and preserves every immediate and same-day route. Vitrectomy, membrane handling, tamponade, positioning, and postoperative restrictions remain doctor-led; no brand, purchase, booking, referral, personal prognosis, or closure/vision guarantee is added.

---

## t-erm — 黃斑前膜（視網膜前膜／ERM）

### Dense definition and cause paragraphs

**Proposal:** split the ERM definition, membrane contraction effects, CMR/PMF concepts, idiopathic versus secondary causes, and the distinction from a full-thickness macular hole. Keep the list items as educational distinctions, not a self-diagnosis checklist.

**Proposed wording for the definition:**

1. 黃斑前膜（epiretinal membrane, ERM；亦稱視網膜前膜）是黃斑表面增生一層纖維細胞膜。
2. 膜收縮時可令視網膜出現皺褶、增厚，導致中央視力下降或視物變形（直線變彎）。
3. 公開教育常把表現粗分為玻璃紙樣黃斑反射（cellophane macular reflex, CMR）與視網膜前黃斑纖維化（preretinal macular fibrosis, PMF）。
4. CMR 較早期、未必有明顯視網膜皺褶；PMF 較進展、可見皺褶。
5. 多數為特發性，亦可續發於視網膜裂孔／脫離、炎症、血管阻塞、糖尿病視網膜病變、眼外傷或既往眼內手術等。
6. 原因歸類由醫生判斷，本頁不作自我診斷清單。
7. 前膜收縮可造成假性黃斑裂孔；少數情況可與板層／全層裂孔並存或相關。
8. 不能把「有前膜」等同「有全層裂孔」。

### Prevalence paragraphs and study limitations

**Proposal:** split the methods warning from each named study. Retain every percentage, age/sample description, and study limitation verbatim; do not turn the different imaging methods into a personal-risk ranking or a claim of sudden disease outbreak.

**Proposed prevalence structure:**

1. 人口研究數字因年齡層、種族、眼底照相 vs OCT、判讀定義差異甚大，故必須命名研究。
2. 若同時引用照相研究（約數％級）與 OCT 研究（更高％），必須說明方法不同，數字不可直接當個人機會比較。
3. Blue Mountains Eye Study（Mitchell 等，1997）：49 歲及以上參與者中，任何前膜徵象約 7%（CMR 約 4.8%；PMF 約 2.2%）。不是你的個人風險／不是品牌比較。
4. Blue Mountains 五年累積發生（Fraser-Bell 等，2003）：基線雙眼無前膜者，五年內第一眼新發約 5.3%；白內障手術後新發比例在該研究中高於非手術組——屬該隊列關聯教育，不是「做白內障就一定有前膜」。
5. Melbourne Visual Impairment Project（McCarty 等，2005）：40 歲及以上樣本任何前膜約 6.0%（年齡標化後 CMR／PMF 分層見原文）。
6. Beaver Dam Eye Study SD-OCT（Meuer 等，2015）：較年長隊列以 OCT 估計前膜盛行率約 34.1%——明顯高於早期純眼底照相研究，反映檢查工具更敏感，不等于病情突然「爆發」或個人高危標籤。
7. MESA 多種族照相研究（Ng 等，2011）：任何 ERM 約 28.9%（定義／方法與 BMES 不同）；華裔組在該研究中較高——種族比較屬該研究結果，不是香港個人風險保證。
8. 系統性回顧／統合（Xiao 等，2017）：年齡標化後較早期 ERM（CMR）約 6.5%、進展型（PMF）約 2.6%、任何 ERM 約 9.1%；並指出種族與影像方法可解釋研究間差異。統合數字仍不是你的預後。

Flag internal editorial phrasing such as `禁止裸 scare stack` for KK; do not carry it into public copy. KK must confirm a plain-language replacement that still requires named studies, method differences, units/percentages, and non-personal-risk limitations.

### Care routes and treatment paragraphs

Keep routine outpatient assessment, the emergency route, and the new-flashes/floaters dilated-examination route separate. Preserve the canonical wording without adding a number instruction to the routine or same-day blocks.

**Proposal:** split the observation option, surgical option, evidence limitations, cataract risk, and postoperative emergency warning. Keep `不是一發現就必須手術` attached to the surgical discussion.

**Proposed treatment structure:**

1. 與視網膜脫離專題一致：明顯皺褶且視力（或變形）受影響時，醫生或會討論剝膜；不是一發現就必須手術。
2. 無症狀或影響輕微者，常見策略是定期 OCT／視力追蹤，節奏由醫生定。
3. 平坦部玻璃體切除＋膜剝除（常同時處理內界膜，由醫生決定）用於症狀明顯、結構改變顯著者。
4. 目標是改善變形與／或視力；改善幅度因術前視力、病程、黃斑結構而異，不是治癒保證，亦不是診所成功率比較。
5. 公開綜述（如 Bu 等特發性前膜回顧；Scheerlinck 等術後視力預測因素系統回顧）強調術前視力、病程、OCT 結構等與結果相關，只作教育，不寫個人預測公式。
6. 有晶體眼術後白內障常加速；術後若突然簾幕、劇痛、視力急降，按急症處理。

Keep every myth-table row as a quoted false belief plus its correction in the same row/clause:

- `「OCT 一有前膜就要開刀」`：不是一發現就必須手術；視症狀與結構。
- `「前膜＝黃斑裂孔」`：可相關或造成假性裂孔，但多數不是全層孔。
- `「剝膜後視力一定回正常」`：許多人變形／視力改善，幅度不一；非保證。
- `「盛行率三十多％好恐怖」`：該數字來自特定 OCT 老年隊列；照相研究較低；方法不同，不是個人命運。
- `「白內障手術害我一定有前膜」`：命名隊列見較高新發關聯；多數人並非因此失明級後果，個別風險由醫生解釋。

Flag `ERM`, `CMR`, `PMF`, `cellophane macular reflex`, `preretinal macular fibrosis`, `OCT`, `idiopathic`, `vitreoretinal interface`, and the named studies for first-use explanations or links where KK approves. Flag `＝` and internal editorial shorthand; retain every quoted myth's negation and correction.

### Emergency parity

Retain the existing number instruction only in these canonical contexts, without harmonising or extending them:

- Key point: `視野簾幕或突然失明：急症室／999（見視網膜脫離專題）。`
- Emergency list item: `急症室／999（見視網膜脫離專題）：視野簾幕、大片缺損、突然失明；劇痛兼嘔吐、穿通傷、化學濺入等。`
- Final note: `急症請往急症室／打 999。`

Keep the routine outpatient assessment and the new-flashes/floaters dilated-examination route separate; do not copy the number instruction into either. The canonical topic has no separate emergency heading with a number, so this draft adds none.

**Safety check for KK:** the reviewed topic does not contain `isAcuteEmergency: true`; the canonical page already contains the number only in the contexts quoted above. This draft adds none and preserves every routine, same-day, and immediate route. Observation, OCT follow-up, vitrectomy, membrane peeling, and postoperative management remain doctor-led; no brand, purchase, booking, referral, personal prognosis, or visual-outcome guarantee is added.

---

## KK approval checklist for this batch

- [ ] Approve or reject each proposed paragraph split individually.
- [ ] Confirm that every jargon expansion, notation change, and paragraph rewrite preserves the canonical meaning, units, care level, study names, and study limitations.
- [ ] Resolve the KK clarifications for English abbreviations, symbolic shorthand (`＝`/`≠`), and internal editorial phrases such as `scare stack` before any clinical copy is changed.
- [ ] Confirm that emergency instructions remain unchanged and no emergency number is copied to a topic, key point, warning, same-day list, or final note that does not already state it in that exact context.
- [ ] For `t-colour-vision` and `t-steroid-sparing`, confirm that the existing number instruction remains only in the quoted canonical heading.
- [ ] For `t-glaucoma-monitor`, `t-optic-neuritis`, `t-corneal-transplant`, `t-nystagmus`, `t-ocular-tumours`, `t-macular-hole`, and `t-erm`, confirm that existing number instructions remain only in their original canonical locations and are not harmonised or extended.
- [ ] Confirm that OTC/home-care and prescription boundaries remain exactly as in the canonical `zh-Hant` pages, especially doctor-led immunosuppressive drops/soft ointment in `t-steroid-sparing`, glaucoma medication in `t-glaucoma-monitor`, postoperative drops in `t-corneal-transplant`, and surgical/laser/medical options in the retina topics.
- [ ] Confirm that any future myth-card text retains the quoted false belief and its negation in the same clause, including rows containing `＝`/`≠`.
- [ ] Keep this file as an internal draft; no source topic, translation, audio script, emergency page, homepage banner, or site-version edit is authorized by this batch.

> 呢個只係公開衛生教育，不能代替註冊醫生；所有資料以本站繁體中文版為準（eyesinfo.org），即以繁體中文為準。
