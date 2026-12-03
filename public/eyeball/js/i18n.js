(function () {
  var LOCALES = ["zh-Hant", "zh-Hans", "en", "ja"];
  var params = new URLSearchParams(location.search);
  var locale = params.get("lang") || "zh-Hant";
  if (LOCALES.indexOf(locale) === -1) locale = "zh-Hant";
  var embed = params.get("embed") === "1";

  var chrome = {
    "zh-Hant": {
      docTitle: "立體眼球",
      brandTitle: "立體眼球",
      brandSub: "巨觀、組織與分子尺度 · 教育示意",
      langAria: "語言",
      scaleAria: "生物尺度",
      magLabel: "放大",
      tabMacro: "01 • 巨觀眼球",
      tabTissue: "02 • 組織與細胞",
      tabMolecular: "03 • 分子與納米",
      dissection: "剖視方式",
      globeLabel: "立體眼球",
      cutaway: "剖面",
      whole: "完整眼球",
      exploded: "分解",
      pupil: "瞳孔對光",
      focusHeading: "看遠至看近",
      focusNote: "示意由看遠到看近，畫面不顯示度數。這不是調節幅度。",
      far: "遠",
      mid: "中",
      near: "近",
      pathologyHeading: "病理示意",
      stageHeading: "階段",
      structuresLabel: "眼內結構（11）",
      cursorClick: "游標／點按",
      eduBadge: "教育示意，不是檢查",
      eduLine: "不是檢查或診斷。不預約不轉介。不是處方或手術建議。",
      urgentLink: "如有這些突然症狀，請看本站急症頁。",
      symptoms: "症狀：",
      macroMech: "巨觀機制：",
      microMech: "組織與分子基礎：",
      resetHealthy: "回到正常眼",
      macroBadge: "巨觀結構",
      zoomTissue: "放大到組織 →",
      histology: "組織學",
      zoomMolecular: "放大到分子 →",
      nanoscale: "納米尺度",
      clinicalHeading: "生理說明：",
      microLevels: "可進入的微觀層",
      scaleExplore: "尺度",
      diveDeeper: "再深入 → 03 分子層",
      stepOut: "↑ 回到 02 組織層",
      ascend: "← 回到巨觀眼球（Esc）",
      scaleRef: "尺度參照：",
      subComponents: "可互動的三維組件",
      cursorHover: "游標懸停",
      hidden: "已隱藏",
      show: "顯示",
      view: "查看",
      toggleVis: "切換這層是否顯示",
      magMacro: "巨觀",
      magOptical: "光學",
      magCryo: "低溫電鏡尺度",
      diveTissue: "放大進入組織層 ·",
      diveMolecular: "放大進入分子層 ·",
      diveOutTissue: "縮小回到組織層 ·",
      diveAscend: "回到巨觀眼球",
      tipMacro: "點按查看 • 雙擊或繼續放大進入組織",
      tipTissue: "雙擊或繼續放大進入分子層",
      tipMolecular: "縮小或按 Esc 回到組織層",
      layerPeek: "層",
      zoomIn: "＋ 放大",
      zoomOut: "－ 縮小",
      zoomInTitle: "放大，或進入更深的尺度",
      zoomOutTitle: "縮小，或回到較大的尺度",
      nextStructure: "下一個結構",
      nextTitle: "切換結構；重疊時可按 Tab",
      autoRotate: "自動旋轉",
      resetView: "重設視角",
      exportJson: "匯出 three.json",
      exportTitle: "下載 Three.js ObjectLoader JSON"
    },
    "zh-Hans": {
      docTitle: "立体眼球",
      brandTitle: "立体眼球",
      brandSub: "宏观、组织与分子尺度 · 教育示意",
      langAria: "语言",
      scaleAria: "生物尺度",
      magLabel: "放大",
      tabMacro: "01 • 宏观眼球",
      tabTissue: "02 • 组织与细胞",
      tabMolecular: "03 • 分子与纳米",
      dissection: "剖视方式",
      globeLabel: "立体眼球",
      cutaway: "剖面",
      whole: "完整眼球",
      exploded: "分解",
      pupil: "瞳孔对光",
      focusHeading: "看远至看近",
      focusNote: "示意由看远到看近，画面不显示度数。这不是调节幅度。",
      far: "远",
      mid: "中",
      near: "近",
      pathologyHeading: "病理示意",
      stageHeading: "阶段",
      structuresLabel: "眼内结构（11）",
      cursorClick: "光标／点按",
      eduBadge: "教育示意，不是检查",
      eduLine: "不是检查或诊断。不预约不转介。不是处方或手术建议。",
      urgentLink: "如有这些突然症状，请看本站急症页。",
      symptoms: "症状：",
      macroMech: "宏观机制：",
      microMech: "组织与分子基础：",
      resetHealthy: "回到正常眼",
      macroBadge: "宏观结构",
      zoomTissue: "放大到组织 →",
      histology: "组织学",
      zoomMolecular: "放大到分子 →",
      nanoscale: "纳米尺度",
      clinicalHeading: "生理说明：",
      microLevels: "可进入的微观层",
      scaleExplore: "尺度",
      diveDeeper: "再深入 → 03 分子层",
      stepOut: "↑ 回到 02 组织层",
      ascend: "← 回到宏观眼球（Esc）",
      scaleRef: "尺度参照：",
      subComponents: "可互动的三维组件",
      cursorHover: "光标悬停",
      hidden: "已隐藏",
      show: "显示",
      view: "查看",
      toggleVis: "切换这层是否显示",
      magMacro: "宏观",
      magOptical: "光学",
      magCryo: "冷冻电镜尺度",
      diveTissue: "放大进入组织层 ·",
      diveMolecular: "放大进入分子层 ·",
      diveOutTissue: "缩小回到组织层 ·",
      diveAscend: "回到宏观眼球",
      tipMacro: "点按查看 • 双击或继续放大进入组织",
      tipTissue: "双击或继续放大进入分子层",
      tipMolecular: "缩小或按 Esc 回到组织层",
      layerPeek: "层",
      zoomIn: "＋ 放大",
      zoomOut: "－ 缩小",
      zoomInTitle: "放大，或进入更深的尺度",
      zoomOutTitle: "缩小，或回到较大的尺度",
      nextStructure: "下一个结构",
      nextTitle: "切换结构；重叠时可按 Tab",
      autoRotate: "自动旋转",
      resetView: "重设视角",
      exportJson: "导出 three.json",
      exportTitle: "下载 Three.js ObjectLoader JSON"
    },
    en: {
      docTitle: "3D eyeball",
      brandTitle: "3D eyeball",
      brandSub: "Macro, tissue and molecular scales · education illustration",
      langAria: "Language",
      scaleAria: "Biological scale",
      magLabel: "Magnification",
      tabMacro: "01 • Macro eyeball",
      tabTissue: "02 • Tissue / cellular",
      tabMolecular: "03 • Molecular / nanoscale",
      dissection: "Dissection",
      globeLabel: "3D globe",
      cutaway: "Cutaway",
      whole: "Whole eye",
      exploded: "Exploded",
      pupil: "Pupil light reflex",
      focusHeading: "Far to near",
      focusNote: "Far-to-near illustration. No diopter readout. This is not the amplitude of accommodation.",
      far: "Far",
      mid: "Mid",
      near: "Near",
      pathologyHeading: "Pathology illustration",
      stageHeading: "Stage",
      structuresLabel: "Ocular structures (11)",
      cursorClick: "Cursor / click",
      eduBadge: "Education illustration, not an examination",
      eduLine: "Not an examination or a diagnosis. No booking and no referral. Not a prescription or surgical advice.",
      urgentLink: "If these sudden symptoms appear, open this site’s urgent page.",
      symptoms: "Symptoms:",
      macroMech: "Macro mechanism:",
      microMech: "Tissue and molecular basis:",
      resetHealthy: "Back to a healthy eye",
      macroBadge: "Macro structure",
      zoomTissue: "Zoom to tissue →",
      histology: "Histology",
      zoomMolecular: "Zoom to molecular →",
      nanoscale: "Nanoscale",
      clinicalHeading: "Physiology note:",
      microLevels: "Microscopic levels",
      scaleExplore: "Scale",
      diveDeeper: "Dive deeper → 03 molecular",
      stepOut: "↑ Step out to 02 tissue",
      ascend: "← Back to the macro eyeball (Esc)",
      scaleRef: "Scale reference:",
      subComponents: "Interactive 3D parts",
      cursorHover: "Hover",
      hidden: "Hidden",
      show: "Show",
      view: "View",
      toggleVis: "Toggle layer visibility",
      magMacro: "Macro",
      magOptical: "Optical",
      magCryo: "Cryo-EM scale",
      diveTissue: "Zooming into tissue ·",
      diveMolecular: "Zooming into molecular ·",
      diveOutTissue: "Zooming out to tissue ·",
      diveAscend: "Back to the macro eyeball",
      tipMacro: "Click to inspect • double-click or scroll in for tissue",
      tipTissue: "Double-click or scroll in for the molecular level",
      tipMolecular: "Scroll out or press Esc to return to tissue",
      layerPeek: "Layer",
      zoomIn: "＋ Zoom in",
      zoomOut: "－ Zoom out",
      zoomInTitle: "Zoom in, or dive deeper",
      zoomOutTitle: "Zoom out, or step back a scale",
      nextStructure: "Next structure",
      nextTitle: "Cycle structures; Tab peeks through overlaps",
      autoRotate: "Auto-rotate",
      resetView: "Reset view",
      exportJson: "Export three.json",
      exportTitle: "Download Three.js ObjectLoader JSON"
    },
    ja: {
      docTitle: "立体眼球",
      brandTitle: "立体眼球",
      brandSub: "巨視・組織・分子の尺度 · 教育用の示意",
      langAria: "言語",
      scaleAria: "生物の尺度",
      magLabel: "拡大",
      tabMacro: "01 • 巨視の眼球",
      tabTissue: "02 • 組織と細胞",
      tabMolecular: "03 • 分子とナノ",
      dissection: "剖視",
      globeLabel: "立体の眼球",
      cutaway: "断面",
      whole: "眼球全体",
      exploded: "分解",
      pupil: "対光瞳孔",
      focusHeading: "遠くから近く",
      focusNote: "遠くから近くまでの示意です。度数は表示しません。調節力の幅ではありません。",
      far: "遠",
      mid: "中",
      near: "近",
      pathologyHeading: "病態の示意",
      stageHeading: "段階",
      structuresLabel: "眼の構造（11）",
      cursorClick: "カーソル／クリック",
      eduBadge: "教育用の示意であり、検査ではない",
      eduLine: "検査でも診断でもない。予約も紹介もしない。処方でも手術の助言でもない。",
      urgentLink: "このような突然の症状があるときは、本サイトの緊急ページを見てください。",
      symptoms: "症状：",
      macroMech: "巨視のしくみ：",
      microMech: "組織と分子の基礎：",
      resetHealthy: "正常な眼に戻す",
      macroBadge: "巨視の構造",
      zoomTissue: "組織へ拡大 →",
      histology: "組織",
      zoomMolecular: "分子へ拡大 →",
      nanoscale: "ナノ尺度",
      clinicalHeading: "生理の説明：",
      microLevels: "入れる微視の層",
      scaleExplore: "尺度",
      diveDeeper: "さらに入る → 03 分子",
      stepOut: "↑ 02 組織へ戻る",
      ascend: "← 巨視の眼球へ（Esc）",
      scaleRef: "尺度の目安：",
      subComponents: "動かせる3Dの部品",
      cursorHover: "ホバー",
      hidden: "非表示",
      show: "表示",
      view: "見る",
      toggleVis: "この層の表示を切替",
      magMacro: "巨視",
      magOptical: "光学",
      magCryo: "クライオ電顕の尺度",
      diveTissue: "組織へ拡大 ·",
      diveMolecular: "分子へ拡大 ·",
      diveOutTissue: "組織へ縮小 ·",
      diveAscend: "巨視の眼球へ戻る",
      tipMacro: "クリックで見る • ダブルクリックかさらに拡大で組織へ",
      tipTissue: "ダブルクリックかさらに拡大で分子へ",
      tipMolecular: "縮小するか Esc で組織へ戻る",
      layerPeek: "層",
      zoomIn: "＋ 拡大",
      zoomOut: "－ 縮小",
      zoomInTitle: "拡大、またはより細かい尺度へ",
      zoomOutTitle: "縮小、または大きい尺度へ",
      nextStructure: "次の構造",
      nextTitle: "構造を切替。重なるときは Tab",
      autoRotate: "自動回転",
      resetView: "視点を戻す",
      exportJson: "three.json を書き出す",
      exportTitle: "Three.js ObjectLoader JSON をダウンロード"
    }
  };

  function mergeParts(parts) {
    var out = {};
    (parts || []).forEach(function (part) {
      Object.keys(part).forEach(function (k) {
        out[k] = part[k];
      });
    });
    return out;
  }

  var packs = {
    "zh-Hant": mergeParts(window.EYEBALL_DICT_PARTS),
    "zh-Hans": mergeParts(window.EYEBALL_DICT_HANS),
    ja: mergeParts(window.EYEBALL_DICT_JA)
  };

  var SKIP = {
    latin: 1,
    id: 1,
    color: 1,
    group: 1,
    emissiveHex: 1,
    focusTarget: 1,
    cameraPos: 1,
    explodeOffset: 1,
    badgeColor: 1,
    targetStructure: 1,
    defaultSeverity: 1,
    urgentLink: 1,
    index: 1
  };

  function applyDict(node, dict, key) {
    if (!dict) return;
    if (Array.isArray(node)) {
      if (key === "stages") {
        for (var i = 0; i < node.length; i++) {
          if (typeof node[i] === "string" && dict[node[i]]) node[i] = dict[node[i]];
        }
      } else {
        node.forEach(function (item) {
          applyDict(item, dict, key);
        });
      }
      return;
    }
    if (!node || typeof node !== "object") return;
    Object.keys(node).forEach(function (k) {
      if (SKIP[k]) return;
      var v = node[k];
      if (typeof v === "string") {
        if (dict[v]) node[k] = dict[v];
      } else {
        applyDict(v, dict, k);
      }
    });
  }

  if (locale !== "en" && window.EYEBALL_ANATOMY) {
    applyDict(window.EYEBALL_ANATOMY, packs[locale], "");
  }

  function t(key) {
    var pack = chrome[locale] || chrome["zh-Hant"];
    if (pack[key]) return pack[key];
    if (chrome.en[key]) return chrome.en[key];
    return key;
  }

  function applyChrome() {
    var htmlLang = locale === "zh-Hant" ? "zh-Hant" : locale === "zh-Hans" ? "zh-Hans" : locale;
    document.documentElement.lang = htmlLang;
    document.title = t("docTitle");
    document.body.classList.toggle("is-embed", embed);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      el.title = t(el.getAttribute("data-i18n-title"));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    var edu = document.querySelector(".edu-callout");
    if (edu) edu.setAttribute("aria-label", t("eduBadge"));
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      var code = btn.getAttribute("data-set-lang");
      btn.setAttribute("aria-current", code === locale ? "true" : "false");
      btn.onclick = function () {
        var next = new URL(location.href);
        next.searchParams.set("lang", code);
        if (embed) next.searchParams.set("embed", "1");
        location.href = next.toString();
      };
    });
  }

  window.EyeballI18n = { locale: locale, embed: embed, t: t, applyChrome: applyChrome };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyChrome);
  } else {
    applyChrome();
  }
})();
