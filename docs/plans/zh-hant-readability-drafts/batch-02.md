# zh-Hant readability drafts — batch 02/8

**Status:** Internal draft for KK clinical approval only; not live copy.

**Scope:** `d10`, `t-allergy`, `t-vegf`, `t-chalazion`, `t-myopia`, `t-cataract`, `t-warm`, `t-demodex`, `t-dry`, read from `src/data/topics.ts`.

**Canonical:** Traditional Chinese remains authoritative. This file contains proposals only; no source topic, translation, audio script, emergency page, or site-version edit is included.

## Review rules applied

- These are readability proposals only: split dense paragraphs, use clearer Hong Kong public phrasing, and flag jargon for KK. They do not change diagnoses, treatment scope, citations, care levels, or study limitations.
- Emergency wording is not rewritten. No new emergency number or new emergency instruction is proposed. Where the canonical page says `立即急症室` or `急症室`, that wording stays unchanged; any emergency wording already present in a canonical topic must remain exactly as written.
- OTC/home-care and registered-doctor-prescribed boundaries stay exactly aligned with the canonical `zh-Hant` text. Lubricating tears and warm-compress/lid hygiene remain symptom-relieving or common home-care options; prescription anti-inflammatory drops, steroids, punctal plugs, laser, clinic procedures, and surgery remain doctor-led decisions.
- Abbreviations, symbols, study names, and internal phrasing are flagged rather than silently deleted. If an abbreviation or symbol is expanded, the original meaning, units, and study limitation must remain.
- If myth-card copy is later derived from these passages, a quoted false belief and its negation must stay in the same clause; never emit a bare medical label.
- No EN, JA, zh-Hans, audio script, homepage banner, `/urgent`, or `CONTENT_VERSION` change is included in this batch.

---

## d10 — 翼狀胬肉

### Dense paragraph:「是甚麼」

**Proposal:** split the definition, associated factors, and visual effect into three short paragraphs. Keep the existing scope and treatment boundaries.

**Proposed wording:**

1. 結膜組織向角膜生長，多見於鼻側。
2. 與長期紫外線、風沙及戶外工作有關。
3. 較大者可造成散光，甚至遮蓋瞳孔。

### Other readability edits

- Split the key-point about UV protection from the key-point about surgery; keep `不是賣產品` and `不作診所比較` with their respective statements.
- Keep `紅腫時用潤滑劑` separate from `是否短暫使用抗炎藥水由醫生決定`, so the lubricant is not presented as a prescription anti-inflammatory treatment.
- Split the surgery bullet into the doctor-discussion part and the recurrence-uncertainty part. Keep `復發機會因人而異，不能保證不再長` in the same clause as the uncertainty.

### Jargon / notation flags

- `翼狀胬肉`: retain the condition name, with a first-use plain-language gloss such as `眼白上的三角形肉膜` if KK wants one.
- `結膜移植`: flag for explanation in the detailed procedure topic rather than adding a new procedure description here.
- `紫外線`: use clearer public phrasing such as `長時間曬太陽或紫外線曝露`, without turning the education into a product recommendation.

**Safety check for KK:** the canonical topic has no emergency block in the reviewed text. This draft proposes no emergency instruction or emergency number, and leaves the lubricant, anti-inflammatory-drop, and surgery boundaries unchanged.

---

## t-allergy — 過敏性結膜炎的處理原則

### Dense opening paragraph

**Proposal:** split classification, scope, and prescription/off-label requirements into three paragraphs.

**Proposed wording:**

1. 過敏性結膜炎包括季節性／常年性、春季卡他性結膜炎（VKC）及異位性角結膜炎（AKC）。
2. 本頁只說明醫生或會討論的藥物類別及已知風險，並非推介購買任何藥劑製品。
3. 處方藥物須憑註冊醫生處方；標籤外使用須知情同意。

### Dense steroid paragraph

**Proposal:** separate the drug class, literature statement, Hong Kong prescribing practice, and the prohibition on self-continuation.

**Proposed wording:**

1. 糖皮質激素類眼藥水／眼藥膏屬處方藥物。
2. 文獻報告急性炎症或可於一至兩日內紓緩；病情較重時療程由醫生決定。
3. 香港醫生習慣按病情選用不同強度製劑，並監察眼壓及晶體。
4. 病人不可自行續藥或購買「大力眼藥水」。

Keep the existing risk list and warning as separate items. Do not turn the literature statement into a guarantee for an individual.

### Other readability edits

- Split the ciclosporin paragraph into drug class, expected onset, and the link explaining registration/label distinctions.
- Split the tacrolimus paragraph into local registration context, off-label eyelid use, the prohibition on using it as eye drops, and the links to risk/red-flag topics.
- Keep `不可自行延長類固醇眼藥水` and its follow-up warning in the same clause as the risk explanation.

### Jargon / notation flags

- `VKC` / `AKC`: use the full Chinese names at first mention, then the abbreviations.
- `糖皮質激素`, `標籤外`, `環孢素`, and `他克莫司`: retain the registered class/name terminology; KK should confirm any preferred first-use gloss rather than adding a product recommendation.
- `大力眼藥水`: keep the quoted phrase and the same-clause negation `不可自行續藥或購買` so a myth card cannot emit a bare label.

**Safety check for KK:** prescription drugs and off-label use remain registered-doctor decisions. This draft does not add an emergency instruction or emergency number; the canonical topic’s care scope is unchanged.

---

## t-vegf — 玻璃體內注射（抗血管內皮生長因子）

### Dense opening paragraph

**Proposal:** split the drug-class/indication statement, the specialist decision, and the non-sales/non-guarantee scope.

**Proposed wording:**

1. 抗血管內皮生長因子藥物可經玻璃體內注射，用於部分黃斑新生血管或黃斑水腫（包括濕性年齡相關性黃斑病變、糖尿病黃斑水腫、視網膜靜脈阻塞等）。
2. 是否適合、選用哪一種已註冊製品、注射次數及間隔，必須由眼科專科醫生按眼底檢查及光學相干斷層掃描決定。
3. 本段不是售賣或推介任何針劑，亦不能保證視力改善。

### Notation and table readability

- Replace the symbolic sentence `海外核准 ≠ 香港已註冊或可供你使用` with: `海外核准不等於香港已註冊，也不等於可供你使用。`
- Keep the INN table, but split the long `brolucizumab` education cell from the red-flag cross-reference. Any move must preserve the existing warning wording and care level; do not duplicate or shorten it.
- Keep `本頁不比較哪一 INN「最好」，亦不是診所成功率` with its negation intact. If KK wants plainer wording, use `國際非專利名` at first mention rather than leaving readers to decode `INN`.

### Dense PCV paragraph

**Proposal:** split disease/imaging context, the EVEREST II study, and the individual doctor decision.

**Proposed wording:**

1. PCV 在東亞／華人濕性黃斑病變更常見，常需靛青綠血管造影（ICGA）等協助分辨，不是自行對號。
2. 亞洲多中心 EVEREST II 隨機試驗（JAMA Ophthalmol 2020）在有症狀黃斑 PCV，比較 ranibizumab 單用與 ranibizumab 合併維替泊芬光動力療法（vPDT）：24 個月組合組視力改善及息肉消退比例較高，注射針數中位數較少。
3. 以上屬該試驗約數，不是你的個人預後，亦不是比較商品或本站診所成功率。是否注射、用哪一本港註冊 INN、是否合併光動力，由專科決定。

### Dense DME paragraph

**Proposal:** split the class comparison, trial examples, VIEW limitation, and doctor decision.

**Proposed wording:**

1. 中心凹受累糖尿病黃斑水腫（DME）時，抗 VEGF 類別相對傳統單靠激光，在合適個案可有更好視力結果。
2. 大型試驗例子包括：VIVID-DME／VISTA-DME（Korobelnik 等）中的 aflibercept，以及比較多種抗 VEGF 的 Protocol T（Wells 等，DRCR）。
3. 數字是公開試驗結果，不是個人預後或品牌比較。VIEW 試驗討論濕性年齡相關性黃斑病變給藥策略，不是 DME 主證據。
4. 具體用哪一 INN、間隔，只可由醫生按本港註冊與檢查決定。

### Other readability edits

- Keep the procedure as an ordered list and retain the link to the day-of-procedure topic. Do not turn the educational steps into self-injection instructions.
- Split the risk table from the following caution bullets only if KK prefers; retain the heading that these are literature estimates, not clinic statistics.
- Preserve the existing warning and the distinction between `立即急症室`, `急症室`, and same-day dilated assessment exactly.

### Jargon / notation flags

- `VEGF`, `INN`, `PCV`, `ICGA`, `vPDT`, `DME`, `DRCR`, and `光學相干斷層掃描`: use first-use Chinese explanations or links to the detailed topics; do not remove study qualifiers.
- `≠`, `公營／私家`, and `本站診所成功率`: replace dense notation/internal phrasing with plain sentences where KK approves; retain the non-comparison and non-prognosis limitations.

**Safety check for KK:** injections, registered products, treatment intervals, laser/photodynamic combinations, and follow-up remain specialist decisions. The canonical warning already uses `立即急症室`/`急症室`; this draft adds no emergency number and does not rewrite that warning.

---

## t-chalazion — 霰粒腫切開刮除術

### Dense opening and procedure lead-ins

**Proposal:** separate the doctor decision/home-care statement from the link and the explicit prohibition on self-treatment.

**Proposed wording:**

1. 是否需要手術，須檢查後決定：許多霰粒腫經熱敷、瞼緣清潔數週可縮小。
2. 不是一出現硬粒就要切。若醫生建議切開刮除，知情同意時或會說明以下步驟。
3. 下文是知情同意要點，不是叫人自行切開或擠壓；是否手術、如何做，只可由面診決定。

### Dense post-operative paragraph

**Proposal:** split written instructions, common recovery, activity restrictions, and children/self-treatment caution without changing the canonical care level.

**Proposed wording:**

1. 術後護理一律跟主診書面指示；下列只是常見教育約數：按指示用眼膏。
2. 一至兩天腫及滲血水常見，或可間斷冷敷；避免揉眼、游泳、眼妝約一週，以主診為準。
3. 傷口安靜後是否恢復熱敷按摩，跟指示。兒童需家長協助，勿自行擠壓。

### Other readability edits

- Keep `持續熱敷及瞼緣衛生` as common home care; keep steroid injection and antibiotic options as separate doctor-decision bullets with their existing risks and qualifiers.
- The risk list can be grouped into common recovery effects and less common complications only if KK approves; do not change the frequency qualifiers.
- Keep `不是每一個復發硬粒都自動送檢` in the same clause as the pathology-check explanation.

### Jargon / notation flags

- `結膜面切口`, `肉芽腫`, `囊壁`, `病灶內類固醇注射`, and `病理檢查`: flag for first-use plain-language explanations or links to the detailed procedure topic, rather than adding procedural instructions here.
- `復發率因人及瞼板腺功能而異`: retain the uncertainty; do not turn it into a guaranteed recurrence rate or personal prognosis.

**Safety check for KK:** warm compress and lid hygiene remain common home care; incision/curettage, steroid injection, antibiotics, and pathology assessment remain doctor-led. The canonical warning already states `致電 999／急症室`; leave that warning and the matching key point unchanged, and do not copy that number instruction into any other topic.

---

## t-myopia — 兒童近視：醫生或會討論的方向

### Dense opening paragraph

**Proposal:** split the purpose, non-promotion/non-cure scope, and prescription/fitting requirements.

**Proposed wording:**

1. 本段整理公開研究及香港臨床常討論的類別，方便家長與眼科專科醫生溝通。
2. 不是推介購買任何藥水、鏡片或儀器，亦不能保證減慢度數，更不是治癒近視。
3. 任何藥物須憑處方；角膜塑型及隱形眼鏡須合資格人士驗配。

### Outdoor-activity paragraph

**Proposal:** split the association, practical Hong Kong phrasing, and the limitation of the outdoor-time tool.

**Proposed wording:**

1. 戶外自然光同減慢近視出現有關；樹蔭、走廊、行路返學都算，唔使追求好猛嘅太陽。
2. 每日大約幾耐，由學校或醫生按年齡同生活講，唔好當自己開光度處方。
3. 戶外時間工具頁是公共衞生約數記錄，不是個人減度進度報告。

### Dense Hong Kong children study paragraph

**Proposal:** split the study design/results, observational lifestyle findings, and interpretation limits.

**Proposed wording:**

1. 香港兒童眼科研究（Hong Kong Children Eye Study）重複橫斷面數據（JAMA Network Open 2023）：6–8 歲兒童近視盛行率在 2015–2019 約維持 23.5–24.9%，2020（限制期間）升至約 28.8%，2021（限制放寬後）約 36.2%。
2. 同期戶外時間較疫情前減少，近距離／螢幕時間增加；較年幼及較低收入家庭兒童在疫情期間風險較高（該研究觀察）。
3. 這些是研究數字，不是你的孩子個人機率，亦不是品牌比較。限制放寬後生活習慣未完全回到疫情前——支持繼續重視戶外與近距離衛生，不是保證減慢度數。

### Low-concentration atropine and LAMP

**Proposal:** split mechanism/doctor decision, the study description, side effects, and the table’s scope.

**Proposed wording:**

1. 低濃度阿托品屬毒蕈鹼受體拮抗劑；濃度、是否使用及何時停藥必須由醫生決定。
2. 家長不可自行稀釋或購買來路不明製劑。
3. 香港中文大學主導的 LAMP 研究比較了 0.05%、0.025%、0.01% 與安慰劑，屬重要本地文獻，但不能直接套用為個人處方。
4. 可能出現的副作用包括畏光、近距輕微模糊、停藥後反彈（較高濃度較明顯）、偶發過敏性結膜炎；日間或需變色／抗紫外線鏡。
5. 本表只引第一年已發表文獻數字；其後年份另有報告；是否續用由醫生決定。以上不是比較哪一個濃度「最好」，亦不是跨品牌／跨療法抑制率排行榜。

Keep `停藥後可能反彈` attached to the side-effect statement; do not turn the table into a personal prediction or a concentration ranking.

### Dense LAMP2 paragraph

**Proposal:** split population/design, two-year results, interpretation, and the registered-doctor decision.

**Proposed wording:**

1. 同一港人團隊的 LAMP2 隨機試驗（JAMA 2023）：4–9 歲、散瞳後尚未達近視標準的兒童，夜間點低濃度阿托品兩年。
2. 兩年累積近視發生率：0.05% 組約 28.4%、0.01% 組約 45.9%、安慰劑組約 53.0%；快速近視移位比例亦以 0.05% 組較低。0.01% 與安慰劑在該終點無顯著差異。
3. 數字是該試驗結果，不是個人處方、不是比較哪一濃度「最好」、亦不是跨品牌排行。
4. 濃度、是否使用、何時停藥只可由註冊醫生按檢查決定；家長不可自行稀釋或購買來路不明製劑。畏光等副作用見上段。

### Optical methods

**Proposal:** split the mechanisms from fitting/regulatory limits; keep the existing bullets for OK lenses, defocus designs, and red-light devices.

Keep `不能當「不用覆診」或保證減慢度數` and `本站不把它寫成「新興有效療法」` with their negations in the same clause. Do not add brand comparisons, shop prices, or unverified effectiveness percentages.

### Jargon / notation flags

- `LAMP`, `LAMP2`, `等效球鏡`, `D`, `mm`, `OK 鏡`, `離焦`, and `棘阿米巴`: add first-use explanations or links where KK approves; retain all units, study populations, and limitations.
- `戶外時間工具頁` and `本站`: use plain public phrasing if desired, but do not turn a tool record into a personal progress report.

**Safety check for KK:** atropine and all optical devices remain individual prescription/fitting decisions. The canonical warning uses `急症室` for the existing red flags; this draft adds no emergency number and leaves the same-day dilated-assessment wording unchanged.

---

## t-cataract — 超聲波乳化與人工晶體

### Dense myth/timing paragraphs

**Proposal:** split the old belief and its negation, the factors discussed at examination, and the timing/risk caveats. Keep the false belief and its negation in the same clause.

**Proposed wording:**

1. 公開教育裡，「白內障要等熟透／全矇才做手術」多屬舊印象，並不是現今超乳時代的通用規則。
2. 較常見的討論方向是：白內障是否已影響閱讀、駕駛、夜間眩光、工作或跌倒風險；是否妨礙監察糖尿眼／黃斑等眼底病；以及晶體增厚是否加重窄房角風險。
3. 由眼科專科醫生面診後決定；本頁不寫「人人必須即做」或「人人必須再等」。
4. 過熟、極硬核或韌帶不穩時，手術難度與部分併發風險可上升（教育概念，不是你的個人機率）。
5. 「等太熟」並不一定更安全；反之，視力仍夠用、生活無阻時，也不等於必須立刻手術。是否做、何時做，不是廣告時程表。

### Dense FLACS trial item

**Proposal:** split the long ordered-list item into four blocks: FLACS overview; FACT; FEMCAT; and the shared limitations. Do not turn this readability pass into a procedure recommendation.

**Proposed structure and wording:**

1. 飛秒激光輔助白內障手術（FLACS）屬另一選擇：可用激光輔助撕囊、劈核或製作切口等步驟，其後多數仍須超乳吸走核。不是人人需要。
2. FACT（Day 等，Ophthalmology 2020）為隨機非劣效試驗；正規結果及限制保留，待 KK 確認下文標示的歧義後再潤色。
3. FEMCAT（Schweitzer 等，Lancet 2020）為多中心隨機試驗：未達優效，且成本效益不支持常規全面採用。
4. 以上為命名試驗結果——不是你的個人預後，亦不是任何診所或儀器品牌比較，更不能當「更安全／一定更好」的廣告。

**KK clarification needed:** the canonical FACT sentence `主要視力結局相對傳統超乳未顯示臨床優勢可把飛秒寫成「標準升級」` is grammatically/clinically ambiguous. This draft does not silently insert `不能`, change the trial conclusion, or rewrite the sentence; KK should confirm the intended meaning before any source edit.

### Other readability edits

- Split the long post-operative recovery paragraph into procedure time/home, visual recovery, and the existing non-guarantee statement.
- Keep the intraocular-lens table as classes only; add first-use glosses for `Toric` and `EDOF` if KK wants them, without introducing product names or brand comparisons.
- Split the risk introduction from the risk table, retaining the statement that the bibliography does not map every percentage and that the figures cannot predict an individual or represent a clinic success rate.
- Split the later-posterior-capsule paragraph into mechanism, study estimates/limitations, and the explanation that this is neither regeneration nor surgical failure.

**Proposed later-capsule wording:**

1. 人工晶體仍留在原來的囊袋裡。數年後囊袋上皮細胞增生，令後囊變混（後囊混濁，俗稱後發性白內障）。
2. 系統回顧匯總約一年一成、三年約二成、五年約三成（Schaumberg 等，1998；多為需 Nd:YAG／切開的定義）；近年大型登記亦可見類似隨時間上升（RCOphth NOD Report 9）。
3. 這不是你的個人機率，因晶體物料、手術與追蹤定義而異。這不是晶體再生，也不是手術「失敗」。

### Jargon / notation flags

- `超乳`, `核硬度`, `韌帶不穩`, `黏彈劑`, `連續環形撕囊`, `FLACS`, `FACT`, `FEMCAT`, `Toric`, `EDOF`, `Nd:YAG`, and `RCOphth NOD Report 9`: flag for first-use explanations or detailed-topic links; do not remove study limitations or turn the overview into procedural instructions.
- Keep all surgery, laser, steroid, antibiotic, and IOL-class decisions with the registered doctor; no brand names or personal prognosis are added.

**Safety check for KK:** the canonical warnings use `立即急症室` and `急症室`; leave them and the same-day dilated-assessment instruction unchanged. This draft adds no emergency number and does not alter the existing care levels.

---

## t-warm — 眼瞼熱敷及按摩

### Repeated lead-in paragraphs

**Proposal:** split the principle, home-care context, and scope into short paragraphs. KK may choose whether to merge the repeated lead-ins, but should retain every safety qualifier.

**Proposed wording:**

1. 熱敷令積滯油脂較易軟化，是瞼板腺功能障礙常用嘅家居護理方向。
2. 熱敷同瞼緣清潔係醫生成日會講嘅家居護理方向；溫度、分鐘同按法要因人而異，跟面診指示。
3. 以下只解釋原理，不是售賣眼罩或清潔劑，亦不是你的治療方案；唔好跟網頁自己開療程。

### Safety list and repeated post-operative sentence

**Proposal:** keep the three existing bullets separate: temperature/sensitivity caution; unsafe methods to avoid; and post-operative timing/link. The last bullet repeats the post-operative timing sentence, so KK should choose one canonical sentence rather than silently deleting a safety instruction.

Keep `暖唔好燙；痛就停`, the caution for children/older people/reduced sensation, and the prohibition on the listed unsafe methods unchanged in meaning.

### Jargon / notation flags

- `積滯油脂`, `瞼板腺功能障礙`, `瞼緣清潔`, and `霰粒腫術後`: use clearer Hong Kong public phrasing or a link where KK approves, without adding a treatment schedule.
- `眼罩或清潔劑`: retain the non-sales scope; do not introduce a product or brand.

**Safety check for KK:** warm compress and lid cleaning remain common home care, with temperature, duration, method, and post-operative timing following professional instructions. The canonical warning says to stop warm compress and seek care for the listed red flags; this draft leaves it unchanged and adds no emergency number or new care route.

---

## t-demodex — 蠕形蟎相關瞼緣炎

### Dense opening paragraph

**Proposal:** split mite location/sign, life cycle, and the non-promotion scope.

**Proposed wording:**

1. 蠕形蟎可見於睫毛毛囊及瞼板腺。
2. 睫毛根部袖套狀碎屑（collarettes）是臨床上常提及的體徵；是否過多及如何處理須由醫生檢查後決定。
3. 生命週期約兩週，任何方案通常需持續數週。本段不推介特定殺蟎藥劑製品。

### Home-care list

**Proposal:** keep the three bullets separate, with the tea-tree-oil safety sentence in its own bullet.

**Proposed wording:**

1. 按醫生指導作眼瞼清潔及溫熱敷。
2. 含茶樹油成分的清潔用品濃度須合適；高濃度茶樹油不可直接塗黏膜。
3. 診所程序（例如眼瞼清創）是否需要由醫生評估。

This keeps non-drug home care distinct from clinic procedures and does not over-restrict the canonical home-care scope.

### Dense medication list

**Proposal:** split registration/off-label context, oral prescription options, and the steroid limitation.

**Proposed wording:**

1. 海外或有專為蠕形蟎瞼緣炎註冊的處方滴眼液；該類製品未必已在香港註冊。
2. 未註冊製品不得在港售賣或作為本港治療推介，市民不應自行進口。本頁不列商品名。
3. 口服抗生素或抗寄生蟲藥如使用，屬處方藥物，部分為標籤外用途，孕婦等情況可能禁用。
4. 短期類固醇只處理炎症，並非殺蟎。

Keep `並非殺蟎` in the same clause as the steroid statement so a myth card cannot emit a bare steroid or treatment label.

### Jargon / notation flags

- `collarettes`, `蠕形蟎`, `瞼板腺`, `標籤外`, and `殺蟎`: add first-use plain-language explanations or links where KK approves; do not introduce a specific product name.
- `茶樹油` is an ingredient/class reference in the canonical text; retain the concentration and mucosal-safety warning rather than turning it into a product recommendation.

**Safety check for KK:** doctor-guided cleaning/warm compress remain home care; prescription drops, oral antibiotics/antiparasitic drugs, steroids, and clinic procedures remain registered-doctor decisions. The reviewed canonical topic has no emergency block; this draft adds no emergency instruction or emergency number.

---

## t-dry — 乾眼症分類與處理梯階

### Dense classification and cycle paragraph

**Proposal:** split classification, the inflammatory/tear-film cycle, and the non-shopping-list scope. KK should confirm the plain-language equivalent of the mechanism before any source edit.

**Proposed wording:**

1. 按 TFOS DEWS II，蒸發過強型佔大多數，主因瞼板腺功能障礙；水液不足型較少（包括乾燥綜合症／修格蘭氏綜合症）；臨床最多見是混合型。
2. 高滲透壓、炎症因子及基質金屬蛋白酶、杯狀細胞及上皮損傷之間形成循環，淚膜因而更不穩。
3. 本梯階是國際共識架構，不是購買清單。

The current arrow chain `高滲透壓 → 炎症因子及基質金屬蛋白酶 → 杯狀細胞及上皮損傷 → 淚膜更不穩` should not be silently simplified into a different mechanism; the wording above is only a readability proposal for KK review.

### Test table notation

**Proposal:** retain the table and thresholds, but expand symbols at first use if KK approves. These are notation-only proposals; KK must verify units and diagnostic meaning before any source edit.

| Current notation | Readability proposal |
| --- | --- |
| `≥10 秒` | `10 秒或以上` |
| `≤5 秒` | `5 秒或以下` |
| `≥10 mm／5 分鐘` | `5 分鐘量得 10 mm或以上` |
| `<5 mm` | `低於 5 mm` |
| `≤308 mOsm/L` | `約 308 mOsm/L或以下` |
| `MMP-9` | `基質金屬蛋白酶-9（MMP-9）快速檢測` |

Keep `TBUT／NITBUT`, `Schirmer I（無麻醉）`, and the doctor-interpretation column. A positive MMP-9 result remains a prompt for clinical interpretation, not an automatic medication decision.

### Dense lubricant/reassessment paragraph

**Proposal:** split the lubricant’s role, when reassessment is needed, and the non-diagnosis caveat.

**Proposed wording:**

1. 人工淚液／潤眼液主要減輕乾澀與間歇模糊，通常不能根治瞼板腺功能障礙或乾燥綜合症。
2. 若只頻密點水樣潤滑而效果有限，醫生或會重新評估瞼板腺功能、眼表炎症、劑型及是否有其他眼疾。
3. 「滴極都冇用」本身不是診斷；需要檢查淚膜、瞼緣與眼表後，才談下一步。

Keep the following four bullets as separate reassessment considerations; do not turn them into a self-diagnosis checklist.

### Treatment-ladder readability

**Proposal:** split the long ladder into home/lubricant care, the DREAM evidence, prescription anti-inflammatory treatment, clinic procedures, severe-disease options, and special contact lenses.

- Keep `無防腐劑人工淚液` as a symptom-relieving lubricant and `熱敷` / `減少螢幕` / `加濕` as home-care or symptom-relieving options; do not over-restrict them by labelling every option prescription-only.
- Keep prescription anti-inflammatory drops (including the canonical ciclosporin class example) and short-term steroids under registered-doctor prescription and eye-pressure monitoring.
- Keep punctal plugs, intense pulsed light/thermal pulsation, autologous serum, and scleral lenses as individual doctor/fitting decisions with their existing qualifications.
- For DREAM, retain `未顯示主要徵狀結局的優效`, `因人而異`, and the non-advertising/non-brand-comparison limitations.

### Jargon / notation flags

- `TFOS DEWS II`, `瞼板腺功能障礙`, `TBUT`, `NITBUT`, `Schirmer I`, `mOsm/L`, `MMP-9`, `HP-Guar`, `omega-3`/`n-3`, `DREAM`, and `IPL`: use first-use Chinese explanations or links where KK approves; retain all thresholds and study limitations.
- `本梯階是國際共識架構，不是購買清單` and `本頁不列商品名`: keep these scope statements rather than replacing them with a product list.

**Safety check for KK:** the canonical warning lists red flags but does not state an emergency number in the reviewed text. Leave that warning unchanged; this draft adds no emergency number and does not convert it into a different care route.

---

## KK approval checklist for this batch

- [ ] Approve or reject each proposed paragraph split individually.
- [ ] Confirm that every jargon expansion, notation change, and paragraph rewrite preserves the canonical meaning, units, care level, and study limitations.
- [ ] Resolve the ambiguous FACT sentence in `t-cataract` before any clinical copy is changed.
- [ ] Confirm that emergency instructions remain byte-for-byte unchanged and no emergency number is copied to a topic that does not already state it.
- [ ] Confirm that OTC/home-care and prescription boundaries remain exactly as in the canonical `zh-Hant` pages.
- [ ] Confirm that any future myth-card text retains the quoted false belief and its negation in the same clause.
- [ ] Keep this file as an internal draft; no source topic, translation, audio script, emergency page, or site-version edit is authorized by this batch.

> 呢個只係公開衛生教育，不能代替註冊醫生；所有資料以本站繁體中文版為準（eyesinfo.org），即以繁體中文為準。
