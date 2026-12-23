# zh-Hant readability drafts — batch 04/8

**Status:** Internal draft for KK clinical approval only; not live copy.

**Scope:** `t-rd`, `t-entropion`, `t-epiblepharon`, `t-ptosis`, `t-nldo`, `t-strab`, `t-child`, `t-cl`, and `t-steroid`. `t-rd` was read from `src/data/topics.ts`; the other eight topics were read from `src/data/extra-topics.ts`. Both source files were read-only.

**Canonical:** Traditional Chinese remains authoritative. This file contains proposals only; no source topic, translation, audio script, emergency page, homepage banner, or site-version edit is included.

## Review rules applied

- These are readability proposals only: split dense paragraphs, use clearer Hong Kong public phrasing, and flag jargon for KK. They do not change diagnoses, treatment scope, citations, care levels, or study limitations.
- Emergency wording is not rewritten. No new emergency number or emergency instruction is proposed. Where the canonical page says `立即急症室`, `急症室`, or a same-day dilated-assessment route, that wording and care level stay unchanged. Emergency-number parity is strict: an existing number instruction is retained only in the exact canonical context where it already appears; it is not copied to another topic, warning, or red-flag list. Any later teaching-page red-flag link should point back to `/urgent`; this batch does not edit that page or the homepage banner.
- OTC/home-care and registered-doctor-prescribed boundaries stay exactly aligned with the canonical `zh-Hant` text. Lubricating tears and warm-compress/lid hygiene remain symptom-relieving or common home-care options where the canonical page says so; prescription anti-inflammatory drops, steroids, punctal plugs, laser, clinic procedures, and surgery remain doctor-led decisions.
- Abbreviations, symbols, study names, and internal phrasing are flagged rather than silently deleted. If an abbreviation or symbol is expanded, the original meaning, units, and study limitation must remain. Internal jargon/notation such as `≠本站Exact` must not be carried into public copy; KK must confirm any plain-language replacement.
- If myth-card copy is later derived from these passages, a quoted false belief and its negation must stay in the same clause; never emit a bare medical label. The proposed zh-Hant myth-card examples below keep the quote and its correction together.
- No EN, JA, zh-Hans, audio script, homepage banner, `/urgent`, or `CONTENT_VERSION` change is included in this batch.

---

## t-rd — 視網膜脫離、前膜、裂孔與玻璃體切除

### Dense macula-on / macula-off paragraph

**Proposal:** split the canonical paragraph at its existing clinical distinctions: macula-on, macula-off, the warning against waiting, the emergency route, and the separate same-day dilated-assessment route. Keep the study timing and uncertainty qualifiers; do not turn them into a personal prognosis.

**Proposed wording:**

1. 黃斑仍附著（macula-on）：屬急症，爭取盡快手術（常以小時至一日計），預後相對較好，但不能保證。
2. 黃斑已脫（macula-off）：仍應盡快手術；文獻較支持中央視力喪失後數日內（尤其首三日）手術，預後通常較再延遲者佳。
3. 不是可等一週，也不是「每延遲一日就一定差一級」。
4. 勿等待「看會否自己好」。
5. 出現視野簾幕、大片缺損或突然視力下降：立即急症室。
6. 新出現閃光或飛蚊明顯增多，但沒有簾幕、沒有突然失明、沒有劇痛：應盡快（最好當日）接受散瞳眼底檢查。

Keep the key point and final warning as separate scanning blocks. Do not merge the macula-on/macula-off discussion with the post-operative warning, and do not remove `不能保證` or either negated timing statement.

### Dense laser, membrane, and hole paragraphs

**Proposal:** split each paragraph at its existing sentence boundaries without adding a procedure recommendation.

**Proposed wording for the barrier-laser paragraph:**

1. 尚未脫離、由醫生選定的裂孔，或會討論門診屏障激光；當日過程見「氬激光視網膜屏障光凝當日過程」。
2. 已經出現簾幕或突然視力下降：立即急症室，不是回家等激光。

**Proposed wording for the membrane/hole paragraph:**

1. 黃斑前膜：明顯皺褶且視力受影響時，醫生或會討論剝膜；不是一發現就必須手術。
2. 黃斑裂孔：醫生或會討論玻璃體切除加內界膜處理及氣體填充。
3. 閉合與否因病程與個別情況而異，仍非保證；病程愈短往往較有利。

### Surgical-choice paragraph and procedural lists

**Proposal:** split the choice factors, non-comparison statement, and recurrence/reattachment uncertainty into short paragraphs. Keep the procedure tables and ordered lists as educational overviews, not self-treatment instructions.

**Proposed wording:**

1. 選擇平坦部玻璃體切除、鞏膜外扣壓，或兩者合併，取決於裂孔位置、玻璃體是否已後脫、是否增生性玻璃體視網膜病變、晶體狀態及醫生判斷。
2. 本頁不是比較哪間診所「成功率」。
3. 初次解剖復位率因裂孔、增生性玻璃體視網膜病變、晶體狀態與術式而異；複雜病例通常較低。
4. 本頁不以單一文獻概括所有孔源性脫離的成功率。

Retain the existing gas, positioning, activity, and post-operative restrictions with their original qualifiers. In particular, keep the final warning's `立即急症室` route and the instruction not to arrange a flight while intraocular gas remains; do not rewrite these into a generic travel schedule.

### Jargon / notation flags

- `macula-on`, `macula-off`, `孔源性`, `牽引性`, `滲出性`, `黃斑前膜`, `黃斑裂孔`, `內界膜`, `平坦部玻璃體切除`, `鞏膜外扣壓`, and `增生性玻璃體視網膜病變`: use first-use plain-language explanations or links to the relevant detailed topic where KK approves.
- `23／25／27 號`, `3.5–4 mm`, `六氟化硫`, `全氟丙烷`, `矽油`, `間接眼底鏡`, and the gas-absorption time ranges: retain all units and doctor-specific qualifiers; flag for explanation rather than simplifying into a universal instruction.
- Keep `不是比較哪間診所「成功率」`, `不是可等一週`, `不是「每延遲一日就一定差一級」`, and `仍非保證` with their negations in the same clauses.

**Safety check for KK:** the canonical topic has `isAcuteEmergency: true`. Preserve `立即急症室`, the separate `盡快（最好當日）散瞳眼底檢查` route, and the post-operative warning exactly. This draft adds no emergency number and no new emergency instruction. Laser and surgery remain selected by the doctor after examination; no home-care or OTC boundary is changed.

---

## t-entropion — 眼瞼內翻（真性）

### Dense definition paragraph

**Proposal:** split the mechanism, age-related degenerative form, and distinction from pseudo-entropion into three short paragraphs. Keep the negation attached to the comparison.

**Proposed wording:**

1. 眼瞼緣本身向內旋轉，睫毛刮到角膜。
2. 長者最常見是退化性（縮肌鬆弛、眼輪匝肌張力改變、瞼板向內轉）。
3. 不能與假性內翻混淆：假性內翻的瞼緣位置正常，只是皮褶把睫毛推向角膜。

Keep the existing symptom list as separate items. Do not convert the red-flag item into a different care route.

### Treatment-discussion list

**Proposal:** retain the existing bullets but separate the lubricant's symptom-relieving role from its limitation, and keep temporary measures and surgery under their canonical qualifications.

- `不含防腐劑潤滑劑減輕摩擦（不能矯正瞼緣方向）`: retain as a lubricant statement; do not label it a prescription treatment or imply that it corrects the lid margin.
- `臨時膠紙向外牽引只屬權宜，不是根治`: retain the quotation and limitation for KK review; this draft does not add a self-application instruction.
- `手術類別或包括縮肌重新附著、外眦韌帶收緊等，須按檢查決定`: keep surgery as an individual doctor decision.
- `以棉棒輕推皮褶後睫毛仍向內，較支持真性內翻`: keep the educational comparison and do not turn it into a home diagnostic test.

### Jargon / notation flags

- `真性內翻`, `假性內翻`, `退化性`, `縮肌`, `眼輪匝肌`, `瞼板`, `角膜點狀損傷`, `潰瘍`, `外眦韌帶`, and `縮肌重新附著`: flag for first-use explanations or detailed-topic links where KK approves.
- `不含防腐劑潤滑劑` and `臨時膠紙向外牽引`: retain `減輕摩擦`, `只屬權宜`, and `不是根治` with their negations; do not introduce a product or a guaranteed cure.

**Safety check for KK:** the reviewed canonical text says `劇痛、視力急降或角膜發白：須盡快由眼科專科醫生處理`. Leave that route unchanged. This draft adds no emergency number, no new A&E instruction, and no change to the canonical same-day scope. Lubricant remains symptom-relieving; surgery remains doctor-led.

---

## t-epiblepharon — 假性內翻（下瞼贅皮）

### Dense definition paragraph

**Proposal:** split the mechanism, population context, and cotton-bud comparison. Keep the key-point qualifier that this is education, not a home diagnosis.

**Proposed wording:**

1. 多餘皮膚或眼輪匝肌皺褶把睫毛推向角膜，但眼瞼緣本身位置正常。
2. 東亞兒童下瞼較常見，部分隨面部發育減輕。
3. 用棉棒輕輕推開皮褶，睫毛可恢復向前，這點用來和真性內翻鑑別。
4. 這是教育概念，不是家用診斷。

Keep `眼紅加劇、分泌物明顯增多或影響學習，應覆診` as a separate symptom item; do not turn it into an emergency instruction.

### Treatment-discussion list

**Proposal:** separate mild lubricant/observation care from the doctor's decision about waiting and surgery. Do not make every case surgical or every lubricant prescription-only.

- `輕度：潤滑劑、定期觀察染色，不是人人要手術`.
- `年齡較小者部分可自然改善，是否等待由醫生按角膜情況決定`.
- `若反覆損傷角膜，醫生或會討論皮膚—瞼板固定類手術；年幼通常需全身麻醉`.
- `術式選擇屬個別評估，本頁不比較品牌或報成功率`.

Keep `不是人人要手術` with its negation and retain the corneal-assessment qualifier before any waiting decision.

### Jargon / notation flags

- `下瞼贅皮`, `眼輪匝肌皺褶`, `角膜螢光素染色持續陽性`, `潤滑劑`, `皮膚—瞼板固定類手術`, and `全身麻醉`: flag for first-use explanations or links where KK approves.
- Do not turn the cotton-bud comparison into a self-diagnosis, or the mild-care bullet into a promise of natural improvement.

**Safety check for KK:** the canonical topic has no emergency-number instruction in the reviewed text. Preserve `應覆診` and `應由眼科專科醫生評估`; this draft adds no emergency number or new A&E route. Lubricant and observation remain within the canonical mild-care scope; recurrent corneal damage and surgery remain doctor-led.

---

## t-ptosis — 上瞼下垂

### Dense definition paragraph

**Proposal:** split the lid-position definition, measurement, adult/child causes, and the need to exclude other causes into separate short paragraphs.

**Proposed wording:**

1. 上瞼緣蓋過正常位置。
2. 量度常用 MRD-1（角膜反光點到上瞼緣）。
3. 成人最常見是腱膜退化或長期硬式隱形眼鏡相關；兒童先天性多為提上瞼肌發育不良。
4. 機械性（腫塊壓下）、肌源性（重症肌無力）、神經性（包括第三腦神經麻痺、Horner 症候群）都要排除。

Keep the existing symptom list separate, especially the childhood amblyopia warning and the neural red flags.

### Emergency and treatment lists

**Proposal:** leave the emergency item verbatim and split the treatment bullets only at their existing clinical distinctions. Do not add an emergency number or broaden the red-flag list.

Preserve exactly:

> 新發下垂兼瞳孔散大、複視或頭痛——立即急症室，須排除第三腦神經麻痺等急症

**Proposed treatment structure:**

1. 量提上瞼肌功能、苯腎上腺素試驗、Bell 現象、角膜保護：由醫生評估。
2. 腱膜性且肌力好：或討論腱膜修補或 Müller 肌相關術式。
3. 肌力差的先天性重度：或討論前額肌懸吊類手術。
4. 先處理腫瘤、重症肌無力或神經急症，不是一律「做眼皮」。

### Jargon / notation flags

- `MRD-1`, `腱膜`, `提上瞼肌`, `硬式隱形眼鏡相關`, `機械性`, `肌源性`, `神經性`, `第三腦神經麻痺`, `Horner 症候群`, `苯腎上腺素試驗`, `Bell 現象`, `Müller 肌`, and `前額肌懸吊`: flag for first-use explanations or detailed-topic links where KK approves.
- Keep `不是一律「做眼皮」` with its negation; do not turn the overview into a self-diagnosis or a universal surgical recommendation.

**Safety check for KK:** preserve the canonical `立即急症室` wording for new ptosis with the listed neural red flags. This draft adds no emergency number and does not alter the care level for other symptoms. Evaluation, testing, and surgery remain doctor-led; the canonical registered-doctor disclaimer remains unchanged.

---

## t-nldo — 鼻淚管阻塞與溢淚

### Dense anatomy and causes paragraph

**Proposal:** split the tear-drainage pathway, obstruction consequences, congenital cause, and adult cause into short paragraphs.

**Proposed wording:**

1. 淚液經淚點、淚小管、淚囊、鼻淚管到下鼻道。
2. 阻塞會溢淚，嚴重可反覆淚囊炎。
3. 初生嬰兒常見 Hasner 瓣未開（先天性鼻淚管阻塞）。
4. 成人以原發性鼻淚管阻塞較多，中年女性不少見。

Keep `急性淚囊炎：局部紅腫熱痛，須盡快求醫；不要自行大力擠壓` as a separate warning item.

### Treatment-discussion list

**Proposal:** retain the congenital/acquired distinction and split each long bullet at its existing clinical decisions. Do not provide a home massage, probing, or surgery protocol.

- `先天性：首年常先教淚囊按摩方向；是否探通、置管由年齡及是否持續阻塞決定`.
- `後天性：沖洗淚道確認位置；醫生或會討論淚囊鼻腔吻合（外路或鼻內視鏡進路）`.
- `急性感染先控制炎症，根治通道多留待炎症消退後評估`.
- `本頁不列出商品管或報手術成功率`.

Keep `不要自行大力擠壓` and the doctor-decision qualifiers; do not turn the first-year massage statement into a self-treatment schedule.

### Jargon / notation flags

- `淚點`, `淚小管`, `淚囊`, `鼻淚管`, `下鼻道`, `Hasner 瓣`, `原發性鼻淚管阻塞`, `淚囊按摩`, `探通`, `置管`, `沖洗淚道`, `淚囊鼻腔吻合`, `外路`, and `鼻內視鏡`: flag for first-use explanations or detailed-topic links where KK approves.
- `急性淚囊炎` and `根治通道`: retain the infection-first and post-inflammation qualifiers; no guaranteed surgical outcome is added.

**Safety check for KK:** the reviewed canonical text uses `須盡快求醫` for acute dacryocystitis and does not state an emergency number. Leave that wording and `不要自行大力擠壓` unchanged; this draft adds no emergency number or new A&E route. Probing, tube placement, and surgery remain individual doctor decisions.

---

## t-strab — 斜視（鬥雞眼／瞓眼）與弱視

### Dense opening paragraph

**Proposal:** split the definition, intermittent pattern, amblyopia definition, relationship between the two conditions, and age/evidence qualifiers. Do not turn the age statements into a personal prognosis.

**Proposed wording:**

1. 斜視（本港常稱鬥雞眼、瞓眼、斜眼）是兩眼視軸對不齊，看同一目標時一眼偏內、偏外、偏上或偏下。
2. 可以一直存在、時有時無（間歇性），或只在疲倦、發熱、看近／看遠時出現。
3. 弱視是視覺發育期大腦未能為那隻眼建立清晰影像，戴上合適眼鏡後視力仍明顯不對稱。
4. 斜視可以導致弱視，弱視也可以令斜視更明顯。
5. 六歲後都可能仲有進步，但 7–12 歲證據較清楚；十零歲、尤其以前做過遮眼，進步機會細好多。
6. 愈早評估愈好，唔好自己斷「過咗某歲就冇用」。

Keep the classification table's heading `名稱是分類，不是診斷` and retain the cause list's requirement for examination.

### Parent-gap and pseudo-strabismus paragraphs

**Proposal:** split the introductory scope, the prohibition on home exclusion, and the pseudo-strabismus explanation. Keep the optical-reflex and cover-test limitations attached to their statements.

**Proposed wording:**

1. 以下加深家長教育，不重寫上方定義與急症梯。
2. 假性內斜不能由家長在家排除真性斜視或弱視；遮眼時數與藥理模糊屬處方，本站不給個人劑量。
3. 亞洲幼兒常見鼻樑較扁、內眥贅皮，遮住鼻側鞏膜，看起來像兩眼向內「鬥埋」。
4. 這叫假性內斜（假性斜視），視軸其實可以對齊；仍須檢查才能分開。
5. 不能教家長在家用手電筒排除斜視；「看起來不斜」亦不能排除弱視。

Retain the existing ordered list and qualitative milestone table. Do not invent a local legal timetable, a fixed percentage, or a guarantee that facial development will correct the appearance.

### Patching paragraph and myth-card structure

**Proposal:** split the mechanism, study context, and prescribing boundary. Keep all quoted false beliefs and their corrections in the same row or clause so a myth-card extractor cannot emit a bare medical label.

**Proposed wording for the patching lead-in:**

1. 弱視遮蓋讓大腦多用較弱一眼。
2. PEDIG 等顯示，在合適年齡與嚴重度下，按指示的每日遮蓋可改善弱視眼視力；依從不佳則效果難發揮。
3. 時數與是否合併近距離活動、是否用藥理模糊，一律由處方醫生決定；本站不給個人劑量。

**Optional KK-approved myth-card phrasing:**

- `「鼻樑扁一定假性唔使睇」是不正確的說法：只有檢查能分開真／假；假性後仍可能出現真性斜視或弱視。`
- `「大個啲自己會正」不能保證自愈；弱視窗口會收窄。`
- `「遮眼愈長愈好／愈短愈無害」不是通用規則；時數由醫生按證據訂。`
- `「戴咗眼鏡就等於治癒弱視」不正確：屈光矯正是一步；弱視常需遮蓋或藥理模糊並覆檢。`
- `「手術對齊＝弱視已好」不正確：手術主要處理眼位；弱視訓練仍可能要同步。`
- `「驗過一次假性就終身放心」不正確：有新徵狀或篩查異常要再評估。`
- `「只信網上立體視 App」不能代替散瞳驗光與專科眼位檢查。`

Do not isolate any quoted false belief from its negation. Keep the existing warning's non-diagnosis and non-cure scope.

### Emergency parity and jargon flags

**Proposal:** leave the emergency and same-day sections unchanged; only use paragraph structure elsewhere. The canonical page already contains an emergency-number instruction in specific locations, so retain those exact locations rather than copying it to the final warning or other red flags.

Preserve the canonical key point:

> 突然複視兼頭痛、瞳孔散大或肢體無力：立即急症室（無法前往：999）。

Also preserve the existing heading `何時立即到急症室（無法自行前往請打 999）`, the white-pupil route, the new-nystagmus red-flag route `急症室／999`, and the distinction between those red flags and known stable longstanding isolated congenital/infantile nystagmus. The final warning's `請到急症室` wording remains unchanged; this draft does not add a number instruction there.

**Jargon / notation flags:**

- `弱視`, `間歇性`, `調節性內斜`, `屈光參差`, `麻痺性斜視`, `限制性斜視`, `假性內斜`, `角膜光反射`, `遮蓋試驗`, `散瞳驗光（睫狀肌麻痺）`, `藥理性模糊`, and `PEDIG`: use first-use explanations or detailed-topic links where KK approves.
- The symbolic `＝` in `「手術對齊＝弱視已好」` should be flagged rather than left as an unexplained public shorthand; any KK-approved replacement must retain the false belief and its negation in the same clause.
- Keep glasses/prisms, patching, pharmacologic blur, surgery, and botulinum-toxin classes within their canonical doctor/prescription boundaries; no product recommendation or personal dose is added.

**Safety check for KK:** the canonical page already states `999` only in the specific emergency contexts quoted above. This draft does not extend that instruction to the final warning or to any topic without the canonical wording. All immediate, same-day, and routine routes remain unchanged.

---

## t-child — 兒童視力里程碑

### Dense opening paragraph

**Proposal:** split the general scope, early visual milestones, persistent strabismus, white pupil, new nystagmus red flags, stable nystagmus distinction, and the pre-school window. Keep every care route in its original context.

**Proposed wording:**

1. 以下為公眾教育用的粗略參考，個別兒童差異大，不能代替檢查。
2. 出生後數週開始注視人臉；約 2–3 個月時雙眼對齊應逐漸穩定。
3. 3–4 個月後仍持續偏斜：應盡快由眼科專科醫生評估。多數不是當日急症，但不宜拖到入學。
4. 任何年齡白瞳（瞳孔區發白）：立即急症室，或當日由眼科專科醫生散瞳檢查，以排除視網膜母細胞瘤等。不要自行觀察等待。
5. 新出現的眼球震顫兼不對稱、複視、劇烈眩暈或神經症狀：急症室／999；沒有上述紅旗的新出現震顫：當日儘快眼科評估。
6. 已知穩定、長期不變的先天性／嬰幼兒型震顫單獨出現，不是自動「立即急症室」。
7. 學前是發現弱視、斜視、高度屈光不正的重要窗口。

Keep the existing assessment list as separate items. Do not merge the white-pupil route with the new-nystagmus route, and do not turn the qualitative milestones into a home screening score.

### Doctor-discussion list

**Proposal:** retain the three existing bullets but make the dilated-refraction reason and the non-sales/non-self-diagnosis scope easier to scan.

- `兒童常需散瞳驗光（睫狀肌麻痺），因為調節力強，不散瞳會低估遠視／漏診`.
- `戶外自然光與近視控制見專題；本頁不是售賣阿托品`.
- `里程只作提醒，沒有「過了某月就太遲」的自行斷症`.

Keep `不是售賣阿托品` and `沒有「過了某月就太遲」的自行斷症` with their negations; no atropine dose or product recommendation is added.

### Emergency parity and jargon flags

**Proposal:** preserve the canonical emergency-number wording only where it already appears for new nystagmus with red flags. Do not add a number instruction to the white-pupil bullet or to any other topic in this batch.

Preserve exactly:

> 新出現的眼球震顫兼不對稱、複視、劇烈眩暈或神經症狀：急症室／999。

The white-pupil wording remains `立即急症室，或當日由眼科專科醫生散瞳檢查`; the stable, longstanding isolated congenital/infantile nystagmus distinction remains unchanged. The homepage banner and `/urgent` are not edited.

**Jargon / notation flags:**

- `兒童視力里程碑`, `白瞳`, `視網膜母細胞瘤`, `眼球震顫`, `散瞳驗光（睫狀肌麻痺）`, `睫狀肌麻痺`, `高度屈光不正`, and `先天性／嬰幼兒型震顫`: flag for first-use explanations or links where KK approves.
- Retain the age ranges and the qualifiers `粗略參考`, `個別差異大`, `多數不是當日急症`, and `不是自動「立即急症室」`; do not turn them into personal prognoses or a fixed local timetable.

**Safety check for KK:** the canonical page already states `999` for the specific new-nystagmus red-flag route quoted above. This draft retains that route only; it adds no new emergency number or instruction elsewhere. No diagnosis, prescription, or assessment scope is changed.

---

## t-cl — 隱形眼鏡：衛生與併發症

### Dense introduction and study paragraphs

**Proposal:** split the device definition, infection complications, and non-sales scope. Then split the literature paragraph into study context, Australian figures, Hong Kong figures, daily-disposable nuance, and limitations.

**Proposed wording:**

1. 隱形眼鏡是貼在角膜上的醫療器材。
2. 護理或配戴不當可致微生物性角膜炎（MK），嚴重可穿孔、瘢痕、需角膜移植。
3. 本頁是公眾教育，不是售賣、驗配或品牌比較。
4. 文獻約數差異大，不是你的個人風險。
5. 大型澳洲研究（Stapleton 等，Ophthalmology 2008）日戴軟鏡約每萬人每年 1.9 例；過夜軟鏡約 19.5/萬、過夜矽水凝膠約 25.4/萬。
6. 本港數列（Lam 等，Eye 2002）日戴約 3/萬、延長配戴約 9/萬。
7. 日拋在該澳洲研究整體發生率與日戴軟鏡相若，但較重感染較少見。
8. 數字不是保證，亦不是品牌比較。

Keep `即使是「聲稱可連續戴」的鏡片，過夜仍明顯提高感染風險` as a separate sentence. Retain all study names, units, and qualifiers; do not turn the figures into personal risk or a brand comparison.

### Water, Acanthamoeba, and hygiene sections

**Proposal:** split the environmental source, mechanism, severity/uncertainty, and non-comparison scope. Keep the hygiene steps, water table, and OK section as educational lists rather than an individual prescription.

**Proposed wording for the water paragraph:**

1. 棘阿米巴（Acanthamoeba）廣泛存在於環境水體（包括自來水系統相關環境）。
2. 戴隱形眼鏡時，水可把病原體困在鏡片與角膜之間，增加棘阿米巴角膜炎（AK）風險。
3. AK 較少見，但可劇痛、療程長、嚴重可損視——上方嚴重併發症表已列典型表現。
4. 本段只講護理原則：唔比較邊牌護理液「殺棘阿米巴最勁」，亦唔保證改用日拋就一定唔會有棘阿米巴角膜炎（AK）。

Keep the ordered hygiene steps and the OK/ortho-K ordered steps separate. Retain the registered-instruction boundary, the prohibition on water rinsing, and the instruction to remove the lens and seek same-day assessment for redness, pain, photophobia, or vision change. Do not add a self-treatment or product recommendation.

**Proposal for the OK lead-in:**

1. OK 是夜間配戴的硬性透氣設計，旨在暫時改變日間屈光狀態。
2. 過夜配戴與角膜感染風險相關；兒童感染後瘢痕甚至可影響視覺發育。
3. 以下是衛生與警覺教育，不是療效、近視控制幅度或產品比較。
4. 停戴後度數回彈屬預期；眼軸不會因戴 OK 而在本頁被描述為「縮短」。
5. 療效與是否用於近視管理屬處方／知情同意——本段不討論、不引用療效試驗結論。

Keep the existing myth table's quoted false beliefs and corrections together. For example, `「蒸餾水／煮滾涼水夠乾淨」仍不是隱形眼鏡消毒系統`, `「OK 硬鏡冇軟鏡咁易中招」硬鏡同樣可致 MK／AK`, and `「自行買類固醇消紅」感染時用類固醇可惡化` must not be extracted as bare labels.

### Emergency routes and jargon flags

**Proposal:** leave the existing emergency and same-day bullets unchanged. In particular, preserve:

> 突然視力下降或突然失明、劇痛兼嘔吐：立即急症室（見急症頁）

and:

> 隱形眼鏡相關紅痛畏光、沒有突然失明：盡快同日眼科評估；除鏡後仍痛不要拖

Also retain `紅、痛、畏光或視力改變：立即除鏡，不要再戴「睇下先」` and `不要自行買抗生素或類固醇眼藥水打發`. This draft adds no emergency number.

**Jargon / notation flags:**

- `MK`, `AK`, `SiHy`, `RGP`, `ortho-K` / `OK`, `鞏膜鏡`, `CLPU`, `CLARE`, `GPC`, `CNV`, `SEAL`, `棘阿米巴`, and `無菌性周邊潰瘍`: use first-use Chinese explanations or detailed-topic links where KK approves.
- Retain `不是你的個人風險`, `數字不是保證`, `亦不是品牌比較`, `不是療效、近視控制幅度或產品比較`, and the final `不保證跟足步驟零感染` limitation with their negations.
- Keep contact-lens fitting and care under the registered instructions and qualified fitter; antibiotics and steroids remain prescription decisions. No brand, purchase, or guaranteed zero-infection claim is introduced.

**Safety check for KK:** the canonical page has a specific `立即急症室（見急症頁）` route and a separate same-day route. Preserve both exactly and add no emergency number. Ordinary hygiene remains within the canonical registered-instruction scope; infection treatment and prescription drops remain doctor-led.

---

## t-steroid — 類固醇眼藥水

### Dense opening paragraph

**Proposal:** split the prescription scope from the risks of long-term self-use, while keeping the infection-masking mechanism in the same sentence.

**Proposed wording:**

1. 糖皮質激素類眼藥水是處方藥物，用於由醫生確診的炎症。
2. 自行長期點，可令眼壓升高（類固醇性青光眼）、加速白內障。
3. 並把感染（包括單純疱疹角膜炎）「壓住徵狀卻讓它加深」。

Keep the existing key-point warning `用藥後紅痛加重、視力下降或疑感染：停用並求診` separate; this draft does not change that route.

### Myth list and doctor-discussion list

**Proposal:** make the negations explicit without separating a false belief from its correction. Keep steroids and steroid-sparing drugs within the registered-doctor boundary.

**Proposed myth-list wording:**

1. 紅眼不一定是炎症，也不一定需要類固醇。
2. `「成藥眼白啲」不能當潤滑劑：在港亦可能是處方級。`
3. 停藥須按醫生指示遞減，不是自己突然停或無限續用。

KK should confirm that the first sentence preserves the intended scope of the canonical fragment `紅眼不一定是炎症要類固醇` before any source edit.

**Proposed doctor-discussion structure:**

1. 處方前排除感染；用藥期間監測眼壓。
2. 能用較低穿透或較短療程就不用長效強效：由醫生按個案決定。
3. 把剩餘類固醇留給家人屬危險做法。
4. 需較長時間控制眼表發炎時，或會討論類固醇節約用藥（環孢素／他克莫司）——見專題。

Keep `不是自己突然停或無限續用` and `不能當潤滑劑` with their negations. Do not introduce a brand, a purchase instruction, a personal dose, or a guarantee of cure.

### Jargon / notation flags

- `糖皮質激素`, `類固醇性青光眼`, `單純疱疹角膜炎`, `成藥眼白啲`, `遞減`, `較低穿透`, `類固醇節約用藥`, `環孢素`, and `他克莫司`: flag for first-use explanations or links where KK approves. Drug references remain INN/class-level only.
- Keep the distinction between a prescription anti-inflammatory steroid and a symptom-relieving lubricant; do not over-restrict OTC lubricants or other canonical home care.

**Safety check for KK:** the reviewed canonical topic has no emergency-number instruction. Preserve `停用並求診` for the listed post-treatment red flags and add no emergency number or new A&E route. Steroids remain prescription drugs decided by a registered doctor; no self-continuation, sharing, or dosing instruction is proposed.

---

## KK approval checklist for this batch

- [ ] Approve or reject each proposed paragraph split individually.
- [ ] Confirm that every jargon expansion, notation change, and paragraph rewrite preserves the canonical meaning, units, care level, and study limitations.
- [ ] Confirm that emergency instructions remain byte-for-byte unchanged and no emergency number is copied to a topic or warning that does not already state it.
- [ ] For `t-strab` and `t-child`, confirm that any existing emergency-number wording remains only in its original canonical context.
- [ ] Confirm that OTC/home-care and prescription boundaries remain exactly as in the canonical `zh-Hant` pages.
- [ ] Confirm that any future myth-card text retains the quoted false belief and its negation in the same clause.
- [ ] Resolve the KK clarification noted for the `t-steroid` myth-list fragment before any clinical copy is changed.
- [ ] Keep this file as an internal draft; no source topic, translation, audio script, emergency page, homepage banner, or site-version edit is authorized by this batch.

> 呢個只係公開衛生教育，不能代替註冊醫生；所有資料以本站繁體中文版為準（eyesinfo.org），即以繁體中文為準。
