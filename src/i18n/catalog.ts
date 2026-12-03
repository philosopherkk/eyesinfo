import type { Locale } from "./locale";
import type { CategoryId } from "@/data/topics";
import type { ToolId } from "@/data/tools";

type L<T> = Record<Locale, T>;

export const CAT_ORDER: CategoryId[] = ["lens", "lid", "glaucoma", "retina", "surface"];

export const TOOL_TEXT: L<Record<ToolId, { title: string; blurb: string; canto: string }>> = {
  "zh-Hant": {
    amsler: { title: "阿姆斯勒方格", blurb: "教育工具 · 自我察覺中央視力", canto: "遮一眼望中央" },
    iol: { title: "晶體視力示意", blurb: "單焦目標度數與多焦光暈", canto: "睇遠睇近差幾多" },
    iolOptics: {
      title: "人工晶體3D光學教學",
      blurb: "近軸光線、眼軸與散光矯正示意（不是臨床度數計算器）",
      canto: "3D 睇光線點聚焦",
    },
    map: { title: "眼圖", blurb: "教育工具 · 自我察覺解剖部位", canto: "撳眼圖就明" },
    procedures: {
      title: "手術教學示意",
      blurb: "白內障、視網膜脫離、注射、霰粒腫與五項雷射示意（不是檢查）",
      canto: "手術示意，唔係手術指引",
    },
    drops: { title: "滴藥水步驟", blurb: "教育工具 · 步驟練習（非診斷）", canto: "跟住步驟滴" },
    ask: { title: "問醫生清單", blurb: "教育工具 · 面診前自我準備", canto: "問清楚先好決定" },
    tunnel: { title: "青光眼視野示意", blurb: "輕度至末期視野缺損示意（不是檢查）", canto: "揀階段睇下" },
    haze: { title: "白內障日夜示意", blurb: "顏色變淡、霧、車燈眩光", canto: "夜晚開車矇唔矇" },
    floaters: { title: "飛蚊與簾幕", blurb: "會飄的飛蚊 vs 唔郁的簾幕", canto: "有簾幕去急症；新飛蚊同日散瞳眼底（不是只散瞳便足夠）" },
    halo: { title: "夜間光暈比較", blurb: "單焦、延伸景深、三焦點示意", canto: "唔係術後保證" },
    warm: { title: "熱敷計時", blurb: "示意計時，跟醫生指示", canto: "熱敷跟時間" },
    visit: { title: "一次眼科檢查", blurb: "散瞳後唔好自己開車", canto: "去診所會做咩" },
    outdoor: { title: "兒童戶外時間", blurb: "戶外日光時間記錄（公共衞生約數）", canto: "出街睇日光" },
    rx: { title: "眼鏡度數解讀", blurb: "球鏡、柱鏡、軸、老花加度", canto: "張紙寫緊咩" },
    palStairs: {
      title: "漸進鏡落樓梯示意",
      blurb: "遠視／近視、近用區放大模糊與稜鏡效應（不是檢查）",
      canto: "落樓梯點解矇同怪",
    },
    "shallow-ac": {
      title: "淺前房與閉角機制",
      blurb: "沿用眼圖眼球模型，示意原發性閉角多種機制：瞳孔阻滯、晶體增厚／前移、淺前房（不是自我檢查）",
      canto: "點解會突然劇痛虹視",
    },
    "tear-film": {
      title: "淚膜三層與乾眼機制",
      blurb: "脂質／水液／黏液缺損對蒸發、破裂時間與炎症的示意（不是檢查）",
      canto: "揀狀態睇淚膜點散",
    },
    "spectacle-image": {
      title: "鏡片所見畫面示意",
      blurb: "用格線看近視眼鏡的桶狀變形與遠視眼鏡的枕狀變形（不是檢查）",
      canto: "拖一拖，睇直線點彎",
    },
    "tissue-sections": {
      title: "組織切面",
      blurb: "角膜、晶狀體、黃斑、視神經頭的活體切面，可改看水腫、瘢痕、白內障、黃斑前膜、全層裂孔、濕性與乾性老年黃斑退化、青光眼凹陷。教育示意，不是檢查。",
      canto: "細胞畫大了先讀到",
    },
    "human-eyeball": {
      title: "立體眼球",
      blurb: "巨觀、組織與分子尺度的立體眼球。瞳孔、看遠至看近，以及飛蚊、白內障、視網膜脫離、黃斑前膜、黃斑裂孔的階段名稱。教育示意，不是檢查。此立體工具適合在電腦使用。",
      canto: "立體示意，不是檢查",
    },
  },
  "zh-Hans": {
    amsler: { title: "阿姆斯勒方格", blurb: "教育工具 · 自我察觉中央视力", canto: "遮一眼望中央" },
    iol: { title: "晶体视力示意", blurb: "单焦目标度数与多焦光晕", canto: "看远看近差多少" },
    iolOptics: {
      title: "人工晶体3D光学教学",
      blurb: "近轴光线、眼轴与散光矫正示意（不是临床度数计算器）",
      canto: "3D 看光线如何聚焦",
    },
    map: { title: "眼图", blurb: "教育工具 · 自我察觉解剖部位", canto: "点眼图就明白" },
    procedures: {
      title: "手术教学示意",
      blurb: "白内障、视网膜脱离、注射、霰粒肿与五项雷射示意（不是检查）",
      canto: "手术示意，不是手术指引",
    },
    drops: { title: "滴药水步骤", blurb: "教育工具 · 步骤练习（非诊断）", canto: "跟着步骤滴" },
    ask: { title: "问医生清单", blurb: "教育工具 · 面诊前自我准备", canto: "问清楚再决定" },
    tunnel: { title: "青光眼视野示意", blurb: "轻度至末期视野缺损示意（不是检查）", canto: "选阶段看看" },
    haze: { title: "白内障日夜示意", blurb: "颜色变淡、雾、车灯眩光", canto: "夜晚开车糊不糊" },
    floaters: { title: "飞蚊与帘幕", blurb: "会飘的飞蚊 vs 不动的帘幕", canto: "有帘幕去急诊；新飞蚊当日散瞳眼底（不是只散瞳便足够）" },
    halo: { title: "夜间光晕比较", blurb: "单焦、延伸景深、三焦点示意", canto: "不是术后保证" },
    warm: { title: "热敷计时", blurb: "示意计时，跟医生指示", canto: "热敷跟时间" },
    visit: { title: "一次眼科检查", blurb: "散瞳后不要自己开车", canto: "去诊所会做什么" },
    outdoor: { title: "儿童户外时间", blurb: "户外日光时间记录（公共卫生约数）", canto: "出门看日光" },
    rx: { title: "眼镜度数解读", blurb: "球镜、柱镜、轴、老花加光", canto: "那张纸写什么" },
    palStairs: {
      title: "渐进镜落楼梯示意",
      blurb: "远视／近视、近用区放大模糊与棱镜效应（不是检查）",
      canto: "落楼梯为何模糊又怪",
    },
    "shallow-ac": {
      title: "浅前房与闭角机制",
      blurb: "沿用眼图眼球模型，示意原发性闭角多种机制：瞳孔阻滞、晶体增厚／前移、浅前房（不是自我检查）",
      canto: "为何会突然剧痛虹视",
    },
    "tear-film": {
      title: "泪膜三层与干眼机制",
      blurb: "脂质／水液／黏液缺损对蒸发、破裂时间与炎症的示意（不是检查）",
      canto: "选状态看泪膜如何散开",
    },
    "spectacle-image": {
      title: "镜片所见画面示意",
      blurb: "用格线看近视眼镜的桶状变形与远视眼镜的枕状变形（不是检查）",
      canto: "拖一拖，看直线怎样弯",
    },
    "tissue-sections": {
      title: "组织切面",
      blurb: "角膜、晶状体、黄斑、视神经头的活体切面，可改看水肿、瘢痕、白内障、黄斑前膜、全层裂孔、湿性与干性老年黄斑变性、青光眼凹陷。教育示意，不是检查。",
      canto: "细胞画大了才读得到",
    },
    "human-eyeball": {
      title: "立体眼球",
      blurb: "宏观、组织与分子尺度的立体眼球。瞳孔、看远至看近，以及飞蚊、白内障、视网膜脱离、黄斑前膜、黄斑裂孔的阶段名称。教育示意，不是检查。此立体工具适合在电脑使用。",
      canto: "立体示意，不是检查",
    },
  },
  en: {
    amsler: { title: "Amsler grid", blurb: "Education tool · self-awareness of central vision", canto: "Cover one eye · centre" },
    iol: { title: "Lens vision demo", blurb: "Monofocal target and multifocal halos", canto: "Far vs near" },
    iolOptics: {
      title: "IOL 3D optics studio",
      blurb: "Paraxial rays, axial length and toric correction (not a clinical power calculator)",
      canto: "See how rays focus in 3D",
    },
    map: { title: "Eye map", blurb: "Education tool · self-awareness of eye parts", canto: "Tap the diagram" },
    procedures: {
      title: "Procedure teaching illustration",
      blurb: "Cataract, retinal detachment, injection, chalazion, and five laser illustrations (not a test)",
      canto: "Illustration, not an operative guide",
    },
    drops: { title: "Drop technique", blurb: "Education tool · practice steps (not diagnosis)", canto: "Follow the steps" },
    ask: { title: "Questions for your doctor", blurb: "Education tool · prepare for your visit", canto: "Ask before you decide" },
    tunnel: { title: "Glaucoma visual-field illustration", blurb: "Mild to end-stage field loss (not a test)", canto: "Pick a stage" },
    haze: { title: "Cataract day and night", blurb: "Fade, haze, headlight glare", canto: "Night driving blur" },
    floaters: { title: "Floaters vs curtain", blurb: "Drifting specks vs a fixed shadow", canto: "Curtain → A&E; new floaters → same-day dilated exam (dilation alone is not enough)" },
    halo: { title: "Night halo comparison", blurb: "Monofocal, EDOF, trifocal demo", canto: "Not a surgical promise" },
    warm: { title: "Warm compress timer", blurb: "A timer for illustration — follow your doctor", canto: "Time the compress" },
    visit: { title: "A clinic visit", blurb: "Do not drive yourself after dilation", canto: "What happens at the visit" },
    outdoor: { title: "Children’s outdoor time", blurb: "Outdoor daylight log (public-health round number)", canto: "Go out in daylight" },
    rx: { title: "Reading a glasses prescription", blurb: "Sph, Cyl, Axis, Add", canto: "What the slip means" },
    palStairs: {
      title: "Progressive lenses · going downstairs",
      blurb: "Hyperope / myope near-zone magnification, blur and prism (not a test)",
      canto: "Why stairs look wrong",
    },
    "shallow-ac": {
      title: "Shallow AC and angle-closure mechanism",
      blurb: "Uses the Eye-map globe to teach several primary angle-closure mechanisms: pupil block, thicker/forward lens, shallow chamber (not a self-check)",
      canto: "Why sudden pain and halos",
    },
    "tear-film": {
      title: "Tear film layers and dry-eye mechanism",
      blurb: "Illustration of lipid / aqueous / mucin deficiency on evaporation, break-up time and inflammation (not a test)",
      canto: "Pick a state · watch the film break",
    },
    "spectacle-image": {
      title: "What the lens shows",
      blurb: "See barrel distortion with myopia glasses and pincushion distortion with hyperopia glasses on a grid (not a test)",
      canto: "Drag · watch straight lines bend",
    },
    "tissue-sections": {
      title: "Tissue sections",
      blurb: "Living sections of the cornea, lens, macula and optic nerve head, including edema, scar, cataract, epiretinal membrane, full-thickness hole, wet and dry AMD, and glaucomatous cupping. Education only, not an examination.",
      canto: "Cells enlarged so the layers read",
    },
    "human-eyeball": {
      title: "3D eyeball",
      blurb: "A macro, tissue and molecular eyeball. Pupil, far to near, and stage names for floaters, cataract, retinal detachment, epiretinal membrane and macular hole. Education illustration, not an examination. This 3D tool is meant for a computer.",
      canto: "A 3D illustration, not an examination",
    },
  },
  ja: {
    amsler: { title: "アムスラーチャート", blurb: "教育ツール · 中心視力の自己観察", canto: "片眼隠し中央を見る" },
    iol: { title: "眼内レンズの見え方", blurb: "単焦点の目標度数と多焦点ハロー", canto: "遠くと近く" },
    iolOptics: {
      title: "眼内レンズ3D光学スタジオ",
      blurb: "近軸光線・眼軸・乱視矯正の図示（臨床用の度数計算機ではない）",
      canto: "3Dで光線の焦点を見る",
    },
    map: { title: "眼の図", blurb: "教育ツール · 部位の自己理解", canto: "図をタップ" },
    procedures: {
      title: "手術の示意図",
      blurb: "白内障・網膜剥離・注射・霰粒腫と五つのレーザー示意（検査ではない）",
      canto: "図示であり、手術の手順ではない",
    },
    drops: { title: "点眼の手順", blurb: "教育ツール · 手順練習（診断ではない）", canto: "手順どおりに" },
    ask: { title: "医師に聞くリスト", blurb: "教育ツール · 受診前の自己準備", canto: "決める前に確認" },
    tunnel: { title: "緑内障の視野の図示", blurb: "軽度から末期までの視野欠損（検査ではない）", canto: "段階を選ぶ" },
    haze: { title: "白内障の昼と夜", blurb: "色あせ、かすみ、対向車の眩しさ", canto: "夜の運転" },
    floaters: { title: "飛蚊とカーテン", blurb: "動く飛蚊と動かない影", canto: "カーテンは救急；新しい飛蚊は同日の散瞳眼底（散瞳だけでは足りない）" },
    halo: { title: "夜間ハロー比較", blurb: "単焦点・EDOF・3焦点の図示", canto: "術後保証ではない" },
    warm: { title: "温罨法タイマー", blurb: "示意の計時。医師の指示に従う", canto: "時間を計る" },
    visit: { title: "眼科受診の流れ", blurb: "散瞳後は自分で運転しない", canto: "診察で何をするか" },
    outdoor: { title: "子どもの屋外時間", blurb: "屋外日光の記録（公衆衛生の目安）", canto: "外の光を" },
    rx: { title: "眼鏡処方箋の読み方", blurb: "Sph・Cyl・Axis・Add", canto: "用紙の意味" },
    palStairs: {
      title: "累進レンズ · 下り階段の図示",
      blurb: "遠視／近視・近用部の拡大・ぼけ・プリズム（検査ではない）",
      canto: "下りでおかしく見える理由",
    },
    "shallow-ac": {
      title: "浅い前房と閉塞隅角の機序",
      blurb: "眼の図と同じ眼球モデルで原発閉塞隅角の複数機序を図示：瞳孔ブロック・水晶体肥厚／前方移動・浅い前房（自己検査ではない）",
      canto: "なぜ突然の激痛と虹視か",
    },
    "tear-film": {
      title: "涙液三層とドライアイの機序",
      blurb: "脂質／水／ムチン不足が蒸発・破壊時間・炎症に与える影響の図示（検査ではない）",
      canto: "状態を選んで破壊を見る",
    },
    "spectacle-image": {
      title: "レンズの見え方図示",
      blurb: "格子で、近視眼鏡の樽型ゆがみと遠視眼鏡の糸巻き型ゆがみを見る（検査ではない）",
      canto: "動かして直線の曲がりを見る",
    },
    "tissue-sections": {
      title: "組織断面",
      blurb: "角膜・水晶体・黄斑・視神経乳頭の生体断面。浮腫、瘢痕、白内障、網膜前膜、全層円孔、滲出型・萎縮型加齢黄斑変性、緑内障性陥凹に切り替えられます。教育用の示意であり、検査ではない。",
      canto: "細胞を大きく描いて層を読む",
    },
    "human-eyeball": {
      title: "立体眼球",
      blurb: "巨視・組織・分子の立体眼球。瞳孔、遠くから近く、飛蚊・白内障・網膜剥離・網膜前膜・黄斑円孔の段階名。教育用の示意であり、検査ではない。この立体ツールはパソコンでの利用に向いています。",
      canto: "立体の示意であり、検査ではない",
    },
  },
};

export const LEGAL_I18N: L<{
  short: string;
  topicFooter: string;
  umao: string;
  ppo: string;
  mchk: string;
  privacy: string;
  notSubstitute: string;
  noServices: string;
  disclosure: string;
  funding: string;
  correction: string;
}> = {
  "zh-Hant": {
    short: "",
    topicFooter: "",
    umao: "",
    ppo: "",
    mchk: "",
    privacy: "",
    notSubstitute: "",
    noServices: "",
    disclosure: "",
    funding: "",
    correction: "",
  },
  "zh-Hans": {
    short: "",
    topicFooter: "",
    umao: "",
    ppo: "",
    mchk: "",
    privacy: "",
    notSubstitute: "",
    noServices: "",
    disclosure: "",
    funding: "",
    correction: "",
  },
  en: {
    short:
      "This page is public education. It cannot replace an in-person consultation with a registered ophthalmologist and is not a diagnosis. It does not offer booking, sales or referral. Organic conditions affecting sight and endocrine disease (including diabetes) must be assessed by a registered doctor; an ophthalmologist when needed. Prescription medicines require a doctor’s prescription.",
    topicFooter:
      "This is general medical information, not a diagnosis, and cannot replace an in-person consultation with a registered ophthalmologist, refraction, or a dilated fundus exam. It is not advice to use any medicine or undergo any procedure. Medicines (including off-label use), laser or surgery must be decided by a registered doctor after examination, according to indications and Hong Kong registration. Figures from the literature are published averages, not any clinic’s results. This site does not book, prescribe or refer. Do not change treatment on your own.",
    umao:
      "Under section 3 of the Undesirable Medical Advertisements Ordinance (Cap. 231), a person must not publish or cause to be published an advertisement likely to lead to the use of any medicine, surgical appliance or treatment for treating or preventing a disease specified in the Schedule. The Schedule includes any organic condition affecting sight (advertising is permitted only for locally applied eye preparations to relieve symptoms) and endocrine disease (including diabetes). This education website only covers recognising symptoms, when to seek care, and classes of options a doctor may discuss. It does not promote a named product and does not promise effect, cure or preservation of sight.",
    ppo:
      "Under the Pharmacy and Poisons Ordinance (Cap. 138) and related regulations, a pharmaceutical product generally must be registered with the Pharmacy and Poisons Board before it may be sold, offered for sale or distributed. Prescription medicines (including most eye drops, ointments and all intravitreal injections) must not be self-purchased. Import or use of an unregistered product by an individual patient may be governed by other legal arrangements. Promoting a treatment is also regulated by Cap. 231 and the Medical Council Code. Approval by an overseas regulator does not mean the product is registered or available in Hong Kong.",
    mchk:
      "This education site does not carry clinic addresses, phone numbers, fees or booking routes, and does not link to any practice website. Authors/reviewers are identified only by name, specialist register field and qualifications. There are no outcome promises, comparisons with other doctors, patient testimonials, or words such as “cure / most effective”.",
    privacy:
      "This app may store type size, appearance (light / dark / system), saved topics, Amsler notes and outdoor time in localStorage on this device. Nothing is uploaded to a server. No name or ID is required. Clearing the site data in the browser deletes it. Adding to the Home Screen is an on-device prompt, not an account.",
    notSubstitute:
      "This content cannot replace an in-person consultation with a registered ophthalmologist and is not a diagnosis. This page is not diagnostic, prescribing or surgical advice. Only doctors listed on the Medical Council specialist register in ophthalmology may use the title “ophthalmologist” (眼科專科醫生).",
    noServices:
      "This site does not offer booking, prescriptions, sales or referrals, and has no link to any practice website.",
    disclosure:
      "Publisher / operator: 護眼學堂 (eyesinfo.org). Clinical review: Dr Poon Ka Kin (registered doctor, Medical Council of Hong Kong; Specialist Register (Ophthalmology)). This education site does not provide clinic contact, booking or referral, and does not link to a practice website. This education site currently has no commercial sponsorship; if funding or conflicts of interest arise later, they will be disclosed on the legal page. Education content is shown separately from any clinic promotion; the reviewer may also practise clinically — this site does not refer.",
    funding: "This site is self-funded by Dr Poon Ka Kin.",
    correction:
      "If you find a content error, email hokusaivision@gmail.com (For content corrections/suggestions only — not for bookings, clinical advice, or referrals.). The corrections policy is this paragraph. At this stage the site does not receive medical records, bookings or individual care queries.",
  },
  ja: {
    short:
      "本ページは市民教育です。登録眼科専門医の対面診察の代わりにはならず、診断でもありません。予約・販売・紹介は行いません。視力に影響する器質的疾患および内分泌疾患（糖尿病を含む）は登録医師が個別に評価し、必要に応じて眼科専門医が扱います。処方薬は医師の処方箋が必要です。",
    topicFooter:
      "一般的な医学情報であり診断ではありません。登録眼科専門医の対面診察、検眼、散瞳眼底検査の代わりにはなりません。薬の使用や処置を勧めるものでもありません。薬剤（適応外使用を含む）、レーザー、手術は、検査・適応・香港での登録状況に基づき登録医師が決めます。文献の数字は公開研究の概数であり、診療所の成績ではありません。予約・処方・紹介はしません。自己判断で治療を変えないでください。",
    umao:
      "《不良広告（医薬）条例》（第231章）第3条により、附表の疾患の治療または予防のために医薬品・外科用具・療法を使わせるおそれのある広告を出してはなりません。附表には視力に影響する器質的状態（症状緩和のための局所点眼の広告のみ例外）および内分泌疾患（糖尿病を含む）が含まれます。本教育サイトは症状の気づき、受診の目安、医師が話し合うことのある選択肢の種類のみを扱い、特定製品を勧めず、効果・治癒・視力温存を約束しません。",
    ppo:
      "《薬剤業及び毒物条例》（第138章）等により、医薬品は販売・販売申出・流通の前に原則として薬剤業及び毒物管理局の登録が必要です。処方薬（多くの点眼・眼軟膏およびすべての硝子体内注射）は自己購入できません。未登録品の個人使用・輸入は別の法定手続の対象になり得ます。療法の宣伝は第231章および医師委員会規範でも規制されます。海外規制当局の承認は香港登録や使用可能を意味しません。",
    mchk:
      "本教育サイトに診療所住所・電話・料金・予約経路はなく、診療所サイトへのリンクもありません。執筆／確認者は氏名・専門医名簿の分野・学歴のみで示します。効果の保証、他の医師との比較、患者の体験談、「根治／最も有効」などの表現は用いません。",
    privacy:
      "文字サイズ、外観（ライト／ダーク／システム）、保存した解説、アムスラー自己記録、屋外時間は、この端末のlocalStorageに保存されます。サーバーへは上げません。氏名や身分証は求めません。ブラウザのサイトデータを消すと削除されます。ホーム画面追加は端末上の案内であり、アカウントではありません。",
    notSubstitute:
      "内容は登録眼科専門医の対面診察の代わりにはならず、診断でもありません。診断・処方・手術の助言ではありません。医師委員会の眼科専門医名簿に載る者だけが「眼科専科医」を名乗れます。",
    noServices: "予約・処方・販売・紹介は行わず、診療所サイトへもリンクしません。",
    disclosure:
      "発行／運営：護眼學堂（eyesinfo.org）。臨床確認：潘家健医師（香港医師委員会登録医師；専門医名簿（眼科））。本教育サイトは診療所の連絡・予約・紹介を行わず、診療所サイトにもリンクしません。現時点で商業スポンサーはありません；今後の資金提供や利益関係があれば法令頁で開示します。教育内容は診療所宣伝と分けて示します；確認者は臨床も行うことがあり、紹介はしません。",
    funding: "本サイトは潘家健医師の自己資金で運営しています。",
    correction:
      "内容の誤りを見つけた場合は hokusaivision@gmail.com へ（内容の訂正／提案のみ。予約・診療相談・紹介は扱いません）。訂正方針はこの段落です。現段階では本サイト経由で病歴・予約・個別の診療照会は受け付けません。",
  },
};
