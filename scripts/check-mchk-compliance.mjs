#!/usr/bin/env node
/**
 * Site-policy lint gate for eyesinfo.org education copy.
 *
 * This is a **build-time publicity / contact lint**, not Cap. 231 legal
 * certification and not Medical Council advice. It fails closed when
 * promotional guarantee language or clinic-contact patterns appear in
 * content that ships to the public SPA.
 *
 * Scans:
 *   - src/data/**
 *   - src/i18n/**
 *   - src/components/**
 *   - src/routes/**
 *   - src/data/audio-scripts/** (also fails closed on missing notices)
 *   - index.html (if present)
 *   - any *.md under src/ or content/
 *
 * Skips node_modules, dist, build artefacts.
 *
 * Matching:
 *   - Lines are normalised (NFKC, strip zero-width, collapse whitespace)
 *     before pattern match; reports still cite the original file:line.
 *   - Latin matches are case-insensitive.
 *   - Negated educational phrasing is allowed for rules marked
 *     skipNegated when a tight negation cue precedes the match
 *     (e.g. 「不能保證痊癒」「本站沒有 WhatsApp」「no testimonials」).
 *
 * Inline allowlist (use sparingly). Same line or the line above:
 *   // compliance-allow: phrase
 * Allowlist entries must **exactly** equal the matched text (case-folded).
 * `compliance-allow: 保證` does NOT exempt `保證痊癒` / `保證治癒` /
 * `根治保證` (no substring punch-through).
 *
 * Soft warnings (exit 0 still): topic objects that cite literature-style
 * rates in blocks but omit `refs`.
 *
 * Usage:
 *   npm run check:compliance
 *   node scripts/check-mchk-compliance.mjs [--root <dir>]
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { findAudio999Violations, loadCanonical999 } from "./check-999-parity.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = join(__dirname, "..");

/** @typedef {{ id: string, pattern: RegExp, label: string, skipNegated?: boolean }} BanRule */

/** Promotional / guarantee phrases (TC + SC variants). */
const BAN_RULES = /** @type {BanRule[]} */ ([
  // English
  { id: "best-doctor", pattern: /\bbest\s+doctor\b/i, label: "best doctor" },
  { id: "no1-doctor", pattern: /\bno\.?\s*1\s+doctor\b/i, label: "no.1 doctor" },
  { id: "hash1-doctor", pattern: /#\s*1\s+doctor\b/i, label: "#1 doctor" },
  { id: "number-one-doctor", pattern: /\bnumber\s+one\s+doctor\b/i, label: "number one doctor" },
  {
    id: "guaranteed-cure",
    pattern: /\bguaranteed\s+cure\b/i,
    label: "guaranteed cure",
    skipNegated: true,
  },
  { id: "100-success", pattern: /\b100\s*%\s*success\b/i, label: "100% success" },
  { id: "100-cure", pattern: /\b100\s*%\s*cure\b/i, label: "100% cure" },
  {
    id: "patient-testimonial",
    pattern: /\bpatient\s+testimonials?\b/i,
    label: "patient testimonial(s)",
    skipNegated: true,
  },
  {
    id: "testimonials",
    pattern: /\btestimonials?\b/i,
    label: "testimonial(s)",
    skipNegated: true,
  },
  { id: "special-offer", pattern: /\bspecial\s+offers?\b/i, label: "special offer" },
  { id: "discount", pattern: /\bdiscounts?\b/i, label: "discount", skipNegated: true },
  { id: "cheapest", pattern: /\bcheapest\b/i, label: "cheapest" },
  { id: "miracle-cure", pattern: /\bmiracle\s+cure\b/i, label: "miracle cure" },

  // Multi-word TC/SC publicity — longer phrases first; skipNegated for honest disclaimers
  {
    id: "保證痊癒",
    pattern: /保證痊癒|保证痊愈|保證痊愈|保证痊癒/,
    label: "保證痊癒",
    skipNegated: true,
  },
  {
    id: "保證治癒",
    pattern: /保證治癒|保证治愈|保證治愈|保证治癒/,
    label: "保證治癒",
    skipNegated: true,
  },
  {
    id: "根治保證",
    pattern: /根治保證|根治保证/,
    label: "根治保證",
    skipNegated: true,
  },
  { id: "最好醫生", pattern: /最好醫生|最好医生/, label: "最好醫生" },
  { id: "百分百", pattern: /百分百|百分之百/, label: "百分百" },
  { id: "100%成功", pattern: /100\s*%\s*成功/, label: "100%成功" },
  {
    id: "病人見證",
    pattern: /病人見證|病人见证|病人證言|病人证言/,
    label: "病人見證／證言",
    skipNegated: true,
  },
  { id: "見證", pattern: /見證|见证/, label: "見證", skipNegated: true },
  { id: "折扣", pattern: /折扣/, label: "折扣", skipNegated: true },
  { id: "特價", pattern: /特價|特价/, label: "特價", skipNegated: true },
  {
    id: "優惠",
    pattern: /(?:限時|限时)?優惠(?:價|码|碼|套餐)?|(?:特别|特別)优惠|优惠价|優惠價|特惠/,
    label: "優惠（招徠）",
    skipNegated: true,
  },
  { id: "一定好", pattern: /一定好/, label: "一定好" },
  { id: "包靚", pattern: /包靚|包靓/, label: "包靚" },

  // Simplified Chinese publicity / canvassing
  { id: "最好的医生", pattern: /最好的医生/, label: "最好的医生" },
  { id: "第一医生", pattern: /第一医生|第一醫生/, label: "第一医生／第一醫生" },
  {
    id: "患者见证",
    pattern: /患者见证|患者見證|患者证言|患者證言/,
    label: "患者见证／证言",
    skipNegated: true,
  },
  { id: "马上预约", pattern: /马上预约|立即预约诊所|立刻预约诊所/, label: "马上预约" },
  { id: "包治", pattern: /包治(?:百病)?/, label: "包治", skipNegated: true },
  {
    id: "保证见效",
    pattern: /保证见效|保證見效|保证康复|保證康復/,
    label: "保证见效／康复",
    skipNegated: true,
  },
  { id: "百分百成功", pattern: /百分百成功|百分之百成功/, label: "百分百成功" },

  // Colloquial Cantonese canvassing / guarantees
  { id: "包你好", pattern: /包你好|包你睇好|包醫好|包医好/, label: "包你好／包醫好" },
  { id: "一定醫得好", pattern: /一定醫得好|一定医得好|一定搞掂/, label: "一定醫得好／一定搞掂" },
  {
    id: "保證搞掂",
    pattern: /保證搞掂|保证搞掂|保證見效|保证见效/,
    label: "保證搞掂／見效",
    skipNegated: true,
  },
  { id: "最勁醫生", pattern: /最勁醫生|最劲医生|最勁眼科/, label: "最勁醫生" },
  { id: "即刻預約", pattern: /即刻預約|即刻预约|而家預約|而家预约/, label: "即刻預約" },
  { id: "平靚正", pattern: /平靚正|平靓正/, label: "平靚正" },

  // Japanese publicity / guarantees (保証 is distinct from 保證／保证)
  { id: "最高の医師", pattern: /最高の医師|最高の眼科医|一番の医師|一番の眼科医/, label: "最高の医師" },
  { id: "名医", pattern: /名医/, label: "名医", skipNegated: true },
  {
    id: "完治保証",
    pattern: /完治保証|保証完治|絶対に治る|必ず治ります/,
    label: "完治保証／絶対に治る",
    skipNegated: true,
  },
  {
    id: "体験談",
    pattern: /患者の体験談|体験談|口コミ/,
    label: "体験談／口コミ",
    skipNegated: true,
  },
  { id: "割引", pattern: /割引/, label: "割引", skipNegated: true },
  { id: "特価-ja", pattern: /特価/, label: "特価", skipNegated: true },
  { id: "今すぐ予約", pattern: /今すぐ予約|直ちに予約/, label: "今すぐ予約" },
  { id: "キャンペーン", pattern: /キャンペーン/, label: "キャンペーン", skipNegated: true },
  {
    id: "保証します",
    pattern: /保証します|保証いたします/,
    label: "保証します",
    skipNegated: true,
  },

  // Bare 「保證」when not clearly negated. Bare 「根治」is NOT banned.
  {
    id: "保證-bare",
    pattern: /保證|保证/,
    label: "保證（非否定）",
    skipNegated: true,
  },
  {
    id: "保証-bare",
    pattern: /保証/,
    label: "保証（非否定）",
    skipNegated: true,
  },
]);

/**
 * Drug / drop / IOL / device trade names. Education copy must use INN or class
 * only. Latin names are case-insensitive whole tokens. `t-protopic` (legacy
 * slug) is not a display brand mention.
 * @type {BanRule[]}
 */
const BRAND_RULES = [
  { id: "brand-restasis", pattern: /\bRestasis\b/i, label: "brand: Restasis" },
  { id: "brand-xiidra", pattern: /\bXiidra\b/i, label: "brand: Xiidra" },
  { id: "brand-ikervis", pattern: /\bIkervis\b/i, label: "brand: Ikervis" },
  {
    id: "brand-protopic",
    pattern: /(?<!t-)\bProtopic\b/i,
    label: "brand: Protopic",
  },
  { id: "brand-lumigan", pattern: /\bLumigan\b/i, label: "brand: Lumigan" },
  { id: "brand-xalatan", pattern: /\bXalatan\b/i, label: "brand: Xalatan" },
  { id: "brand-travatan", pattern: /\bTravatan\b/i, label: "brand: Travatan" },
  { id: "brand-cosopt", pattern: /\bCosopt\b/i, label: "brand: Cosopt" },
  { id: "brand-azopt", pattern: /\bAzopt\b/i, label: "brand: Azopt" },
  { id: "brand-alphagan", pattern: /\bAlphagan\b/i, label: "brand: Alphagan" },
  { id: "brand-timoptol", pattern: /\bTimoptol\b/i, label: "brand: Timoptol" },
  { id: "brand-ganfort", pattern: /\bGanfort\b/i, label: "brand: Ganfort" },
  { id: "brand-combigan", pattern: /\bCombigan\b/i, label: "brand: Combigan" },
  { id: "brand-saflutan", pattern: /\bSaflutan\b/i, label: "brand: Saflutan" },
  { id: "brand-taptiqom", pattern: /\bTaptiqom\b/i, label: "brand: Taptiqom" },
  { id: "brand-duotrav", pattern: /\bDuoTrav\b/i, label: "brand: DuoTrav" },
  { id: "brand-simbrinza", pattern: /\bSimbrinza\b/i, label: "brand: Simbrinza" },
  { id: "brand-systane", pattern: /\bSystane\b/i, label: "brand: Systane" },
  {
    id: "brand-refresh-tears",
    pattern: /\bRefresh\s+(?:Tears|Plus|Optive|Liquigel)\b/i,
    label: "brand: Refresh Tears/Plus/Optive",
  },
  { id: "brand-genteal", pattern: /\bGenTeal\b/i, label: "brand: GenTeal" },
  { id: "brand-hylo", pattern: /\bHylo(?:-Comod|-Gel)?\b/i, label: "brand: Hylo" },
  { id: "brand-artelac", pattern: /\bArtelac\b/i, label: "brand: Artelac" },
  { id: "brand-optive", pattern: /\bOptive\b/i, label: "brand: Optive" },
  { id: "brand-hycosan", pattern: /\bHycosan\b/i, label: "brand: Hycosan" },
  { id: "brand-thealoz", pattern: /\bThealoz\b/i, label: "brand: Thealoz" },
  { id: "brand-vismed", pattern: /\bVismed\b/i, label: "brand: Vismed" },
  {
    id: "brand-tears-naturale",
    pattern: /\bTears\s+Naturale\b/i,
    label: "brand: Tears Naturale",
  },
  { id: "brand-cravit", pattern: /\bCravit\b/i, label: "brand: Cravit" },
  { id: "brand-vigamox", pattern: /\bVigamox\b/i, label: "brand: Vigamox" },
  { id: "brand-ciloxan", pattern: /\bCiloxan\b/i, label: "brand: Ciloxan" },
  { id: "brand-tobrex", pattern: /\bTobrex\b/i, label: "brand: Tobrex" },
  { id: "brand-tobradex", pattern: /\bTobradex\b/i, label: "brand: Tobradex" },
  { id: "brand-maxitrol", pattern: /\bMaxitrol\b/i, label: "brand: Maxitrol" },
  { id: "brand-predforte", pattern: /\bPred\s*Forte\b/i, label: "brand: Pred Forte" },
  { id: "brand-lotemax", pattern: /\bLotemax\b/i, label: "brand: Lotemax" },
  { id: "brand-acular", pattern: /\bAcular\b/i, label: "brand: Acular" },
  { id: "brand-nevanac", pattern: /\bNevanac\b/i, label: "brand: Nevanac" },
  { id: "brand-patanol", pattern: /\bPatanol\b/i, label: "brand: Patanol" },
  { id: "brand-pataday", pattern: /\bPataday\b/i, label: "brand: Pataday" },
  { id: "brand-zaditen", pattern: /\bZaditen\b/i, label: "brand: Zaditen" },
  { id: "brand-lucentis", pattern: /\bLucentis\b/i, label: "brand: Lucentis" },
  { id: "brand-eylea", pattern: /\bEylea\b/i, label: "brand: Eylea" },
  { id: "brand-avastin", pattern: /\bAvastin\b/i, label: "brand: Avastin" },
  { id: "brand-vabysmo", pattern: /\bVabysmo\b/i, label: "brand: Vabysmo" },
  { id: "brand-beovu", pattern: /\bBeovu\b/i, label: "brand: Beovu" },
  { id: "brand-ozurdex", pattern: /\bOzurdex\b/i, label: "brand: Ozurdex" },
  { id: "brand-iluvien", pattern: /\bIluvien\b/i, label: "brand: Iluvien" },
  { id: "brand-jetrea", pattern: /\bJetrea\b/i, label: "brand: Jetrea" },
  { id: "brand-visudyne", pattern: /\bVisudyne\b/i, label: "brand: Visudyne" },
  { id: "brand-acuvue", pattern: /\bAcuvue\b/i, label: "brand: Acuvue" },
  { id: "brand-acrysof", pattern: /\bAcrySof\b/i, label: "brand: AcrySof" },
  { id: "brand-panoptix", pattern: /\bPanOptix\b/i, label: "brand: PanOptix" },
  { id: "brand-vivity", pattern: /\bVivity\b/i, label: "brand: Vivity" },
  { id: "brand-clareon", pattern: /\bClareon\b/i, label: "brand: Clareon" },
  { id: "brand-tecnis", pattern: /\bTecnis\b/i, label: "brand: Tecnis" },
  { id: "brand-symfony", pattern: /\bSymfony\b/i, label: "brand: Symfony" },
  { id: "brand-eyhance", pattern: /\bEyhance\b/i, label: "brand: Eyhance" },
  { id: "brand-finevision", pattern: /\bFineVision\b/i, label: "brand: FineVision" },
  { id: "brand-rayone", pattern: /\bRayOne\b/i, label: "brand: RayOne" },
  { id: "brand-visumax", pattern: /\bVisuMax\b/i, label: "brand: VisuMax" },
  { id: "brand-lensx", pattern: /\bLenSx\b/i, label: "brand: LenSx" },
  { id: "brand-catalys", pattern: /\bCatalys\b/i, label: "brand: Catalys" },
  { id: "brand-wavelight", pattern: /\bWaveLight\b/i, label: "brand: WaveLight" },
  { id: "brand-leakwei", pattern: /淚然|新淚然|亮視|舒視能/, label: "brand: 淚然／亮視／舒視能" },
];

/** Clinic contact / booking pitches. */
const CONTACT_RULES = /** @type {BanRule[]} */ ([
  {
    id: "whatsapp",
    pattern: /\bwhats\s*app\b|WhatsApp|whatsapp/i,
    label: "WhatsApp",
    skipNegated: true,
  },
  {
    id: "wechat",
    pattern: /\bwe\s*chat\b|WeChat|微信/i,
    label: "WeChat／微信",
    skipNegated: true,
  },
  {
    id: "telegram",
    pattern: /\btelegram\b|t\.me\//i,
    label: "Telegram",
    skipNegated: true,
  },
  {
    id: "wa-me",
    pattern: /(?:https?:\/\/)?(?:wa\.me|api\.whatsapp\.com)\b/i,
    label: "wa.me / api.whatsapp.com",
  },
  {
    id: "tel-href",
    pattern: /\btel:\s*[+\d]/i,
    label: "tel: href",
  },
  {
    id: "mailto-href",
    pattern: /\bmailto:\s*\S+/i,
    label: "mailto: href",
  },
  {
    id: "plus-852",
    pattern: /\+852[\s-]?\d{4}[\s-]?\d{4}\b/,
    label: "+852 phone",
  },
  {
    id: "booking-pitch",
    pattern:
      /WhatsApp\s*booking|book\s+via\s+whatsapp|即時預約|即时预约|立刻預約|立刻预约|網上預約診所|网上预约诊所/i,
    label: "booking pitch",
  },
  {
    id: "tel-label",
    pattern: /(?:電話|电话|致電|致电|查詢熱線|查询热线|聯絡電話|联络电话|Tel\.?|Phone)[:：\s]*[+\d][\d\s-]{7,}/i,
    label: "phone contact",
  },
  {
    id: "hk-mobile",
    pattern: /(?<!pmid:\s*")(?<!pmid:\s*')\b[569]\d{7}\b/,
    label: "HK mobile number",
  },
]);

const ALLOW_RE = /compliance-allow:\s*([^\n*]+)/i;

const EN_NEGATION_RE =
  /\b(?:there\s+are\s+)?(?:no|not|never|without|neither|nor)\b/i;

const JA_AFTER_NEGATION_RE =
  /^(?:[はがをにも、。\s]*)(?:でき)?(?:ません|ない)|^(?:[はがをにも、。\s]*)(?:では|じゃ)?(?:ありません|ない)|^(?:[はがをにも、。\s]*)でもない|^(?:[はがをにも、。\s]*)(?:しません|しない|ではない|とは限らない|用いません|言いません)/;

/**
 * Tight negation: a denial cue must appear in a short window immediately
 * before the match (covers 「不能保證痊癒」「不是術後保證」「不作效果保證」
 * 「本站沒有 WhatsApp」). English uses a modestly longer window so
 * “There are no … testimonials” still works. Japanese educational copy
 * usually negates *after* the noun (「保証できません」「保証ではない」
 * 「体験談…用いません」).
 * @param {string} line  (preferably already normalised)
 * @param {number} matchIndex
 * @param {number} [matchLen]
 */
export function isNegatedAt(line, matchIndex, matchLen = 0) {
  const before = line.slice(Math.max(0, matchIndex - 14), matchIndex);
  if (
    /(?:不(?:能|是|足|作|以|會|会|屬|属)?|並非|并非|沒有|没有|唔係|唔系|唔會|唔会|唔保證|唔保证|唔使|唔好|唔比較|唔比较|冇|無需|无需|無須|无须|非|無|无|勿|莫)/.test(
      before,
    )
  ) {
    return true;
  }

  const beforeEn = line.slice(Math.max(0, matchIndex - 80), matchIndex);
  if (EN_NEGATION_RE.test(beforeEn)) return true;

  const after = line.slice(matchIndex + matchLen, matchIndex + matchLen + 48);
  if (JA_AFTER_NEGATION_RE.test(after)) return true;
  if (
    /(?:ない|なし|なく|ません|ありません|ではなく|でもなく|唱えません|なりません|用いません|言いません|しません|ではない|でもない|とは限らない|書かない|行いません)/.test(
      after,
    )
  ) {
    return true;
  }
  // 体験談…用いません / 保証すること…行いません sit farther along the same disclaimer sentence.
  const afterWide = line.slice(matchIndex + matchLen, matchIndex + matchLen + 48);
  if (/(?:用いません|言いません|行いません)/.test(afterWide)) return true;

  return false;
}

/** @typedef {{ lang: string, disclaimer: RegExp, authority: RegExp }} AudioNoticeRule */

/** @type {Record<string, AudioNoticeRule>} */
export const AUDIO_NOTICE_RULES = {
  yue: {
    lang: "yue",
    disclaimer: /不能代替註冊醫生/,
    authority: /以(?:本站)?繁體中文(?:版)?為準/,
  },
  cmn: {
    lang: "cmn",
    disclaimer: /不能代替(?:註冊|注册)醫生|不能代替注册医生/,
    authority: /以(?:本站)?繁[體体]中文(?:版)?[為为]準|以(?:本站)?繁体中文(?:版)?为准/,
  },
  en: {
    lang: "en",
    disclaimer:
      /(?:cannot|can't|does not|do not|not a)\s+(?:replace|substitute(?:\s+for)?).{0,40}registered doctor|registered doctor.{0,40}(?:cannot|not a substitute)/i,
    authority:
      /Traditional Chinese.{0,80}(?:prevails|authoritative|takes precedence)|zh-Hant.{0,40}prevails|governed by the Traditional Chinese/i,
  },
  ja: {
    lang: "ja",
    disclaimer: /登録医(?:師|师)?(?:の)?(?:個別評価の)?(?:代わりにはなりません|代替にはなりません|対面(?:診察|診療)?の代わりにはなりません)|登録医(?:師|师)?に代わるものではありません/,
    authority: /繁体字中国語|繁體中文|zh-Hant/,
  },
};

const SCAN_ROOTS = ["src/data", "src/i18n", "src/components", "src/routes"];
const SCAN_EXTS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".mts", ".md", ".json", ".html"]);

/**
 * @param {string} s
 */
export function normalizeForMatch(s) {
  return s
    .normalize("NFKC")
    .replace(/[\u200B-\u200D\uFEFF\u2060]/g, "")
    .replace(/\s+/g, " ");
}

/**
 * @param {string} root
 * @returns {string[]}
 */
export function listContentFiles(root) {
  /** @type {string[]} */
  const out = [];
  for (const rel of SCAN_ROOTS) {
    walk(join(root, rel), out);
  }
  const indexHtml = join(root, "index.html");
  if (existsSync(indexHtml)) out.push(indexHtml);
  for (const extra of ["content", "src"]) {
    const base = join(root, extra);
    try {
      if (!statSync(base).isDirectory()) continue;
    } catch {
      continue;
    }
    for (const name of readdirSync(base)) {
      if (!name.endsWith(".md")) continue;
      out.push(join(base, name));
    }
  }
  return [...new Set(out)].sort();
}

/**
 * @param {string} dir
 * @param {string[]} out
 */
function walk(dir, out) {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const ent of entries) {
    const p = join(dir, ent.name);
    if (ent.isDirectory()) {
      if (ent.name === "node_modules" || ent.name === "dist" || ent.name.startsWith(".")) continue;
      walk(p, out);
      continue;
    }
    const dot = ent.name.lastIndexOf(".");
    const ext = dot >= 0 ? ent.name.slice(dot) : "";
    if (SCAN_EXTS.has(ext)) out.push(p);
  }
}

/**
 * @param {string} line
 * @param {number} lineIndex 0-based
 * @param {string[]} allLines
 */
function allowlistForLine(line, lineIndex, allLines) {
  /** @type {string[]} */
  const phrases = [];
  const collect = (s) => {
    const m = s.match(ALLOW_RE);
    if (!m) return;
    for (const part of m[1].split(",")) {
      const t = normalizeForMatch(part).trim().toLowerCase();
      if (t) phrases.push(t);
    }
  };
  collect(line);
  if (lineIndex > 0) collect(allLines[lineIndex - 1]);
  return phrases;
}

/**
 * Exact allowlist only — no substring punch-through.
 * @param {string} matched
 * @param {string[]} allows
 */
export function isExactAllowlisted(matched, allows) {
  const m = normalizeForMatch(matched).toLowerCase();
  return allows.some((a) => m === a);
}

/**
 * @param {string} filePath
 * @param {string} text
 * @param {BanRule[]} rules
 */
export function findViolationsInText(
  filePath,
  text,
  rules = [...BAN_RULES, ...CONTACT_RULES, ...BRAND_RULES],
) {
  const lines = text.split(/\r?\n/);
  /** @type {{ file: string, line: number, phrase: string, snippet: string }[]} */
  const hits = [];
  for (let i = 0; i < lines.length; i++) {
    const original = lines[i];
    const line = normalizeForMatch(original);
    const allows = allowlistForLine(original, i, lines).concat(
      allowlistForLine(line, i, lines.map(normalizeForMatch)),
    );
    for (const rule of rules) {
      let m;
      const re = new RegExp(
        rule.pattern.source,
        rule.pattern.flags.includes("g") ? rule.pattern.flags : `${rule.pattern.flags}g`,
      );
      while ((m = re.exec(line)) !== null) {
        const matched = m[0];
        if (isExactAllowlisted(matched, allows)) continue;
        if (rule.skipNegated && isNegatedAt(line, m.index, matched.length)) continue;
        if (rule.id === "hk-mobile" && /pmid\s*:/i.test(line)) continue;
        hits.push({
          file: filePath,
          line: i + 1,
          phrase: rule.label,
          snippet: original.trim().slice(0, 120),
        });
      }
    }
  }
  return hits;
}

/**
 * @param {string} filePath
 * @param {string} text
 */
export function findMissingRefsWarnings(filePath, text) {
  if (!/topics\.ts$|extra-topics\.ts$/.test(filePath)) return [];
  /** @type {{ file: string, line: number, message: string }[]} */
  const warnings = [];
  const topicBlocks = text.split(/(?=^\s*\{\s*$)/m);
  let offsetLines = 0;
  for (const block of topicBlocks) {
    const blockLines = block.split(/\r?\n/);
    const idMatch = block.match(/\bid:\s*"([^"]+)"/);
    if (!idMatch) {
      offsetLines += blockLines.length - 1;
      continue;
    }
    const hasRefs = /\brefs\s*:\s*\[/.test(block);
    const rateLang =
      /文獻|相对风险|相對風險|約\s*\d|约\s*\d|\d\s*[–\-〜~]\s*\d\s*%|\d+\s*%|PMID|trial|study reports/i.test(
        block,
      ) && /相對|相对|盛行|發生|发生|復位|复位|約|约|風險|风险/.test(block);
    if (rateLang && !hasRefs) {
      const idLine = blockLines.findIndex((l) => l.includes(`id: "${idMatch[1]}"`));
      warnings.push({
        file: filePath,
        line: offsetLines + Math.max(1, idLine + 1),
        message: `topic "${idMatch[1]}" has literature-rate language but no refs[] (soft warning)`,
      });
    }
    offsetLines += blockLines.length - 1;
  }
  return warnings;
}

/**
 * Language folder from `.../audio-scripts/{yue,cmn,en,ja}/file.json`.
 * @param {string} relPath
 */
export function audioScriptLangFromPath(relPath) {
  const norm = relPath.replace(/\\/g, "/");
  const m = norm.match(/audio-scripts\/(yue|cmn|en|ja)\//);
  return m ? m[1] : null;
}

/** Repeated closing authority lines. The opening sentence may say 為準 twice. */
export const TRAILING_AUTHORITY_REMINDERS = [
  "再提醒一次：",
  "再次提醒：",
  "To repeat:",
  "繰り返しますが、",
];

/**
 * @param {string} filePath
 * @param {string} text
 */
export function findTrailingAuthorityReminders(filePath, text) {
  /** @type {{ file: string, line: number, phrase: string, snippet: string }[]} */
  const hits = [];
  const hay = normalizeForMatch(text);
  for (const marker of TRAILING_AUTHORITY_REMINDERS) {
    if (!hay.includes(normalizeForMatch(marker))) continue;
    hits.push({
      file: filePath,
      line: 1,
      phrase: "repeated authority reminder",
      snippet: `audio script repeats the authority notice (${marker})`,
    });
  }
  return hits;
}

/**
 * Fail closed when an audio script omits the registered-doctor disclaimer
 * or the Traditional Chinese authority notice in its language.
 * Missing `src/data/audio-scripts` is allowed (pilot scripts land later).
 * @param {string} filePath
 * @param {string} text
 */
export function findAudioScriptNoticeViolations(filePath, text) {
  const lang = audioScriptLangFromPath(filePath);
  /** @type {{ file: string, line: number, phrase: string, snippet: string }[]} */
  const hits = [];
  if (!lang) {
    hits.push({
      file: filePath,
      line: 1,
      phrase: "audio-script language folder",
      snippet: "audio script must live under audio-scripts/{yue,cmn,en,ja}/",
    });
    return hits;
  }
  const rule = AUDIO_NOTICE_RULES[lang];
  const spoken = normalizeForMatch(spokenAudioText(text)).trim();
  const tail = spoken.slice(-240);
  if (!rule.disclaimer.test(tail)) {
    hits.push({
      file: filePath,
      line: 1,
      phrase: "missing registered-doctor disclaimer",
      snippet: `audio script (${lang}) notice must appear at end of audio clip`,
    });
  }
  if (!rule.authority.test(tail)) {
    hits.push({
      file: filePath,
      line: 1,
      phrase: "missing 以繁體中文為準 authority notice",
      snippet: `audio script (${lang}) notice must appear at end of audio clip`,
    });
  }
  const tailStart = Math.max(0, spoken.length - 240);
  const closingDisclaimerAt = lastMatchIndex(tail, rule.disclaimer);
  const bodyBeforeClosing =
    closingDisclaimerAt >= 0
      ? spoken.slice(0, tailStart + closingDisclaimerAt)
      : spoken.slice(0, tailStart);
  if (rule.disclaimer.test(bodyBeforeClosing) || rule.authority.test(bodyBeforeClosing)) {
    hits.push({
      file: filePath,
      line: 1,
      phrase: "opening or repeated authority notice",
      snippet: `audio script (${lang}) puts the disclaimer or authority notice before the closing sentence`,
    });
  }
  hits.push(...findTrailingAuthorityReminders(filePath, spoken));
  hits.push(...findAudioTtsHygieneViolations(filePath, text, lang));
  return hits;
}

/**
 * @param {string} text
 */
export function spokenAudioText(text) {
  try {
    const parsed = JSON.parse(text);
    if (parsed && typeof parsed.text === "string") return parsed.text;
  } catch {
    // Raw spoken text is accepted in unit tests.
  }
  return text;
}

/**
 * @param {string} hay
 * @param {RegExp} pattern
 */
function lastMatchIndex(hay, pattern) {
  const flags = pattern.flags.includes("g") ? pattern.flags : `${pattern.flags}g`;
  const re = new RegExp(pattern.source, flags);
  let last = -1;
  let match;
  while ((match = re.exec(hay)) !== null) {
    last = match.index;
    if (match[0].length === 0) re.lastIndex += 1;
  }
  return last;
}

const CJK_RE = /[\u4E00-\u9FFF\u3400-\u4DBF]/;
const AUTHORITY_STUTTER_RE = /為準.{0,30}為準|为准.{0,30}为准/;
/** KK closing sentence may say 為準 twice; optional eyesinfo.org is part of that one close. */
export const APPROVED_AUTHORITY_CLOSING_RE =
  /以本站繁體中文版為準(?:（eyesinfo\.org）|\(eyesinfo\.org\))?[，,]\s*即以繁體中文為準|以本站繁体中文版为准(?:（eyesinfo\.org）|\(eyesinfo\.org\))?[，,]\s*即以繁体中文为准/g;
const JA_RAW_CHINESE_PAREN_RE = /[（(]不能代替註冊醫生[）)]|[（(]以本站繁體中文版為準/;

/**
 * TTS hygiene for spoken scripts.
 * The approved closing may say 為準 twice in one sentence; that is not a stutter.
 * @param {string} filePath
 * @param {string} text
 * @param {string} lang
 */
export function findAudioTtsHygieneViolations(filePath, text, lang) {
  /** @type {{ file: string, line: number, phrase: string, snippet: string }[]} */
  const hits = [];
  const hay = normalizeForMatch(spokenAudioText(text));
  if (lang === "en" && CJK_RE.test(hay)) {
    hits.push({
      file: filePath,
      line: 1,
      phrase: "English audio contains CJK",
      snippet: "en audio script contains CJK characters",
    });
  }
  if (lang === "ja" && JA_RAW_CHINESE_PAREN_RE.test(hay)) {
    hits.push({
      file: filePath,
      line: 1,
      phrase: "Japanese audio raw Chinese parenthetical",
      snippet: "ja audio script contains a raw Traditional Chinese parenthetical",
    });
  }
  const withoutClosing = hay.replace(APPROVED_AUTHORITY_CLOSING_RE, " ");
  if (AUTHORITY_STUTTER_RE.test(withoutClosing)) {
    hits.push({
      file: filePath,
      line: 1,
      phrase: "authority notice stutter",
      snippet: "audio script repeats 為準／为准 within 30 characters",
    });
  }
  return hits;
}

/**
 * @param {string} root
 * @returns {string[]}
 */
export function listAudioScriptFiles(root) {
  /** @type {string[]} */
  const out = [];
  walk(join(root, "src/data/audio-scripts"), out);
  return out.sort();
}

/**
 * @param {string} root
 */
export function runComplianceCheck(root = DEFAULT_ROOT) {
  const files = listContentFiles(root);
  /** @type {{ file: string, line: number, phrase: string, snippet: string }[]} */
  const violations = [];
  /** @type {{ file: string, line: number, message: string }[]} */
  const warnings = [];

  for (const abs of files) {
    const text = readFileSync(abs, "utf8");
    const rel = relative(root, abs);
    violations.push(...findViolationsInText(rel, text));
    warnings.push(...findMissingRefsWarnings(rel, text));
  }

  const audioFiles = listAudioScriptFiles(root);
  const canonical999 = audioFiles.length > 0 ? loadCanonical999(root) : new Map();
  for (const abs of audioFiles) {
    const text = readFileSync(abs, "utf8");
    const rel = relative(root, abs);
    violations.push(...findAudioScriptNoticeViolations(rel, text));
    violations.push(...findAudio999Violations(rel, text, canonical999));
  }

  return {
    filesScanned: files.length + audioFiles.filter((abs) => !files.includes(abs)).length,
    violations,
    warnings,
  };
}

function main(argv = process.argv.slice(2)) {
  let root = DEFAULT_ROOT;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--root" && argv[i + 1]) {
      root = argv[++i];
    }
  }

  const { filesScanned, violations, warnings } = runComplianceCheck(root);

  for (const w of warnings) {
    console.warn(`WARN  ${w.file}:${w.line}: ${w.message}`);
  }

  if (violations.length > 0) {
    for (const v of violations) {
      console.error(
        `FAIL  ${v.file}:${v.line}: banned «${v.phrase}» — ${v.snippet}`,
      );
    }
    console.error(
      `[check-mchk-compliance] ${violations.length} violation(s) in ${filesScanned} file(s).`,
    );
    process.exitCode = 1;
    return;
  }

  console.log(
    `[check-mchk-compliance] OK — scanned ${filesScanned} content file(s), 0 banned phrases` +
      (warnings.length ? `, ${warnings.length} soft warning(s)` : ""),
  );
}

const isMain = process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url;
if (isMain) main();
