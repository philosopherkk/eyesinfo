// Main Application Controller: Camera, Raycasting, Multi-Scale Transitions, and UI Sync
window.EyeballApp = (function () {
  function createProceduralEnvMap(THREE, renderer) {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x091326);

    // Soft studio softboxes for realistic wet corneal & lens reflections
    const boxGeo = new THREE.PlaneGeometry(6, 3);
    const keyLightPanel = new THREE.Mesh(
      boxGeo,
      new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
    );
    keyLightPanel.position.set(5, 5, 6);
    keyLightPanel.lookAt(0, 0, 0);
    envScene.add(keyLightPanel);

    const rimPanel = new THREE.Mesh(
      boxGeo,
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide })
    );
    rimPanel.position.set(-6, 3, -4);
    rimPanel.lookAt(0, 0, 0);
    envScene.add(rimPanel);

    const warmPanel = new THREE.Mesh(
      boxGeo,
      new THREE.MeshBasicMaterial({ color: 0xfdba74, side: THREE.DoubleSide })
    );
    warmPanel.position.set(0, -6, 3);
    warmPanel.lookAt(0, 0, 0);
    envScene.add(warmPanel);

    const envRT = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return envRT.texture;
  }

  function init({ THREE, OrbitControls }) {
    const ANATOMY = window.EYEBALL_ANATOMY;
    const tr = (key) => (window.EyeballI18n ? window.EyeballI18n.t(key) : key);
    const eduHtml = () =>
      `<div class="edu-callout"><strong>${tr("eduBadge")}</strong><span>${tr("eduLine")}</span></div>`;
    function focusWord(v) {
      if (v < 0.34) return tr("far");
      if (v < 0.67) return tr("mid");
      return tr("near");
    }
    const container = document.getElementById("canvas-container");

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.environment = createProceduralEnvMap(THREE, renderer);

    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.04, 80);
    camera.position.set(3.25, 1.25, 4.15);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.rotateSpeed = 0.78;
    controls.zoomSpeed = 1.05;
    controls.panSpeed = 0.8;
    controls.minDistance = 0.85;
    controls.maxDistance = 10.5;

    // Studio & Anatomical Illumination
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x1e1b4b, 0.95);
    scene.add(hemi);

    const keyDir = new THREE.DirectionalLight(0xffffff, 2.1);
    keyDir.position.set(4.2, 4.8, 5.5);
    scene.add(keyDir);

    const fillDir = new THREE.DirectionalLight(0x7dd3fc, 0.95);
    fillDir.position.set(-4.5, 1.5, 2.5);
    scene.add(fillDir);

    const fundusPoint = new THREE.PointLight(0xffedd5, 0.95, 5.5);
    fundusPoint.position.set(0.35, 0.25, 0.15);
    scene.add(fundusPoint);

    // Build Macro Eyeball
    const macro = window.MacroEyeballBuilder.build(THREE, {
      viewMode: "cutaway",
      pupilLight: 0.45,
      accommodation: 0.18
    });
    scene.add(macro.root);

    // Application State
    const appState = {
      scale: "macro", // 'macro' | 'tissue' | 'molecular'
      selectedId: "retina",
      hoveredId: null,
      hoveredSubId: null,
      selectedSubId: null,
      depthPeekIdx: 0,
      overlappingHits: [],
      autoRotate: false,
      hiddenStructures: new Set(),
      activeMicro: null,
      isTransitioning: false,
      wheelAccum: 0,
      wheelResetTimer: null,
      pathology: "none",
      pathologySeverity: 0
    };

    // Camera Tween & Drag State
    let camTween = null;
    let isPointerDragging = false;
    controls.addEventListener("start", () => {
      camTween = null;
      isPointerDragging = true;
      hideTooltip();
    });
    controls.addEventListener("end", () => {
      isPointerDragging = false;
    });
    window.addEventListener("pointerup", () => {
      isPointerDragging = false;
    });

    function startCameraTween(targetPos, lookAtTarget, duration = 0.65) {
      camTween = {
        startPos: camera.position.clone(),
        endPos: targetPos.clone(),
        startTarget: controls.target.clone(),
        endTarget: lookAtTarget.clone(),
        elapsed: 0,
        duration
      };
    }

    // Emissive Highlight Management
    const highlightedMaterials = new Set();
    function clearHighlights() {
      highlightedMaterials.forEach((mat) => {
        if (mat.emissive && mat.userData.baseEmissive !== undefined) {
          mat.emissive.setHex(mat.userData.baseEmissive);
          mat.emissiveIntensity = mat.userData.baseEmissiveIntensity ?? 1.0;
        }
      });
      highlightedMaterials.clear();
    }

    function highlightObjectTree(rootObj, hexColor, intensity = 0.42) {
      rootObj.traverse((node) => {
        if (!node.material) return;
        const mats = Array.isArray(node.material) ? node.material : [node.material];
        mats.forEach((m) => {
          if (!m.emissive) return;
          if (m.userData.baseEmissive === undefined) {
            m.userData.baseEmissive = m.emissive.getHex();
            m.userData.baseEmissiveIntensity = m.emissiveIntensity ?? 1.0;
          }
          m.emissive.setHex(hexColor);
          m.emissiveIntensity = intensity;
          highlightedMaterials.add(m);
        });
      });
    }

    function sync3DHighlights() {
      clearHighlights();
      if (appState.scale === "macro") {
        if (appState.selectedId && macro.structureGroups[appState.selectedId]) {
          const meta = ANATOMY.structures[appState.selectedId];
          highlightObjectTree(macro.structureGroups[appState.selectedId], meta.emissiveHex, 0.28);
        }
        if (appState.hoveredId && macro.structureGroups[appState.hoveredId]) {
          const meta = ANATOMY.structures[appState.hoveredId];
          highlightObjectTree(macro.structureGroups[appState.hoveredId], meta.emissiveHex, 0.62);
        }
      } else if (appState.activeMicro) {
        const activeSub = appState.hoveredSubId || appState.selectedSubId;
        if (activeSub) {
          appState.activeMicro.root.traverse((n) => {
            if (n.userData && n.userData.subId === activeSub) {
              highlightObjectTree(n, 0x38bdf8, 0.50);
            }
          });
        }
      }
    }

    // Build Left Structure Tree UI
    const structureListEl = document.getElementById("structure-list");
    const structItemMap = new Map();

    function renderStructureTree() {
      structureListEl.innerHTML = "";
      structItemMap.clear();
      ANATOMY.groups.forEach((grp) => {
        const heading = document.createElement("div");
        heading.className = "group-label";
        heading.textContent = grp.name;
        structureListEl.appendChild(heading);

        Object.values(ANATOMY.structures)
          .filter((s) => s.group === grp.id)
          .forEach((s) => {
            const row = document.createElement("div");
            row.className = "struct-item";
            row.dataset.id = s.id;
            if (appState.selectedId === s.id) row.classList.add("selected");
            if (appState.hoveredId === s.id) row.classList.add("hovered");

            const isHidden = appState.hiddenStructures.has(s.id);
            row.innerHTML = `
              <div class="struct-left">
                <span class="swatch" style="background:${s.color}; box-shadow: 0 0 8px ${s.color}88"></span>
                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${s.name}</span>
              </div>
              ${
                appState.scale === "macro"
                  ? `<button class="vis-btn ${isHidden ? "hidden-layer" : ""}" title="${tr("toggleVis")}">${
                      isHidden ? tr("hidden") : tr("show")
                    }</button>`
                  : `<span style="font-size:10px; color:#64748b;">${tr("view")}</span>`
              }
            `;

            row.addEventListener("mouseenter", () => {
              if (appState.scale === "macro") {
                appState.hoveredId = s.id;
                sync3DHighlights();
                updateTreeSelectionClasses();
              }
            });
            row.addEventListener("mouseleave", () => {
              if (appState.scale === "macro") {
                appState.hoveredId = null;
                sync3DHighlights();
                updateTreeSelectionClasses();
              }
            });
            row.addEventListener("click", (e) => {
              if (e.target.classList.contains("vis-btn")) {
                e.stopPropagation();
                toggleStructureVisibility(s.id);
                return;
              }
              selectStructure(s.id, true);
            });

            structureListEl.appendChild(row);
            structItemMap.set(s.id, row);
          });
      });
    }

    function updateTreeSelectionClasses() {
      structItemMap.forEach((el, id) => {
        el.classList.toggle("selected", id === appState.selectedId);
        el.classList.toggle("hovered", id === appState.hoveredId);
      });
    }

    function toggleStructureVisibility(id) {
      const grp = macro.structureGroups[id];
      if (!grp) return;
      if (appState.hiddenStructures.has(id)) {
        appState.hiddenStructures.delete(id);
        grp.visible = true;
      } else {
        appState.hiddenStructures.add(id);
        grp.visible = false;
      }
      renderStructureTree();
    }

    // Right Inspector Panel Renderer
    const inspectorScroll = document.getElementById("inspector-scroll");
    function renderInspector() {
      const sid = appState.selectedId || "retina";
      const s = ANATOMY.structures[sid];
      const scaleMeta = ANATOMY.scaleMeta[appState.scale];

      if (appState.scale === "macro") {
        const activePath =
          appState.pathology !== "none" && appState.pathologySeverity > 0.02
            ? ANATOMY.pathologies[appState.pathology]
            : null;
        let pathBannerHtml = "";
        if (activePath) {
          const stIdx = Math.min(
            activePath.stages.length - 1,
            Math.floor(appState.pathologySeverity * activePath.stages.length)
          );
          const urgentHtml = activePath.urgentLink
            ? `<div class="pathology-line"><a class="urgent-link" href="/urgent" target="_top">${tr("urgentLink")}</a></div>`
            : "";
          pathBannerHtml = `
            <div class="pathology-banner" style="border-color:${activePath.color}66;">
              <div class="edu-callout"><strong>${tr("eduBadge")}</strong><span>${tr("eduLine")}</span></div>
              <div class="pathology-banner-head">
                <span class="pathology-banner-title" style="color:${activePath.color};">${activePath.name}</span>
                <span class="pathology-stage-pill" id="pathology-stage-pill">${activePath.stages[stIdx]}</span>
              </div>
              <div class="pathology-line"><strong>${tr("symptoms")}</strong> ${activePath.symptoms}</div>
              <div class="pathology-line"><strong>${tr("macroMech")}</strong> ${activePath.macroMechanism}</div>
              <div class="pathology-line"><strong>${tr("microMech")}</strong> ${activePath.microMechanism}</div>
              ${urgentHtml}
              <button class="pathology-reset-btn" id="btn-reset-pathology">${tr("resetHealthy")}</button>
            </div>
          `;
        }

        inspectorScroll.innerHTML = `
          ${eduHtml()}
          ${pathBannerHtml}
          <div class="struct-badge" style="color:${s.color}; background:${s.color}22;">
            <span class="swatch" style="background:${s.color}"></span>
            ${tr("macroBadge")}
          </div>
          <h2 class="inspector-title">${s.name}</h2>
          <div class="inspector-latin">${s.latin}</div>

          <div class="dive-actions">
            <button class="dive-btn primary-tissue" id="btn-dive-tissue">
              <span class="dive-btn-title" style="color:#ddd6fe;">${tr("zoomTissue")}</span>
              <span class="dive-btn-sub">${tr("histology")} (${s.tissue.scaleBar})</span>
            </button>
            <button class="dive-btn primary-molecular" id="btn-dive-molecular">
              <span class="dive-btn-title" style="color:#a7f3d0;">${tr("zoomMolecular")}</span>
              <span class="dive-btn-sub">${tr("nanoscale")} (${s.molecular.scaleBar})</span>
            </button>
          </div>

          <p class="inspector-desc">${s.macroSummary}</p>

          <div class="metrics-grid">
            ${s.metrics
              .map(
                (m) => `
              <div class="metric-card">
                <div class="metric-label">${m.label}</div>
                <div class="metric-val">${m.value}</div>
              </div>`
              )
              .join("")}
          </div>

          <div class="clinical-box">
            <strong>${tr("clinicalHeading")}</strong> ${s.clinicalNote}
          </div>

          <div class="section-heading" style="margin-top:14px;">${tr("microLevels")}</div>
          <div class="sub-card" id="preview-tissue-card">
            <div class="sub-card-head" style="color:#ddd6fe;">
              <span class="swatch" style="background:#a78bfa"></span>
              02 • ${s.tissue.title}
            </div>
            <div class="sub-card-role">${s.tissue.subtitle}</div>
          </div>
          <div class="sub-card" id="preview-mol-card">
            <div class="sub-card-head" style="color:#a7f3d0;">
              <span class="swatch" style="background:#34d399"></span>
              03 • ${s.molecular.title}
            </div>
            <div class="sub-card-role">${tr("scaleExplore")} ${s.molecular.scaleBar}</div>
          </div>
        `;

        document.getElementById("btn-dive-tissue").onclick = () => transitionToScale("tissue", sid);
        document.getElementById("btn-dive-molecular").onclick = () =>
          transitionToScale("molecular", sid);
        document.getElementById("preview-tissue-card").onclick = () =>
          transitionToScale("tissue", sid);
        document.getElementById("preview-mol-card").onclick = () =>
          transitionToScale("molecular", sid);
        const resetPathBtn = document.getElementById("btn-reset-pathology");
        if (resetPathBtn) resetPathBtn.onclick = () => setPathology("none", 0, true);
      } else {
        const levelData = appState.scale === "tissue" ? s.tissue : s.molecular;
        const nextBtn =
          appState.scale === "tissue"
            ? `<button class="dive-btn primary-molecular" id="btn-deeper-mol" style="width:100%; margin-bottom:10px;">
                 <span class="dive-btn-title" style="color:#a7f3d0;">${tr("diveDeeper")} (${s.molecular.scaleBar})</span>
                 <span class="dive-btn-sub">${s.molecular.title}</span>
               </button>`
            : `<button class="dive-btn primary-tissue" id="btn-back-tissue" style="width:100%; margin-bottom:10px;">
                 <span class="dive-btn-title" style="color:#ddd6fe;">${tr("stepOut")} (${s.tissue.scaleBar})</span>
                 <span class="dive-btn-sub">${s.tissue.title}</span>
               </button>`;

        inspectorScroll.innerHTML = `
          ${eduHtml()}
          <button class="ascend-btn" id="btn-return-macro">${tr("ascend")}</button>
          <div class="struct-badge" style="color:${scaleMeta.badgeColor}; background:${scaleMeta.badgeColor}22;">
            ${s.name} • ${scaleMeta.shortLabel}
          </div>
          <h2 class="inspector-title">${levelData.title}</h2>
          <div class="inspector-latin">${tr("scaleRef")} ${levelData.scaleBar} (${scaleMeta.magnification})</div>

          ${nextBtn}

          <p class="inspector-desc">${levelData.summary}</p>
          ${levelData.pathway ? `<div class="pathway-box">${levelData.pathway}</div>` : ""}

          <div class="section-heading">
            <span>${tr("subComponents")}</span>
            <span>${tr("cursorHover")}</span>
          </div>
          <div id="substructure-cards">
            ${levelData.substructures
              .map(
                (sub) => `
              <div class="sub-card ${
                (appState.hoveredSubId || appState.selectedSubId) === sub.id ? "active" : ""
              }" data-subid="${sub.id}">
                <div class="sub-card-head">
                  <span class="swatch" style="background:${sub.color}"></span>
                  <span>${sub.name}</span>
                </div>
                <div class="sub-card-role">${sub.role}</div>
                <div class="sub-card-detail">${sub.detail}</div>
              </div>`
              )
              .join("")}
          </div>
        `;

        document.getElementById("btn-return-macro").onclick = () => transitionToScale("macro", sid);
        const deeperBtn = document.getElementById("btn-deeper-mol");
        if (deeperBtn) deeperBtn.onclick = () => transitionToScale("molecular", sid);
        const backTissueBtn = document.getElementById("btn-back-tissue");
        if (backTissueBtn) backTissueBtn.onclick = () => transitionToScale("tissue", sid);

        document.querySelectorAll("#substructure-cards .sub-card").forEach((card) => {
          const subId = card.dataset.subid;
          card.addEventListener("mouseenter", () => {
            appState.hoveredSubId = subId;
            sync3DHighlights();
            updateSubCardActiveStates();
          });
          card.addEventListener("mouseleave", () => {
            appState.hoveredSubId = null;
            sync3DHighlights();
            updateSubCardActiveStates();
          });
          card.addEventListener("click", () => {
            appState.selectedSubId = appState.selectedSubId === subId ? null : subId;
            sync3DHighlights();
            updateSubCardActiveStates();
          });
        });
      }
    }

    function updateSubCardActiveStates() {
      const active = appState.hoveredSubId || appState.selectedSubId;
      document.querySelectorAll("#substructure-cards .sub-card").forEach((c) => {
        c.classList.toggle("active", c.dataset.subid === active);
      });
    }

    function selectStructure(id, focusCamera = true) {
      if (!ANATOMY.structures[id]) return;
      const changed = appState.selectedId !== id;
      appState.selectedId = id;
      appState.selectedSubId = null;
      updateTreeSelectionClasses();

      if (appState.scale === "macro") {
        sync3DHighlights();
        renderInspector();
        if (focusCamera) {
          const s = ANATOMY.structures[id];
          startCameraTween(
            new THREE.Vector3(...s.cameraPos),
            new THREE.Vector3(...s.focusTarget),
            0.65
          );
        }
      } else if (changed) {
        // Switching structures while already at Tissue or Molecular scale rebuilds that structure's micro-scene!
        transitionToScale(appState.scale, id);
      }
    }

    // Multi-Scale Scene Transition with LRU Micro-Scene Cache (instant re-entry)
    const diveOverlay = document.getElementById("dive-overlay");
    const microSceneCache = new Map();
    const MAX_MICRO_CACHE = 6;

    function getOrBuildMicroScene(structureId, scaleLevel) {
      const key = `${structureId}:${scaleLevel}`;
      if (microSceneCache.has(key)) {
        const cached = microSceneCache.get(key);
        microSceneCache.delete(key);
        microSceneCache.set(key, cached);
        cached.root.visible = true;
        return cached;
      }
      const built = window.MicroSceneBuilder.buildScene(THREE, structureId, scaleLevel);
      scene.add(built.root);
      microSceneCache.set(key, built);
      if (microSceneCache.size > MAX_MICRO_CACHE) {
        const oldestKey = microSceneCache.keys().next().value;
        const oldest = microSceneCache.get(oldestKey);
        microSceneCache.delete(oldestKey);
        scene.remove(oldest.root);
        oldest.dispose();
      }
      return built;
    }

    function transitionToScale(targetScale, structureId = appState.selectedId || "retina") {
      if (appState.isTransitioning) return;
      appState.isTransitioning = true;
      appState.wheelAccum = 0;
      hideDiveIndicator();
      hideTooltip();

      appState.selectedId = structureId;
      appState.hoveredId = null;
      appState.hoveredSubId = null;
      appState.selectedSubId = null;

      diveOverlay.classList.add("active");

      setTimeout(() => {
        clearHighlights();
        if (appState.activeMicro) {
          appState.activeMicro.root.visible = false;
          appState.activeMicro = null;
        }

        appState.scale = targetScale;

        // Toggle Macro-only controls panel section
        document.getElementById("macro-controls-section").style.display =
          targetScale === "macro" ? "block" : "none";

        if (targetScale === "macro") {
          macro.root.visible = true;
          controls.minDistance = 0.85;
          controls.maxDistance = 10.5;
          const s = ANATOMY.structures[structureId];
          camera.position.set(...s.cameraPos);
          controls.target.set(...s.focusTarget);
          controls.update();
        } else {
          macro.root.visible = false;
          appState.activeMicro = getOrBuildMicroScene(structureId, targetScale);
          controls.minDistance = 1.15;
          controls.maxDistance = 6.2;
          camera.position.set(2.45, 1.55, 3.05);
          controls.target.set(0, 0, 0);
          controls.update();
        }

        // Update Top Scale Tabs
        document.querySelectorAll(".scale-tab").forEach((tab) => {
          tab.classList.toggle("active", tab.dataset.scale === targetScale);
        });

        renderStructureTree();
        renderInspector();
        sync3DHighlights();
        updateScaleReadout();

        setTimeout(() => {
          diveOverlay.classList.remove("active");
          appState.isTransitioning = false;
        }, 100);
      }, 110);
    }

    // Dynamic Physical Scale Readout Update (DOM writes skipped when unchanged)
    const scaleValueEl = document.getElementById("scale-value-text");
    const magValueEl = document.getElementById("mag-value-text");
    let lastScaleText = "";
    let lastMagText = "";
    function updateScaleReadout() {
      const dist = camera.position.distanceTo(controls.target);
      const s = ANATOMY.structures[appState.selectedId || "retina"];
      let nextScale = "";
      let nextMag = "";
      if (appState.scale === "macro") {
        const mm = Math.max(1.5, dist * 4.2).toFixed(1);
        const mag = Math.max(1, Math.round(14 / Math.max(0.8, dist)));
        nextScale = `${mm} mm`;
        nextMag = `${mag}× ${tr("magMacro")}`;
      } else if (appState.scale === "tissue") {
        const baseUm = parseFloat(s.tissue.scaleBar) || 50;
        const um = Math.max(5, Math.round((baseUm * dist) / 3.2));
        const mag = Math.round(1400 / Math.max(1.0, dist));
        nextScale = `${um} µm`;
        nextMag = `${mag}× ${tr("magOptical")}`;
      } else {
        const baseNm = parseFloat(s.molecular.scaleBar) || 5;
        const nm = Math.max(0.8, (baseNm * dist) / 3.2).toFixed(1);
        const magM = (4.2 / Math.max(1.0, dist)).toFixed(1);
        nextScale = `${nm} nm`;
        nextMag = `${magM}M× ${tr("magCryo")}`;
      }
      if (nextScale !== lastScaleText) {
        lastScaleText = nextScale;
        scaleValueEl.textContent = nextScale;
      }
      if (nextMag !== lastMagText) {
        lastMagText = nextMag;
        magValueEl.textContent = nextMag;
      }
    }

    // Continuous Scroll-Wheel Dive / Ascend across Scale Thresholds
    const diveIndicator = document.getElementById("scroll-dive-indicator");
    const diveLabel = document.getElementById("dive-indicator-label");
    const diveFill = document.getElementById("dive-meter-fill");

    function showDiveIndicator(text, ratio) {
      diveLabel.textContent = text;
      diveFill.style.width = `${Math.min(100, Math.max(0, ratio * 100))}%`;
      diveIndicator.classList.add("visible");
    }

    function hideDiveIndicator() {
      diveIndicator.classList.remove("visible");
    }

    renderer.domElement.addEventListener(
      "wheel",
      (e) => {
        if (appState.isTransitioning) return;
        const dist = camera.position.distanceTo(controls.target);
        const zoomingIn = e.deltaY < 0;
        const zoomingOut = e.deltaY > 0;
        const targetStruct = appState.hoveredId || appState.selectedId || "retina";
        const sName = ANATOMY.structures[targetStruct].name;

        clearTimeout(appState.wheelResetTimer);
        appState.wheelResetTimer = setTimeout(() => {
          appState.wheelAccum = 0;
          hideDiveIndicator();
        }, 700);

        if (appState.scale === "macro" && zoomingIn && dist < 1.55) {
          appState.wheelAccum = Math.max(0, appState.wheelAccum) + 1;
          const progress = appState.wheelAccum / 4;
          showDiveIndicator(`${tr("diveTissue")} ${sName}`, progress);
          if (progress >= 1) {
            transitionToScale("tissue", targetStruct);
          }
        } else if (appState.scale === "tissue" && zoomingIn && dist < 1.75) {
          appState.wheelAccum = Math.max(0, appState.wheelAccum) + 1;
          const progress = appState.wheelAccum / 4;
          showDiveIndicator(`${tr("diveMolecular")} ${sName}`, progress);
          if (progress >= 1) {
            transitionToScale("molecular", targetStruct);
          }
        } else if (appState.scale === "molecular" && zoomingOut && dist > 4.9) {
          appState.wheelAccum = Math.min(0, appState.wheelAccum) - 1;
          const progress = Math.abs(appState.wheelAccum) / 4;
          showDiveIndicator(`${tr("diveOutTissue")} ${sName}`, progress);
          if (progress >= 1) {
            transitionToScale("tissue", targetStruct);
          }
        } else if (appState.scale === "tissue" && zoomingOut && dist > 4.9) {
          appState.wheelAccum = Math.min(0, appState.wheelAccum) - 1;
          const progress = Math.abs(appState.wheelAccum) / 4;
          showDiveIndicator(tr("diveAscend"), progress);
          if (progress >= 1) {
            transitionToScale("macro", targetStruct);
          }
        } else {
          appState.wheelAccum = 0;
          hideDiveIndicator();
        }
      },
      { passive: true }
    );

    // Cursor Raycasting & Floating Tooltip
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-99, -99);
    const tooltipEl = document.getElementById("cursor-tooltip");
    let pointerDownPos = { x: 0, y: 0 };

    function performRaycast(clientX, clientY) {
      if (appState.isTransitioning) return;
      pointer.x = (clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      if (appState.scale === "macro") {
        const hits = raycaster.intersectObject(macro.root, true);
        const orderedIds = [];
        for (const h of hits) {
          let cur = h.object;
          let sid = null;
          while (cur) {
            if (cur.visible === false) {
              sid = null;
              break;
            }
            if (cur.userData && cur.userData.structureId) sid = cur.userData.structureId;
            cur = cur.parent;
          }
          if (sid && !orderedIds.includes(sid)) orderedIds.push(sid);
        }
        appState.overlappingHits = orderedIds;

        if (orderedIds.length > 0) {
          const idx = appState.depthPeekIdx % orderedIds.length;
          const hitId = orderedIds[idx];
          if (appState.hoveredId !== hitId) {
            appState.hoveredId = hitId;
            sync3DHighlights();
            updateTreeSelectionClasses();
          }
          const s = ANATOMY.structures[hitId];
          const depthNote =
            orderedIds.length > 1
              ? ` • ${tr("layerPeek")} ${idx + 1}/${orderedIds.length}`
              : "";
          showTooltip(
            clientX,
            clientY,
            s.color,
            s.name,
            s.latin,
            `${tr("tipMacro")}${depthNote}`
          );
          renderer.domElement.style.cursor = "pointer";
        } else {
          if (appState.hoveredId !== null) {
            appState.hoveredId = null;
            sync3DHighlights();
            updateTreeSelectionClasses();
          }
          hideTooltip();
          renderer.domElement.style.cursor = "grab";
        }
      } else if (appState.activeMicro) {
        const hits = raycaster.intersectObject(appState.activeMicro.root, true);
        let foundSub = null;
        for (const h of hits) {
          if (h.object.userData && h.object.userData.subId) {
            foundSub = h.object.userData.subId;
            break;
          }
        }
        if (foundSub) {
          if (appState.hoveredSubId !== foundSub) {
            appState.hoveredSubId = foundSub;
            sync3DHighlights();
            updateSubCardActiveStates();
          }
          const s = ANATOMY.structures[appState.selectedId];
          const list = appState.scale === "tissue" ? s.tissue.substructures : s.molecular.substructures;
          const subMeta = list.find((item) => item.id === foundSub);
          if (subMeta) {
            showTooltip(
              clientX,
              clientY,
              subMeta.color,
              subMeta.name,
              subMeta.role,
              appState.scale === "tissue" ? tr("tipTissue") : tr("tipMolecular")
            );
          }
          renderer.domElement.style.cursor = "pointer";
        } else {
          if (appState.hoveredSubId !== null) {
            appState.hoveredSubId = null;
            sync3DHighlights();
            updateSubCardActiveStates();
          }
          hideTooltip();
          renderer.domElement.style.cursor = "grab";
        }
      }
    }

    let lastTooltipKey = "";
    function showTooltip(x, y, color, title, sub, hint) {
      const key = `${title}|${sub}|${hint}`;
      if (key !== lastTooltipKey) {
        lastTooltipKey = key;
        tooltipEl.innerHTML = `
          <div class="tt-head">
            <span class="swatch" style="background:${color}; box-shadow:0 0 8px ${color}"></span>
            <span>${title}</span>
          </div>
          <div class="tt-sub">${sub}</div>
          <div class="tt-hint">${hint}</div>
        `;
      }
      const clampedX = Math.min(window.innerWidth - 280, x);
      const clampedY = Math.min(window.innerHeight - 110, y);
      tooltipEl.style.transform = `translate3d(${clampedX + 16}px, ${clampedY + 16}px, 0)`;
      tooltipEl.classList.add("visible");
    }

    function hideTooltip() {
      tooltipEl.classList.remove("visible");
    }

    let pendingRaycast = false;
    let pointerClientX = 0;
    let pointerClientY = 0;

    renderer.domElement.addEventListener("pointermove", (e) => {
      if (isPointerDragging) return;
      pointerClientX = e.clientX;
      pointerClientY = e.clientY;
      pendingRaycast = true;
    });

    renderer.domElement.addEventListener("pointerleave", () => {
      pendingRaycast = false;
      hideTooltip();
    });

    renderer.domElement.addEventListener("pointerdown", (e) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    });

    renderer.domElement.addEventListener("pointerup", (e) => {
      const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (moved > 5) return; // Was an orbit drag, not a click
      if (appState.scale === "macro" && appState.hoveredId) {
        selectStructure(appState.hoveredId, true);
      } else if (appState.scale !== "macro" && appState.hoveredSubId) {
        appState.selectedSubId = appState.hoveredSubId;
        sync3DHighlights();
        updateSubCardActiveStates();
        const card = document.querySelector(`.sub-card[data-subid="${appState.hoveredSubId}"]`);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    renderer.domElement.addEventListener("dblclick", () => {
      if (appState.scale === "macro") {
        const target = appState.hoveredId || appState.selectedId || "retina";
        transitionToScale("tissue", target);
      } else if (appState.scale === "tissue") {
        transitionToScale("molecular", appState.selectedId);
      }
    });

    // Keyboard Shortcuts (Tab = Depth Peek through transparent cornea/vitreous, Esc = Ascend scale)
    window.addEventListener("keydown", (e) => {
      if (e.key === "Tab" && appState.scale === "macro" && appState.overlappingHits.length > 1) {
        e.preventDefault();
        appState.depthPeekIdx = (appState.depthPeekIdx + 1) % appState.overlappingHits.length;
        const nextId = appState.overlappingHits[appState.depthPeekIdx];
        appState.hoveredId = nextId;
        selectStructure(nextId, false);
      } else if (e.key === "Escape") {
        if (appState.scale === "molecular") transitionToScale("tissue", appState.selectedId);
        else if (appState.scale === "tissue") transitionToScale("macro", appState.selectedId);
      }
    });

    // UI Controls Wiring
    document.querySelectorAll(".scale-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        transitionToScale(tab.dataset.scale, appState.selectedId || "retina");
      });
    });

    document.querySelectorAll("[data-viewmode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.viewmode;
        document.querySelectorAll("[data-viewmode]").forEach((b) =>
          b.classList.toggle("active", b.dataset.viewmode === mode)
        );
        macro.setParams({ viewMode: mode });
        sync3DHighlights();
      });
    });

    const pupilSlider = document.getElementById("slider-pupil");
    const pupilVal = document.getElementById("val-pupil");
    let pupilRaf = 0;
    pupilSlider.addEventListener("input", () => {
      const v = parseFloat(pupilSlider.value);
      pupilVal.textContent = `${(8.0 - v * 6.0).toFixed(1)} mm`;
      if (pupilRaf) return;
      pupilRaf = requestAnimationFrame(() => {
        pupilRaf = 0;
        macro.setParams({ pupilLight: parseFloat(pupilSlider.value) });
        sync3DHighlights();
      });
    });

    const accomSlider = document.getElementById("slider-accom");
    const accomVal = document.getElementById("val-accom");
    let accomRaf = 0;
    function paintFocus() {
      const v = parseFloat(accomSlider.value);
      // Internal model only: total crystalline-lens power (~15–30 D), not accommodation amplitude. Never shown.
      const lensPowerD = Math.round(15 + v * 15);
      void lensPowerD;
      accomVal.textContent = focusWord(v);
    }
    paintFocus();
    accomSlider.addEventListener("input", () => {
      paintFocus();
      if (accomRaf) return;
      accomRaf = requestAnimationFrame(() => {
        accomRaf = 0;
        macro.setParams({ accommodation: parseFloat(accomSlider.value) });
        sync3DHighlights();
      });
    });

    const pathSlider = document.getElementById("slider-pathology");
    const pathLabel = document.getElementById("val-pathology");

    function setPathology(pathId, severity, glideCamera = true) {
      const pMeta = ANATOMY.pathologies[pathId] || ANATOMY.pathologies.none;
      const prevPath = appState.pathology;
      const prevActive = prevPath !== "none" && appState.pathologySeverity > 0.02;

      appState.pathology = pMeta.id;
      appState.pathologySeverity = pMeta.id === "none" ? 0 : severity;
      const isActive = appState.pathology !== "none" && appState.pathologySeverity > 0.02;

      pathSlider.value = appState.pathologySeverity;

      const stIdx = Math.min(
        pMeta.stages.length - 1,
        Math.max(0, Math.floor(appState.pathologySeverity * pMeta.stages.length))
      );
      pathLabel.textContent = pMeta.stages[stIdx];
      pathLabel.title = "";

      if (prevPath !== appState.pathology) {
        document.querySelectorAll("[data-pathology]").forEach((btn) => {
          btn.classList.toggle("path-active", btn.dataset.pathology === appState.pathology);
        });
      }

      macro.setParams({
        pathology: appState.pathology,
        pathologySeverity: appState.pathologySeverity
      });

      if (pMeta.id !== "none" && pMeta.targetStructure) {
        if (appState.selectedId !== pMeta.targetStructure) {
          appState.selectedId = pMeta.targetStructure;
          updateTreeSelectionClasses();
        }
      } else if (pMeta.id === "none" && appState.selectedId !== "retina") {
        appState.selectedId = "retina";
        updateTreeSelectionClasses();
      }

      sync3DHighlights();

      // Update stage pill in-place while scrubbing severity to avoid full inspector DOM rebuild
      if (prevPath === appState.pathology && prevActive === isActive) {
        const pill = document.getElementById("pathology-stage-pill");
        if (pill) pill.textContent = pMeta.stages[stIdx];
      } else {
        renderInspector();
      }

      if (glideCamera && appState.scale === "macro") {
        startCameraTween(
          new THREE.Vector3(...pMeta.cameraPos),
          new THREE.Vector3(...pMeta.focusTarget),
          0.70
        );
      }
    }

    document.querySelectorAll("[data-pathology]").forEach((btn) => {
      const meta = ANATOMY.pathologies[btn.dataset.pathology];
      if (meta) btn.textContent = meta.shortName;
      btn.addEventListener("click", () => {
        const pid = btn.dataset.pathology;
        const pMeta = ANATOMY.pathologies[pid];
        setPathology(pid, pMeta.defaultSeverity, true);
      });
    });

    let pathRaf = 0;
    pathSlider.addEventListener("input", () => {
      if (pathRaf) return;
      pathRaf = requestAnimationFrame(() => {
        pathRaf = 0;
        const v = parseFloat(pathSlider.value);
        const pid = appState.pathology === "none" && v > 0.02 ? "pvd" : appState.pathology;
        setPathology(pid, v, false);
      });
    });

    // Bottom Bar Controls (smooth tweened zoom)
    document.getElementById("btn-zoom-in").onclick = () => {
      const dir = new THREE.Vector3().subVectors(controls.target, camera.position);
      if (dir.length() > controls.minDistance + 0.25) {
        const nextPos = camera.position.clone().addScaledVector(dir, 0.28);
        startCameraTween(nextPos, controls.target.clone(), 0.28);
      } else if (appState.scale === "macro") {
        transitionToScale("tissue", appState.selectedId);
      } else if (appState.scale === "tissue") {
        transitionToScale("molecular", appState.selectedId);
      }
    };

    document.getElementById("btn-zoom-out").onclick = () => {
      const dir = new THREE.Vector3().subVectors(camera.position, controls.target);
      if (dir.length() < controls.maxDistance - 0.5) {
        const nextPos = camera.position.clone().addScaledVector(dir, 0.32);
        startCameraTween(nextPos, controls.target.clone(), 0.28);
      } else if (appState.scale === "molecular") {
        transitionToScale("tissue", appState.selectedId);
      } else if (appState.scale === "tissue") {
        transitionToScale("macro", appState.selectedId);
      }
    };

    document.getElementById("btn-peek-layer").onclick = () => {
      if (appState.scale !== "macro") return;
      const allIds = Object.keys(ANATOMY.structures);
      const curIdx = allIds.indexOf(appState.selectedId);
      const nextId = allIds[(curIdx + 1) % allIds.length];
      selectStructure(nextId, true);
    };

    const autoRotBtn = document.getElementById("btn-autorotate");
    autoRotBtn.onclick = () => {
      appState.autoRotate = !appState.autoRotate;
      controls.autoRotate = appState.autoRotate;
      controls.autoRotateSpeed = 1.4;
      autoRotBtn.classList.toggle("active", appState.autoRotate);
    };

    document.getElementById("btn-reset-cam").onclick = () => {
      if (appState.scale === "macro") {
        startCameraTween(new THREE.Vector3(3.25, 1.25, 4.15), new THREE.Vector3(0, 0, 0), 0.6);
      } else {
        startCameraTween(new THREE.Vector3(2.65, 1.65, 3.35), new THREE.Vector3(0, 0, 0), 0.6);
      }
    };

    // Export live Three.js ObjectLoader JSON (`eyeball.three.json`)
    document.getElementById("btn-export-json").onclick = () => {
      const targetObj =
        appState.scale === "macro" ? macro.root : appState.activeMicro.root;
      const jsonData = JSON.stringify(targetObj.toJSON(), null, 2);
      const blob = new Blob([jsonData], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `human-eyeball-${appState.scale}.three.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Initial Render Setup — stage name only, never a percent.
    if (pathLabel) pathLabel.textContent = ANATOMY.pathologies.none.stages[0];
    renderStructureTree();
    renderInspector();
    sync3DHighlights();
    updateScaleReadout();

    // Animation Loop
    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      const elapsed = clock.elapsedTime;

      if (pendingRaycast && !isPointerDragging) {
        pendingRaycast = false;
        performRaycast(pointerClientX, pointerClientY);
      }

      if (camTween) {
        camTween.elapsed += dt;
        const t = Math.min(1, camTween.elapsed / camTween.duration);
        const ease = 1 - Math.pow(1 - t, 4);
        camera.position.lerpVectors(camTween.startPos, camTween.endPos, ease);
        controls.target.lerpVectors(camTween.startTarget, camTween.endTarget, ease);
        if (t >= 1) camTween = null;
      }

      if (appState.scale === "macro") {
        macro.updateFrame(dt, elapsed);
      } else if (appState.activeMicro) {
        appState.activeMicro.update(elapsed);
      }

      controls.update();
      updateScaleReadout();
      renderer.render(scene, camera);
    }

    animate();
  }

  return { init };
})();
