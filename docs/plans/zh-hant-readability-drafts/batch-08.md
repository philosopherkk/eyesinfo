# zh-Hant readability drafts — batch 08/8

**Status:** Internal draft for KK clinical approval only; not live copy.

**Scope:** `t-mlt`, `t-elt-migs`, and `t-pal-stairs` from `src/data/extra-topics.ts`; `t-ivt-day`, `t-chalazion-day`, `t-barrier-laser`, `t-yag-cap`, and `t-cataract-day` from `src/data/procedure-day-topics.ts`. Both source files were read-only.

**Canonical:** Traditional Chinese remains authoritative. This file contains proposals only; no source topic, translation, audio script, emergency page, homepage banner, or site-version edit is included.

## Review rules applied

- These are readability proposals only: split dense paragraphs, use clearer Hong Kong public phrasing, and flag jargon for KK. They do not change diagnoses, treatment scope, citations, care levels, or study limitations.
- Emergency wording is not rewritten. No new emergency number or emergency instruction is proposed. Where the canonical page says `立即急症室`, `急症室`, or a same-day assessment route, that wording and care level stay unchanged. Emergency-number parity is strict: an existing number instruction remains only in its exact canonical context and is not copied to another topic, warning, key point, frame caption, or red-flag list. Any later teaching-page red-flag link should point back to `/urgent`; this batch does not edit that page or the homepage banner.
- OTC/home-care and registered-doctor-prescribed boundaries stay exactly aligned with the canonical `zh-Hant` text. Warm compress and lid hygiene remain common home care where the canonical page says so; prescription anti-inflammatory drops, steroids, punctal plugs, laser, clinic procedures, and surgery remain doctor-led decisions. This draft does not broaden or narrow that boundary.
- Abbreviations, symbols, study names, and internal phrasing are flagged rather than silently deleted. If an abbreviation or symbol is expanded, the original meaning, units, and study limitation must remain. Internal jargon/notation such as `≠本站Exact` must not be carried into public copy; KK must confirm any plain-language replacement.
- If myth-card copy is later derived from these passages, a quoted false belief and its negation must stay in the same clause; never emit a bare medical label. The proposed examples below keep the quote and its correction together.
- No EN, JA, zh-Hans, audio script, homepage banner, `/urgent`, or `CONTENT_VERSION` change is included in this batch.

---

## t-mlt — 微脈衝激光小梁成形術（MLT）

### Dense definition and mechanism paragraphs

**Proposal:** split the first paragraph into the procedure definition, pulse-delivery concept, treatment goal and irreversibility, and the registered-specialist decision. Split the second paragraph into the NICE and AAO educational descriptions and the explicit limitation that these are mechanism descriptions, not personal prognoses, brand comparisons, or efficacy guarantees.

**Proposed wording for the first paragraph:**

1. 微脈衝激光小梁成形術（micropulse laser trabeculoplasty, MLT）是一種把激光能量送到小梁網的教育類別。
2. 概念上，能量以極短脈衝送出，脈衝之間留一段「關」的時間，讓組織冷卻；這是閾下／微脈衝傳遞，而不是連續燒灼式熱損傷。
3. 目標仍是討論降低眼壓，以減慢開角型青光眼或高眼壓症的視神經惡化；已失去的視野不能還原。
4. 是否適合、用哪一種激光、打多少範圍，只可由眼科專科醫生按房角、眼壓、視野與視神經檢查決定。

**Proposed wording for the literature paragraph:**

1. 英國 NICE 臨床知識摘要（公開教育）把 MLT 寫成較新的小梁激光技術：反覆極短脈衝把能量送到小梁網，脈衝之間組織可冷卻，因而對組織損傷較少。
2. 美國眼科醫學會公開教育亦把 MLT 列為較新的小梁成形方式之一，概念是以微脈衝（短開長關）減少連續燒灼式熱損傷。
3. 以上都是機制描述，不是你的個人預後、不是品牌比較、不是療效保證。

### SLT comparison and evidence scope

**Proposal:** split the comparison paragraph into the shared target, the different energy-delivery methods, and the scope of the LiGHT and Montesano evidence. Keep the table as an educational comparison, not a ranking. Do not transfer SLT trial numbers to MLT.

**Proposed wording:**

1. MLT 與選擇性激光小梁成形術（SLT）同屬「小梁激光」家族：都作用於小梁網，用來討論開角／高眼壓的降眼壓路徑。
2. 分別在能量怎麼送：SLT 以選擇性脈衝作用於含色素的小梁細胞；MLT 以微脈衝／閾下方式分段送能。相關，但不是同一種激光傳遞。
3. 青光眼總論已寫 LiGHT 隨機試驗（Gazzard 等，Lancet 2019）支持把 SLT 作為適合個案的一線選擇之一；後續六年視野進展分析（Montesano 等）亦見一線 SLT 組平均視野惡化較慢。
4. 那些數字屬於 SLT 的公開試驗／分析，不是 MLT 的數字，不是你的個人預後，亦不是「MLT 比 SLT 更好」。本頁不比較優劣。

### Myth-card structure and jargon

Keep every myth-table row as a quoted false belief plus its correction in the same row/clause, especially:

- `「微脈衝一定比 SLT 好／較安全」`：同屬小梁激光、傳遞方式不同。沒有本頁可引用的命名試驗證明人人較優；不是品牌比較。
- `「LiGHT 的數字就是我做 MLT 的機會」`：LiGHT 討論的是 SLT。數字不是個人風險，亦不能套到另一種傳遞方式。
- `「做完激光就不用再覆、不用藥水」`：激光後仍可能需要藥水或再處理；眼壓、視野、視神經仍要長期監察。
- `「激光可以根治青光眼、還原視野」`：已失去的視野不能還原。處理目標是減慢惡化，不是治癒。

Flag `micropulse laser trabeculoplasty`, `trabecular meshwork`, `閾下`, `選擇性激光小梁成形術`, `LiGHT`, `Montesano`, `OCT`, and `視野` for first-use explanations or links where KK approves. Flag symbolic shorthand in tables rather than turning it into a bare treatment or outcome label.

### Emergency parity

Preserve the canonical key point and warning in their existing contexts; do not harmonise them or copy the number into the routine paragraph or final note:

- Key point: `視野簾幕、突然視力下降或劇痛兼視力急降：立即急症室（無法前往：999）。`
- Warning: `視野簾幕、大片缺損或突然視力下降、突然失明：立即急症室。無法自行前往：致電 999。眼球劇痛兼頭痛嘔吐、虹視、視力急降：立即急症室（須排除急性閉角）。不要等候普通門診，亦不要自行點散瞳藥。`

Keep `新閃光或飛蚊明顯增多但無簾幕、無突然失明：盡快（最好當日）散瞳眼底——見急症頁。` separate from the immediate route.

**Safety check for KK:** the reviewed topic does not contain `isAcuteEmergency: true`; it already states the emergency number only in the key point and warning quoted above. This draft adds none and preserves every canonical immediate and same-day route. Laser selection, medication, and further treatment remain registered-doctor decisions; no brand, purchase, booking, referral, or outcome guarantee is added.

---

## t-elt-migs — 準分子激光小梁造口（ELT）與小梁支架類 MIGS

### Dense opening and ELT paragraphs

**Proposal:** split the opening into the patient question, the two concepts being compared, and the non-commercial/non-prognostic scope. Split the ELT paragraph into the mechanism, the Durr review's limitations, and the personal-risk limitation.

**Proposed wording for the opening:**

1. 病人常問：激光在小梁網「開幾個口」，和放一枚小梁旁路裝置，概念上差在哪裡？
2. 本頁只做機制教育，比較準分子激光小梁造口（excimer laser trabeculostomy, ELT）與微創青光眼手術（MIGS）裡的小梁支架類——即經前房小梁旁路裝置。
3. 本頁不是產品頁，不列商品名，不比較邊樣較好，亦不是個人預後或療效保證。

**Proposed wording for ELT:**

1. ELT 屬激光小梁造口類：經前房，用準分子激光在小梁網及 Schlemm 管內壁造多個通道，讓房水走傳統流出路徑。
2. 公開綜述（Durr 等，Eye and Vision 2020）把 ELT 寫成以準分子激光造通道、不留下植入物的微創路徑之一，並指出該批研究常缺對照與沖洗後眼壓等限制。
3. 那是文獻機制與限制的教育，不是你的個人風險，不是品牌比較，不是療效保證。

### MIGS paragraph and comparison after the table

**Proposal:** split the MIGS paragraph into the implanted-bypass concept, the possible combined cataract discussion, and the specialist decision. Split the paragraph after the table into the distinction from traditional filtering surgery/drainage devices and the irreversible-vision-loss limitation.

**Proposed wording for MIGS:**

1. 小梁支架類 MIGS 的概念，是經前房放入小梁旁路裝置，在前房與 Schlemm 管之間造一條持續的旁路，裝置留在眼內。
2. 同樣作用於傳統小梁／Schlemm 流出，但方法是「植入旁路」而不是「激光造口」。
3. 部分情況會與白內障手術一併討論——常見於同時有晶體混濁、醫生認為一次麻醉處理兩件事值得權衡時。
4. 是否合併、用哪一類裝置，只可由專科按檢查決定。本頁不列商品名。

**Proposed wording after the table:**

1. 兩類都不是傳統過濾性手術（例如小梁切除類）或房水引流裝置；那些路徑的適應、風險與術後護理差很遠，見青光眼總論的手術教育。
2. 目標仍是降低眼壓以減慢惡化，不能還原已失去的視野。

### Myth-card structure and jargon

Keep every myth-table row's quoted false belief and correction together:

- `「有支架就一定比激光造口好」`：造口與植入旁路是不同機制。本頁不排名，亦沒有人人適用的「較好」。
- `「做了就不用再點藥水、不用再覆」`：術後仍可能需要藥水或再處理；長期監察不能省。
- `「這是品牌／產品比較頁」`：只用類別語言。不列商品名，不推介購買或轉介。
- `「微創等於沒有風險、可以還原視野」`：任何眼內路徑都有風險，由醫生解釋。已失去的視野不能還原。

Flag `excimer laser trabeculostomy`, `Schlemm 管`, `MIGS`, `經前房小梁旁路裝置`, `傳統過濾性手術`, `房水引流裝置`, and `Durr` for first-use explanations or links where KK approves. Keep the non-ranking and non-product statements attached to any extracted comparison.

### Emergency parity

Preserve these canonical contexts without adding a number to the same-day, routine, risk, frame, or final-note text:

- Key point: `視野簾幕、突然視力下降或劇痛兼視力急降：立即急症室（無法前往：999）。`
- Warning: `視野簾幕、大片缺損或突然視力下降、突然失明：立即急症室。無法自行前往：致電 999。眼球劇痛兼頭痛嘔吐、虹視、視力急降：立即急症室（須排除急性閉角）。術後突然劇痛、視力急降或眼紅明顯惡化：同樣按急症處理，不要自行判斷「正常刺激」。`

Keep `沒有上述紅旗、只是比較機制：屬常規教育，跟專科覆診節奏。詳見急症頁。` unchanged as the routine route.

**Safety check for KK:** the reviewed topic does not contain `isAcuteEmergency: true`; it already states the emergency number only in the key point and warning quoted above. This draft adds none. Laser, implanted devices, combined cataract surgery, medication, and further treatment remain specialist decisions; no product, purchase, booking, referral, or efficacy guarantee is added.

---

## t-pal-stairs — 遠視與漸進鏡：落樓梯

### Dense opening and lens-structure paragraphs

**Proposal:** split the opening into the PAL context, gaze/head-position issue, add-power formula, and hyperopic convex-lens effect. Keep the existing lens-structure list as separate scanning items, including the near-myopia qualification.

**Proposed wording for the opening:**

1. 遠視患者配戴漸進多焦點鏡片（Progressive Addition Lenses, PAL）時，上下樓梯（尤其落樓梯）的主要光學問題，源於視線可能穿過鏡片下方的近用區或過渡區。
2. 若只向下望、不調整頭位，視線常穿過近用區或過渡區；這個區域的加入度最高。
3. 對遠視而言該區是更強的凸透鏡：近用度數＝遠用度數＋老花加入度（ADD），凸透鏡效應被放大。

Keep the structure items for the distance zone, intermediate corridor, near zone, and peripheral aberration zones. Retain: `近視時近用仍可能是凹透鏡，只是加入度較高。` Do not turn the list into a self-fitting assessment.

**Proposal:** split the paragraph about looking down at stairs into the viewing habit, the approximate stair distance versus the near-zone design distance, and the consequence of not changing head position. Retain all distances and units exactly; KK should confirm any later unit-style harmonisation.

**Proposed wording:**

1. 當您平視前方時用上方遠用區，沒問題。
2. 但落樓梯時，眼睛自然往下看腳下的階梯，距離通常約 1–2 公尺，遠超過近用設計的 40 cm 左右。
3. 若頭位不調，視線就常穿過下方近用區或過渡區。

### Three optical problems and the study paragraph

**Proposal:** keep the three ordered items, but split each into mechanism and practical effect. Preserve the near-myopia comparison and its qualification rather than deleting it. Split the community study into population, adjusted odds result, stair-related falls, mechanism, and non-personal limitation.

**Proposed wording for the three items:**

1. 放大效應（Magnification）：凸透鏡會放大影像。近用區加入度更高，對遠視而言階梯看起來比實際更大、更近；大腦收到錯誤的距離線索，容易誤判階梯高度與距離。
2. 模糊（Blur / Defocus）：近用區是為近距離（約 30–40 cm）設計的焦距。階梯距離較遠，光線無法正確聚焦在視網膜上，影像變模糊，邊緣不清楚，難以精準判斷踏點。
3. 稜鏡效應（Prismatic Effect）：視線離開光學中心向下看時，鏡片會產生誘導稜鏡。對凸透鏡（遠視）而言，向下看會產生基底向上（base-up）的稜鏡，讓物體看起來比實際位置更低。階梯既被放大又顯得位置偏低，兩種線索互相衝突，深度感知嚴重失準。（對比：近視患者是凹透鏡，效應相反，但放大問題較輕。）

**Proposed wording for the study paragraph:**

1. 這些效應在落樓梯時特別重要，因為需要精準判斷每階的高度與邊緣。上樓梯相對較輕（視線較平），但若頭位不對仍會受影響。
2. 一項社區居住長者（約 63–90 歲）研究指出：多焦點鏡片（含雙光、三光或漸進）配戴者相對非多焦配戴者，任何跌倒的調整後勝算比約 2.29（95% CI 1.06–4.92），樓梯相關跌倒亦較多。
3. 這是群體相對風險，不是個人預後，亦不是品牌比較。主要機制與下方視野模糊與空間扭曲有關。

**Proposal:** keep the swim-effect sentence as a separate short paragraph: `周邊像差還會帶來「游動感」（swim effect）：頭部或身體移動時，地板或階梯邊緣好像在晃，進一步干擾平衡。` Do not turn it into a guarantee or a diagnosis.

### Practical notes and myth-card safety

**Proposal:** split the long adaptation bullet into adaptation, safe stair habits, and the approximate two-week review trigger. Keep the fitting-height, frame-slip, and pantoscopic-tilt examples as things the original fitting service may check, not as a new service instruction or a diagnosis.

**Proposed wording:**

1. 視線習慣：微微低頭（下巴微收），讓眼睛透過鏡片上方遠用區看階梯，而不是只把眼睛往下找。初期需要刻意練習。
2. 安全：上下樓梯宜扶扶手、放慢速度、保持良好照明。不要急。
3. 適應因人而異，常需數日至數週。若約兩週後階梯位置仍嚴重失真、頭暈或影響安全，請回原配鏡處檢查。
4. 配鏡處或會查看：配戴高度（fitting height）、鏡框是否下滑或前傾角（pantoscopic tilt）、處方與鏡片設計等。

Keep `這些問題是漸進鏡片的光學本質，不是「配錯了」才發生。` and `正確的配戴高度、鏡框調整與視線習慣或有幫助；是否適合、如何調整，由原配鏡處評估。` together so the negation is not lost. Keep `只供教學示意，不是視力檢查或配鏡評估。` attached to the diagram description.

Flag `PAL`, `ADD`, `Magnification`, `Blur / Defocus`, `Prismatic Effect`, `base-up`, `swim effect`, `fitting height`, and `pantoscopic tilt` for first-use explanations or links where KK approves. Flag the `＝` in the add-power formula; KK must confirm any plain-language replacement without dropping the formula or its hyperopic context.

### Emergency parity

The canonical topic has no emergency-number instruction and no `isAcuteEmergency: true`. Its key point instead says that persistent distortion affecting safety after about two weeks should return to the original fitting service, `不是急症室路徑`. This draft adds no emergency number, no new emergency instruction, and no emergency link; it preserves that routine fitting-review route exactly.

**Safety check for KK:** preserve the canonical optical explanations, study limitation, and fitting-review route. No home-care or prescription boundary is changed; no product, purchase, booking, referral, diagnosis, or visual-outcome guarantee is added.

---

## t-ivt-day — 抗血管內皮生長因子注射當日過程

### Dense opening and pre-injection paragraph

**Proposal:** split the opening into the drug/class and indications, the registered-specialist decision, the page's limited scope, and the INN reference. Split the pre-injection paragraph into the history/allergy/pregnancy disclosure and the prohibition on stopping medication oneself.

**Proposed wording for the opening:**

1. 抗血管內皮生長因子藥物打進玻璃體，用於部分黃斑新生血管或黃斑水腫，例如濕性年齡相關性黃斑病變、糖尿病黃斑水腫、視網膜靜脈阻塞引起的黃斑水腫、近視性脈絡膜新生血管等。
2. 是不是適合你、用哪一種已在本港註冊的製品、打多少次、隔多久再打，必須由眼科專科醫生按散瞳眼底及光學相干斷層掃描決定。
3. 本頁只說明當日你會感受到的次序。本頁不賣藥、不比較製品，亦不能保證視力改善或回復已失去的視力。
4. 國際非專利名的教育表見「玻璃體內注射（抗血管內皮生長因子）」。

**Proposed wording for pre-injection disclosure:**

1. 正在服用薄血藥，或對消毒藥水、麻醉藥過敏，或已懷孕、準備懷孕：開始前告訴醫生。
2. 本頁不指示你自行停藥。

### Ordered-list readability

**Proposal:** retain the ordered procedure list and split only at existing sentence boundaries. In particular, separate the disinfection discomfort, the known-allergy exception, and the instruction not to substitute water; separate the departure, existing-drop, and driving decisions from the absence of a drop schedule.

**Proposed wording for the disinfection step:**

1. 用消毒藥水洗眼白和注射附近。多數人覺得刺、燙，這陣刺痛多數會過去。
2. 若你已知對該類消毒藥水過敏，必須事前說明，由醫生改用他指定的方法。
3. 不要自己改用清水。

**Proposed wording for the final step:**

1. 多數人當日可以離開。
2. 原有的眼藥水點不點、可否駕駛，跟當日視力同醫生指示。
3. 本頁不寫滴藥時間表。

Keep the remaining steps as separate ordered items. Do not turn the list into a self-administration guide or add a drug name, dose, or schedule.

### Risks and postoperative routes

**Proposal:** keep the risk list qualitative and split the long items at their existing clinical distinctions: expected bleeding/floaters, intraocular pressure, endophthalmitis versus sterile inflammation, lens/retinal/vascular complications, and pregnancy/cardiovascular history. Retain `這不是你的個人機率。` and the warning not to stop prescribed medication oneself.

Keep the expected, best-same-day, and immediate routes as separate blocks. Do not copy an emergency instruction into the expected-symptom paragraph or the frame captions.

### Jargon / notation flags

- `抗血管內皮生長因子`, `玻璃體`, `光學相干斷層掃描`, `國際非專利名`, `結膜下出血斑`, `眼內炎`, `無菌性眼內炎症`, `視網膜動脈阻塞`, and `動脈血栓的理論風險`: use first-use plain-language explanations or detailed-topic links where KK approves.
- Keep `不是你的個人機率`, `本頁不指示你自行停藥`, `不要自己改用清水`, and `不要自行當「正常刺激」` with their negations and warnings.
- Use INN/class terminology only; no brand, product comparison, purchase, booking, referral, or efficacy guarantee is proposed.

### Emergency parity

Preserve the canonical emergency number only in these existing contexts:

- Key point: `注射後眼痛加劇、眼紅惡化或視力急降，或簾幕／突然失明：立即急症室（無法前往：999）。`
- Postoperative warning: `立即急症室，不要等候普通門診。無法自行前往：致電 999。注射後眼痛加劇、眼紅惡化或視力急降（需排除眼內炎）。視野簾幕、大片缺損，或突然視力下降、突然失明。突然劇痛。`

Keep `盡快（最好當日）眼科評估：新出現閃光，或飛蚊明顯增多，但沒有簾幕、沒有突然失明、沒有劇痛。` separate and unchanged. The `ivt-red` frame caption retains its canonical `立即急症室` wording without adding a number.

**Safety check for KK:** the reviewed topic does not contain `isAcuteEmergency: true`; it already states the emergency number only in the key point and postoperative warning quoted above. This draft adds none and preserves every canonical route. Injection, anaesthesia, disinfection, prescribed drops, and further treatment remain registered-doctor-led; no self-stopping of blood thinners or other medication is introduced.

---

## t-chalazion-day — 霰粒腫切開刮除當日過程

### Home care, distinction, and disclosure paragraphs

**Proposal:** split the opening into common home care, the distinction between chalazion and acute stye, and the decision for incision/curettage. Split the allergy/child/self-squeezing warning into its own short paragraph. Preserve the canonical home-care scope rather than over-restricting it.

**Proposed wording:**

1. 許多霰粒腫熱敷和清潔眼瞼數週後會縮小。不是一粒硬塊就要切開。做不做由檢查決定。
2. 霰粒腫是瞼板腺堵住之後形成的硬粒，多數不太痛。麥粒腫則是急性、會痛的感染，兩者不是同一件事。
3. 家居熱敷無效、硬粒持續，醫生才會討論切開刮除。本頁講的是當日你躺下來之後的感受。
4. 本頁不教自行切開、擠壓或放膿。
5. 告訴醫生過敏史，包括麻醉藥。兒童要由家長陪同，不要自行擠壓。

### Ordered-list readability

**Proposal:** retain the ordered list and split the dense anaesthesia, approach, and aftercare items at existing sentence boundaries. Keep the antibiotic ointment and any further treatment as doctor decisions; keep the absence of a fixed home-care schedule.

**Proposed wording for the first step:**

1. 清潔眼周。先滴表面麻醉，再在眼皮做局部麻醉。針刺一下之後，該處變麻。
2. 過程中若仍感到尖銳的痛，要出聲。

**Proposed wording for the approach step:**

1. 多數由眼皮內側處理，目的之一是少在皮膚留疤。這不是外觀保證。
2. 硬粒貼近皮膚時，醫生或會改由外側處理。你通常看不見刀，也不需要記住切口怎麼走。

**Proposed wording for the aftercare step:**

1. 止血。內側的傷口多數不必縫線。醫生或會塗抗生素眼膏，並蓋眼墊數小時。是否用藥由醫生決定。
2. 霰粒腫本身多數不是細菌膿腫，不是每一個人都要吃抗生素。
3. 當日可以離開。一兩日內腫、滲一點血水較常見。不要揉眼。
4. 游泳、眼妝停多久，跟書面指示。本頁不寫固定日數當處方。
5. 傷口安靜之後可否再熱敷，亦跟指示，不要照家居熱敷頁自行決定。

Keep `本頁不寫夾子怎麼扣、切口方向、或怎樣刮除內容。那些不是病人需要跟著做的步驟。` unchanged; do not add procedural detail.

### Risks and postoperative routes

**Proposal:** split the risk list into recurrence/scarring, expected swelling/bruising, infection and rare complications, and the specific persistent-recidivism warning. Retain `不是每一個復發硬粒都自動送檢。` and the doctor's assessment boundary.

Keep the expected, same-day, and immediate routes separate. In particular, do not rewrite warm compress or lid cleaning as a substitute for assessment when the canonical red flags are present.

### Myth-card structure and jargon

Keep existing negations attached to their full claims:

- `不是一粒硬塊就要切開` stays with the home-care and specialist-assessment explanation.
- `兩者不是同一件事` stays with the chalazion-versus-acute-stye distinction.
- `不是每一個人都要吃抗生素` stays with the doctor-decided ointment step.
- `這不是外觀保證` stays with the internal-versus-external approach.
- `不是每一個復發硬粒都自動送檢` stays with the persistent-recidivism warning.

Flag `瞼板腺`, `霰粒腫`, `麥粒腫`, `表面麻醉`, `局部麻醉`, `內側／外側處理`, `抗生素眼膏`, `肉芽`, and `惡性腫瘤` for first-use explanations or links where KK approves. Use no brand or product name.

### Emergency parity

Preserve every canonical number instruction in its original context; do not merge or harmonise the key-point and warning variants:

- Key point: `突然劇痛或視力急降：立即急症室（無法前往：999）——不要當成普通瘀腫。`
- Key point: `眼瞼紅腫劇痛、發燒或硬粒迅速擴大：盡快同日檢查；嚴重：999／急症室。`
- Warning: `突然劇痛，或視力急降：立即急症室；無法自行前往：致電 999。不要當成普通瘀腫。霰粒腫手術很少牽涉眼球內部，但一旦出現這兩項，按真正急症處理。`
- Warning: `眼瞼紅腫劇痛、發燒、視力受影響，或硬粒迅速擴大：不要只熱敷或擠壓。情況嚴重或無法自行前往：致電 999／急症室。沒有上述嚴重情況時，盡快同日由醫生檢查。`
- Warning: `視野簾幕或突然失明：立即急症室；無法自行前往：致電 999。`

Keep the new-flashes/floaters same-day route separate and do not copy a number into it, the expected-symptom paragraph, the risk list, or the final note.

**Safety check for KK:** the reviewed topic does not contain `isAcuteEmergency: true`; it already states the emergency number only in the key points and warnings quoted above. This draft adds none and preserves every canonical route. Warm compress and lid hygiene remain common home care only within the canonical scope; incision/curettage, anaesthesia, antibiotic ointment, and further treatment remain doctor-led.

---

## t-barrier-laser — 氬激光視網膜屏障光凝當日過程

### Scope, exclusions, and selection paragraphs

**Proposal:** split the first three paragraphs into the exact eligible scope, the laser/class used, the treatments this page does not cover, and the symptom-driven specialist assessment. Keep the statement that not every hole or lattice degeneration needs laser.

**Proposed wording:**

1. 本頁只講：醫生在散瞳後，為尚未脫離的視網膜裂孔，或選定的柵狀變性，在病灶周圍做屏障光凝，讓該處慢慢結疤、減少液體走到視網膜下面。
2. 臨床上常用氬激光（argon）；醫生或會選用其他視網膜激光機。本頁不寫機型名稱。
3. 本頁不是：增生性糖尿病視網膜病變的大範圍光凝、黃斑部的激光、把已經脫離的視網膜貼回去，亦不是治療配方。
4. 不是每一個裂孔、每一片柵狀變性都要激光。有症狀、帶牽引的裂孔，與沒有症狀的萎縮孔，風險不同。做不做由散瞳檢查決定。
5. 新閃光或飛蚊明顯增多時，盡快（最好當日）眼科評估。醫生若看見適合做屏障的裂孔或變性，才會討論這項門診激光。
6. 你不需要知道能量或點的大小。那些由醫生按當日眼底決定，本頁故意不寫。

### Ordered-list readability

**Proposal:** retain the ordered list and split the dense dilation, contact-lens, laser, departure/activity, and alternative-procedure items at existing sentence boundaries. Keep activity restrictions individualized; do not invent a fixed exercise prohibition or duration.

**Proposed wording for the departure/activity step:**

1. 當日多數可以離開。視力矇，很多時是散瞳未退，不一定是激光本身。
2. 活動限制（包括運動）視裂孔位置、範圍和醫生的個別指示，不是一律禁止劇烈運動一段固定週數。本頁不寫運動時間表。

**Proposed wording for the alternative-procedure step:**

1. 若眼底已有明確脫離，或牽引不是屏障激光能處理的，醫生或會改討論其他程序（例如冷凍或手術）。
2. 那是另一項決定，不在本頁展開步驟。

Keep the remaining steps as separate ordered items. Do not add energy settings, dot counts, or a home procedure.

### Risks and emergency parity

**Proposal:** keep the risk list qualitative and split expected dilation/contact-lens effects from the non-elimination of retinal-detachment risk and rare complications. Retain `這不是消除風險。` and `已經脫離的視網膜不能靠這項激光復位。`

Preserve the canonical number instructions only in these contexts:

- Key point: `視野簾幕、大片缺損或突然失明：立即急症室（無法前往：999）。`
- Warning: `視野簾幕、大片缺損、突然視力下降或突然失明：立即急症室；無法自行前往：致電 999。`
- Warning: `突然劇痛：立即急症室；無法自行前往：致電 999。`

Keep `新出現閃光或飛蚊明顯增多，但沒有簾幕、沒有突然失明、沒有劇痛：盡快（最好當日）眼科評估。` separate and unchanged. Do not add a number to the risk list, frame captions, expected-symptom paragraph, or final note.

### Jargon / notation flags

- `屏障光凝`, `柵狀變性`, `散瞳`, `接觸鏡`, `牽引`, `萎縮孔`, `冷凍`, `增生性糖尿病視網膜病變`, and `黃斑部`: use first-use plain-language explanations or detailed-topic links where KK approves.
- Keep `不是每一個裂孔、每一片柵狀變性都要激光`, `不是一律禁止劇烈運動一段固定週數`, and `這不是消除風險。` with their negations.
- Laser and any alternative procedure remain registered-specialist decisions; no machine brand, home treatment, purchase, booking, referral, or outcome guarantee is proposed.

**Safety check for KK:** the reviewed topic does not contain `isAcuteEmergency: true`; it already states the emergency number only in the key point and two warnings quoted above. This draft adds none and preserves every canonical immediate and same-day route.

---

## t-yag-cap — 後囊切開當日

### Definition, differential, and evidence paragraphs

**Proposal:** split the first paragraph into the post-cataract definition, the fact that the IOL remains, and the need to exclude other causes. Split the floater/vitreolysis distinction, the published prevalence context, and the outpatient selection paragraph.

**Proposed wording:**

1. 這是白內障手術之後，用釹釔鋁石榴石（Nd:YAG）激光切開囊袋後面那層變混的薄膜（後囊混濁，俗稱後發性白內障）。
2. 人工晶體還在。不是白內障「再生」。並非所有再矇都要做這項激光。必須先排除黃斑、角膜或其他原因。
3. 本頁不是飛蚊症的釔鋁石榴石玻璃體溶解。該做法證據及適應症有限，見「飛蚊症與視網膜脫離風險」，不要混在這裡。
4. 後囊混濁術後數年並不少見，比例因晶體、手術和統計定義而異。已發表的匯總數字留在「超聲波乳化與人工晶體」（Schaumberg 等，1998；英國皇家眼科醫學院國家眼科數據庫報告 9）。那些是研究結果，不是你的個人機率。本頁不重抄百分比。
5. 門診激光，沒有切開眼球。你坐在裂隙燈前。做不做，視這層混濁有沒有影響你的閱讀、駕駛或生活，由眼科專科醫生決定。

### Ordered-list readability

**Proposal:** retain the ordered list and split the first step's dilation, pressure-lowering-drop decision, and lack of drug details; split the final step's departure, driving, follow-up, and drop instructions.

**Proposed wording for the first step:**

1. 核對是哪一隻眼。多數會散瞳。醫生或會先點降低眼壓的眼藥水，因為激光後眼壓可以短暫上升。
2. 點哪一種、點不點，由醫生決定。本頁不寫藥名劑量。

**Proposed wording for the final step:**

1. 當日多數可以離開。可否駕駛跟當日視力。
2. 覆診與眼藥水跟書面指示。本頁不寫滴藥時間表。

Keep the remaining steps as separate ordered items. Do not add a drug, dose, or self-treatment schedule.

### Risks and emergency parity

**Proposal:** keep the risk list qualitative and split expected pressure/floaters effects from rare inflammatory, retinal, IOL-surface, and other-cause issues. Retain `本頁不把「少見」改寫成你的機率。` and `不是人人要做第二次。`

Preserve the canonical number instructions only in these contexts:

- Key point: `簾幕、突然失明或眼痛加劇合併視力急降：立即急症室（無法前往：999）。`
- Warning: `視野簾幕、突然失明或突然劇痛：立即急症室；無法自行前往：致電 999。`
- Warning: `眼痛加劇合併視力急降：立即急症室（需排除眼內炎）；無法自行前往：致電 999。`

Keep `新閃光或大量新飛蚊，沒有簾幕、沒有突然失明、沒有劇痛：盡快（最好當日）眼科評估。` separate and unchanged. The `yag-iop` frame caption retains its canonical `新閃光要當日散瞳；簾幕或突然失明去急症室。` without adding a number.

### Jargon / notation flags and myth-card safety

- `釹釔鋁石榴石（Nd:YAG）`, `後囊混濁`, `後發性白內障`, `裂隙燈`, `接觸鏡`, `眼內炎`, `黃斑水腫`, and `玻璃體溶解`: use first-use plain-language explanations or detailed-topic links where KK approves.
- Keep `不是白內障「再生」`, `本頁不是飛蚊症的…玻璃體溶解`, `不是人人要做第二次`, and `這項激光不能治療黃斑病、角膜病或其他原因造成的視矇。` with their negations.
- If a myth card is derived, keep each quoted false belief and its correction in the same clause; never emit a bare IOL, laser, floaters, or vision label.

**Safety check for KK:** the reviewed topic does not contain `isAcuteEmergency: true`; it already states the emergency number only in the key point and two warnings quoted above. This draft adds none and preserves every canonical route. Laser, pressure-lowering drops, and any further treatment remain registered-doctor decisions; no brand, purchase, booking, referral, or visual-outcome guarantee is added.

---

## t-cataract-day — 白內障手術與人工晶體植入當日過程

### Opening, IOL classes, and recovery paragraphs

**Proposal:** split the opening into the surgical decision and life-impact factors, the IOL classes and toric add-on, the femtosecond option, recovery/target expectations, and the medication/allergy/positioning disclosure. Keep class terminology only and preserve all non-guarantee statements.

**Proposed wording:**

1. 本港最常討論的是超聲波乳化，並同時植入人工晶體。是否手術，視生活影響（閱讀、駕駛、夜間眩光、跌倒）及檢查，由眼科專科醫生決定。
2. 不是廣告，亦不是「等全熟」或「人人即做」的時間表。過熟與「現在不必做」的教育仍留在現有白內障頁。
3. 人工晶體只寫類別：單焦點、增強型單焦點、延伸景深（EDOF）、多焦點。散光矯正（toric）是可加在以上任何一類上的附加，不是另選的第五類。不寫商品名。沒有一款適合所有人。
4. 類別比較仍在「人工晶體選擇細節」；光學示意仍用現有「晶體視力示意」，本頁不改該工具。
5. 飛秒激光輔助是另一種選擇，不是人人需要。已發表試驗的教育說明留在「超聲波乳化與人工晶體」，本頁不重抄，亦不把它寫成升級。
6. 手術當日多數可以回家。視力常常要數日至數週才較穩定，不是一做完就「完全清楚」。度數目標（看遠為主，還是看近為主）在手術前討論。本頁不保證不用眼鏡。
7. 薄血藥停不停，由主診醫生與處方該藥的醫生決定。本頁不指示你自行停藥。告訴醫生過敏史、能否躺平、能否配合望燈。

### Ordered-list readability

**Proposal:** retain the ordered list and split long items at existing sentence boundaries: preoperative measurements, anaesthesia choices, the surgical field, the IOL class/add-on distinction, and postoperative medication/eye shield. Do not add a dosing schedule or procedural detail.

**Proposed wording for the preoperative-measurement step:**

1. 手術前另一次檢查會量眼軸和角膜，用來計算人工晶體度數。公式因眼睛長短而異。
2. 這一步多數不在手術當日才第一次做。

**Proposed wording for the IOL step:**

1. 混濁的晶狀體被取出，摺疊的人工晶體放入原來的囊袋並展開。
2. 你選擇的是光學類別（單焦點、增強型單焦點、延伸景深或多焦點），不是某一商品。
3. 散光矯正是可加在以上任何一類上的附加，不是另選的一類。

**Proposed wording for the medication/step-down step:**

1. 多數傷口可自行閉合，少數情況要縫一針。部分中心會在眼內用抗生素，術後再滴消炎藥。
2. 劑量與日數只跟處方。本頁不寫滴藥時間表。
3. 眼罩或護盾。多數即日回家。當日視矇常見，不要用當日的清晰度判斷最終結果。

Keep the less-common extracapsular cataract extraction paragraph as a separate class explanation; do not turn it into a recommendation.

### Risks and postoperative routes

**Proposal:** split the evidence paragraph into the absence of new percentages, the existing study references and limitations, and the risk-factor qualifiers. Keep the risk list qualitative and retain `這仍不是你的個人機率。`

Preserve the canonical number instructions only in these contexts:

- Key point without a number: `眼痛加劇、視力急降、膿樣分泌或明顯紅腫：立即急症室（需排除眼內炎）。`
- Key point with a number: `視野簾幕或突然失明：立即急症室（無法前往：999）。`
- Warning: `眼痛加劇、視力急降、膿樣分泌、明顯紅腫：不要當普通發炎。立即急症室（需排除眼內炎）；無法自行前往：致電 999。`
- Warning: `視野簾幕或突然失明：立即急症室；無法自行前往：致電 999。`
- Warning: `突然劇痛：立即急症室；無法自行前往：致電 999。`

Do not add a number to the first key point, the new-flashes/floaters same-day route, the expected-symptom paragraph, the risk list, the `cat-shield` frame caption, or the final note.

### Jargon / notation flags and myth-card safety

- `超聲波乳化`, `眼軸`, `單焦點`, `增強型單焦點`, `延伸景深（EDOF）`, `多焦點`, `散光矯正（toric）`, `飛秒激光輔助`, `囊外摘除`, `脈絡膜上腔出血`, `角膜內皮失代償`, and `無菌性的前節炎症`: use first-use plain-language explanations or detailed-topic links where KK approves.
- Keep `不是「等全熟」或「人人即做」的時間表`, `不是另選的第五類`, `不是人人需要`, `本頁不保證不用眼鏡`, `不是人人不用眼鏡`, and `不是白內障復發。` with their negations.
- If a myth card is derived, keep each quoted false belief and its correction in the same clause; never emit a bare IOL class, toric add-on, femtosecond, or vision label.
- Use IOL class terminology only; no brand, product comparison, purchase, booking, referral, or outcome guarantee is proposed.

**Safety check for KK:** the reviewed topic does not contain `isAcuteEmergency: true`; it already states the emergency number only in the key point and three warnings quoted above. This draft adds none and preserves every canonical route, including the first key point that has no number. Surgery, IOL selection, medication, and further treatment remain registered-doctor decisions; blood thinners must not be stopped by the reader oneself.

---

## KK approval checklist for this batch

- [ ] Approve or reject each proposed paragraph split individually.
- [ ] Confirm that every jargon expansion, notation change, and paragraph rewrite preserves the canonical meaning, units, care level, study names, and study limitations.
- [ ] Resolve the KK clarifications for English abbreviations and symbolic shorthand, especially `MLT`, `SLT`, `ELT`, `MIGS`, `PAL`, `ADD`, `＝`, `Nd:YAG`, `EDOF`, and `toric`, before any clinical copy is changed.
- [ ] Confirm that emergency instructions remain unchanged and that no emergency number is copied to a topic, key point, warning, frame caption, same-day list, or final note that does not already state it in that exact context.
- [ ] For `t-mlt`, `t-elt-migs`, `t-ivt-day`, `t-chalazion-day`, `t-barrier-laser`, `t-yag-cap`, and `t-cataract-day`, confirm that existing number instructions remain only in their original canonical locations.
- [ ] For `t-pal-stairs`, confirm that no emergency number or emergency route is introduced and that the approximately two-week fitting-review route remains unchanged.
- [ ] For `t-cataract-day`, confirm that the first emergency key point remains without a number while the separate curtain/sudden-blindness key point and the three warnings retain their canonical number contexts.
- [ ] Confirm that OTC/home-care and prescription boundaries remain exactly as in the canonical `zh-Hant` pages, especially warm compress/lid hygiene in `t-chalazion-day`, prescribed drops and procedures in the injection/laser/surgery topics, and no self-stopping of blood thinners.
- [ ] Confirm that any future myth-card text retains the quoted false belief and its negation in the same clause, including rows or passages containing `＝` and negated claims.
- [ ] Keep this file as an internal draft; no source topic, translation, audio script, emergency page, homepage banner, or site-version edit is authorized by this batch.

> 呢個只係公開衛生教育，不能代替註冊醫生；所有資料以本站繁體中文版為準（eyesinfo.org），即以繁體中文為準。
