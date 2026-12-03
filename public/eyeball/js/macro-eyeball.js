// High-Precision 3D Macro Human Eyeball Builder (Three.js + eyeball.three.json ObjectLoader integration)
window.MacroEyeballBuilder = (function () {
  // Procedural Texture: Detailed Human Iris (trabeculae, crypts, collarette, limbus)
  function createIrisTexture(THREE) {
    const size = 1024;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    const cx = size / 2;
    const cy = size / 2;
    const maxR = size * 0.49;

    // Base radial gradient (pupil edge at ~0.24 to limbus at 1.0)
    const baseGrad = ctx.createRadialGradient(cx, cy, maxR * 0.18, cx, cy, maxR);
    baseGrad.addColorStop(0.0, "#1a0f08");
    baseGrad.addColorStop(0.24, "#3b2310");
    baseGrad.addColorStop(0.36, "#9e6b2b"); // Amber collarette
    baseGrad.addColorStop(0.55, "#1f6d75"); // Teal-blue mid stroma
    baseGrad.addColorStop(0.84, "#154854");
    baseGrad.addColorStop(0.95, "#0b222c"); // Dark limbal ring
    baseGrad.addColorStop(1.0, "#07151c");
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, size, size);

    // Hundreds of radial undulating collagen stroma fibers
    for (let i = 0; i < 720; i++) {
      const baseAngle = (i / 720) * Math.PI * 2;
      const jitter = (Math.sin(i * 12.9898) * 0.5 + 0.5);
      const rStart = maxR * (0.22 + jitter * 0.06);
      const rEnd = maxR * (0.93 + (jitter - 0.5) * 0.05);
      const midAngle = baseAngle + Math.sin(i * 3.7) * 0.035;

      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(baseAngle) * rStart, cy + Math.sin(baseAngle) * rStart);
      ctx.quadraticCurveTo(
        cx + Math.cos(midAngle) * ((rStart + rEnd) * 0.52),
        cy + Math.sin(midAngle) * ((rStart + rEnd) * 0.52),
        cx + Math.cos(baseAngle) * rEnd,
        cy + Math.sin(baseAngle) * rEnd
      );
      const bright = i % 3 === 0;
      ctx.strokeStyle = bright
        ? `rgba(145, 225, 230, ${0.11 + jitter * 0.14})`
        : i % 5 === 0
        ? `rgba(235, 175, 92, ${0.12 + jitter * 0.14})`
        : `rgba(12, 35, 44, ${0.18 + jitter * 0.15})`;
      ctx.lineWidth = 1.0 + jitter * 2.1;
      ctx.stroke();
    }

    // Collarette zig-zag wreath around pupil-ciliary boundary
    ctx.beginPath();
    const wreathPts = 96;
    for (let i = 0; i <= wreathPts; i++) {
      const a = (i / wreathPts) * Math.PI * 2;
      const rad = maxR * (i % 2 === 0 ? 0.39 : 0.33) + Math.sin(i * 5.1) * 6;
      const x = cx + Math.cos(a) * rad;
      const y = cy + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "rgba(242, 188, 102, 0.38)";
    ctx.lineWidth = 3.2;
    ctx.stroke();

    // Fuchs' crypts (dark diamond-like stromal openings)
    for (let i = 0; i < 42; i++) {
      const a = (i / 42) * Math.PI * 2 + Math.sin(i * 9.2) * 0.08;
      const rMid = maxR * (0.44 + ((i * 7) % 11) * 0.032);
      ctx.save();
      ctx.translate(cx + Math.cos(a) * rMid, cy + Math.sin(a) * rMid);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(0, 0, maxR * 0.075, maxR * 0.018, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(9, 24, 30, 0.42)";
      ctx.fill();
      ctx.restore();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }

  // Procedural Texture: Retinal Fundus with Optic Disc Vascular Arcades
  function createRetinaTexture(THREE) {
    const w = 1024;
    const h = 512;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, "#b84527");
    grad.addColorStop(0.45, "#d85730");
    grad.addColorStop(0.85, "#c94825");
    grad.addColorStop(1.0, "#9e331c");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle RPE pigment mottling
    for (let i = 0; i < 1600; i++) {
      const x = ((Math.sin(i * 91.7) * 0.5 + 0.5) * w);
      const y = ((Math.cos(i * 47.3) * 0.5 + 0.5) * h);
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,165,110,0.05)" : "rgba(90,18,8,0.06)";
      ctx.beginPath();
      ctx.arc(x, y, 2 + (i % 6), 0, Math.PI * 2);
      ctx.fill();
    }

    // Branching retinal vessels radiating from posterior pole (bottom of theta UV)
    function branchVessel(x, y, angle, len, width, depth, isArtery) {
      if (depth <= 0 || width < 0.45) return;
      const nx = x + Math.cos(angle) * len;
      const ny = y + Math.sin(angle) * len;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(
        (x + nx) * 0.5 + Math.sin(depth * 3.1 + x * 0.02) * 8,
        (y + ny) * 0.5,
        nx,
        ny
      );
      ctx.strokeStyle = isArtery ? "rgba(235, 38, 38, 0.72)" : "rgba(128, 16, 42, 0.78)";
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      ctx.stroke();

      branchVessel(nx, ny, angle - 0.32, len * 0.78, width * 0.7, depth - 1, isArtery);
      branchVessel(nx, ny, angle + 0.28, len * 0.80, width * 0.72, depth - 1, isArtery);
    }

    for (let k = 0; k < 8; k++) {
      const startX = (k / 8) * w + 60;
      branchVessel(startX, h - 18, -Math.PI * 0.5 + (k % 2 === 0 ? 0.2 : -0.2), 68, 4.2, 5, k % 2 === 0);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    return tex;
  }

  // Procedural Texture: Porcelain Sclera with delicate Episcleral Capillaries
  function createScleraTexture(THREE) {
    const w = 1024;
    const h = 512;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, "#f8f6f2");
    grad.addColorStop(0.35, "#f4efe8");
    grad.addColorStop(0.8, "#eae1d6");
    grad.addColorStop(1.0, "#ded3c5");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle collagenous grain
    for (let i = 0; i < 900; i++) {
      const x = (Math.sin(i * 73.1) * 0.5 + 0.5) * w;
      const y = (Math.cos(i * 29.7) * 0.5 + 0.5) * h;
      ctx.fillStyle = "rgba(185, 168, 152, 0.07)";
      ctx.fillRect(x, y, 16, 1.5);
    }

    // Fine episcleral vessels
    function fineCapillary(x, y, ang, len, lw, d) {
      if (d <= 0) return;
      const nx = x + Math.cos(ang) * len;
      const ny = y + Math.sin(ang) * len;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(nx, ny);
      ctx.strokeStyle = "rgba(198, 62, 62, 0.24)";
      ctx.lineWidth = lw;
      ctx.stroke();
      fineCapillary(nx, ny, ang + 0.35, len * 0.76, lw * 0.7, d - 1);
      fineCapillary(nx, ny, ang - 0.28, len * 0.72, lw * 0.68, d - 1);
    }

    for (let i = 0; i < 10; i++) {
      fineCapillary((i / 10) * w + 35, h * 0.55, -1.2 + (i % 3) * 0.4, 42, 1.5, 4);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    return tex;
  }

  /**
   * Builds a watertight thick spherical shell aligned with Optical Axis = +Z:
   *   z = r * cos(theta), x = r * sin(theta) * cos(phi), y = r * sin(theta) * sin(phi)
   * Includes outer shell, inner shell, anterior/posterior rims, and solid radial cutaway walls!
   */
  function createThickSphericalShell(THREE, opts) {
    const {
      rInner,
      rOuter,
      thetaStart = 0,
      thetaEnd = Math.PI,
      phiStart = 0,
      phiLength = Math.PI * 2,
      wSeg = 64,
      hSeg = 40
    } = opts;

    const isCut = phiLength < Math.PI * 2 - 1e-4;
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];

    function sph(r, theta, phi) {
      const st = Math.sin(theta);
      return [r * st * Math.cos(phi), r * st * Math.sin(phi), r * Math.cos(theta)];
    }

    // 1. Outer & Inner concentric surfaces
    function addSurface(r, outwardSign) {
      const baseIdx = positions.length / 3;
      for (let iy = 0; iy <= hSeg; iy++) {
        const v = iy / hSeg;
        const theta = thetaStart + v * (thetaEnd - thetaStart);
        for (let ix = 0; ix <= wSeg; ix++) {
          const u = ix / wSeg;
          const phi = phiStart + u * phiLength;
          const [x, y, z] = sph(r, theta, phi);
          positions.push(x, y, z);
          const invR = outwardSign / (r || 1);
          normals.push(x * invR, y * invR, z * invR);
          uvs.push(u, v);
        }
      }
      const row = wSeg + 1;
      for (let iy = 0; iy < hSeg; iy++) {
        for (let ix = 0; ix < wSeg; ix++) {
          const a = baseIdx + iy * row + ix;
          const b = a + 1;
          const c = a + row;
          const d = c + 1;
          if (outwardSign > 0) {
            indices.push(a, c, b, b, c, d);
          } else {
            indices.push(a, b, c, b, d, c);
          }
        }
      }
    }

    addSurface(rOuter, 1);
    addSurface(rInner, -1);

    // 2. Theta ring caps (anterior & posterior openings if sin(theta) > 0.005)
    function addThetaCap(theta, normalThetaSign) {
      if (Math.sin(theta) < 0.004) return;
      const baseIdx = positions.length / 3;
      for (let ix = 0; ix <= wSeg; ix++) {
        const u = ix / wSeg;
        const phi = phiStart + u * phiLength;
        const pOut = sph(rOuter, theta, phi);
        const pIn = sph(rInner, theta, phi);
        // Tangent along theta gives cap normal
        const nt = [
          Math.cos(theta) * Math.cos(phi) * normalThetaSign,
          Math.cos(theta) * Math.sin(phi) * normalThetaSign,
          -Math.sin(theta) * normalThetaSign
        ];
        positions.push(...pOut, ...pIn);
        normals.push(...nt, ...nt);
        uvs.push(u, 0, u, 1);
      }
      for (let ix = 0; ix < wSeg; ix++) {
        const a = baseIdx + ix * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        if (normalThetaSign < 0) {
          indices.push(a, b, c, b, d, c);
        } else {
          indices.push(a, c, b, b, c, d);
        }
      }
    }

    addThetaCap(thetaStart, -1);
    addThetaCap(thetaEnd, 1);

    // 3. Radial Cutaway Cross-Section Walls (at phiStart and phiStart + phiLength)
    if (isCut) {
      function addPhiWall(phi, phiNormalSign) {
        const baseIdx = positions.length / 3;
        const nx = -Math.sin(phi) * phiNormalSign;
        const ny = Math.cos(phi) * phiNormalSign;
        const nz = 0;
        for (let iy = 0; iy <= hSeg; iy++) {
          const v = iy / hSeg;
          const theta = thetaStart + v * (thetaEnd - thetaStart);
          const pOut = sph(rOuter, theta, phi);
          const pIn = sph(rInner, theta, phi);
          positions.push(...pOut, ...pIn);
          normals.push(nx, ny, nz, nx, ny, nz);
          uvs.push(0.5, v, 0.5, v);
        }
        for (let iy = 0; iy < hSeg; iy++) {
          const a = baseIdx + iy * 2;
          const b = a + 1;
          const c = a + 2;
          const d = a + 3;
          if (phiNormalSign < 0) {
            indices.push(a, c, b, b, c, d);
          } else {
            indices.push(a, b, c, b, d, c);
          }
        }
      }
      addPhiWall(phiStart, -1);
      addPhiWall(phiStart + phiLength, 1);
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geom.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geom.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geom.setIndex(indices);
    return geom;
  }

  /**
   * Builds a solid/wedged Vitreous Hydrogel Body with anterior Hyaloid Fossa concavity for the lens
   */
  function createVitreousGeometry(THREE, isCutaway) {
    const phiStart = isCutaway ? 3.38 : 0;
    const phiLength = isCutaway ? 2.66 : Math.PI * 2;
    const rSphere = 1.015;

    // Profile in (rho, z) from posterior pole (-rSphere) up to anterior hyaloid fossa
    const profile = [];
    const steps = 36;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const theta = Math.PI - t * (Math.PI - 0.66); // posterior pole up to ora serrata
      const rho = rSphere * Math.sin(theta);
      const z = rSphere * Math.cos(theta);
      profile.push([rho, z]);
    }
    // Curve inward along posterior lens fossa toward optical axis (rho -> 0, z -> +0.29)
    const rimRho = profile[profile.length - 1][0];
    const rimZ = profile[profile.length - 1][1];
    for (let j = 1; j <= 12; j++) {
      const u = j / 12;
      const rho = rimRho * (1 - u);
      const z = rimZ * (1 - u) + 0.29 * u - Math.sin(u * Math.PI) * 0.14;
      profile.push([rho, z]);
    }

    const wSeg = 52;
    const hSeg = profile.length - 1;
    const positions = [];
    const normals = [];
    const indices = [];

    for (let iy = 0; iy <= hSeg; iy++) {
      const [rho, z] = profile[iy];
      for (let ix = 0; ix <= wSeg; ix++) {
        const phi = phiStart + (ix / wSeg) * phiLength;
        const x = rho * Math.cos(phi);
        const y = rho * Math.sin(phi);
        positions.push(x, y, z);
        const len = Math.hypot(x, y, z) || 1;
        normals.push(x / len, y / len, z / len);
      }
    }

    const row = wSeg + 1;
    for (let iy = 0; iy < hSeg; iy++) {
      for (let ix = 0; ix < wSeg; ix++) {
        const a = iy * row + ix;
        const b = a + 1;
        const c = a + row;
        const d = c + 1;
        indices.push(a, b, c, b, d, c);
      }
    }

    // Add flat sagittal hydrogel cut faces if cutaway
    if (isCutaway) {
      function addWedgeFace(phi, sign) {
        const centerIdx = positions.length / 3;
        const nx = -Math.sin(phi) * sign;
        const ny = Math.cos(phi) * sign;
        positions.push(0, 0, -0.22);
        normals.push(nx, ny, 0);
        for (let iy = 0; iy <= hSeg; iy++) {
          const [rho, z] = profile[iy];
          positions.push(rho * Math.cos(phi), rho * Math.sin(phi), z);
          normals.push(nx, ny, 0);
        }
        for (let iy = 0; iy < hSeg; iy++) {
          const p1 = centerIdx + 1 + iy;
          const p2 = p1 + 1;
          if (sign > 0) indices.push(centerIdx, p1, p2);
          else indices.push(centerIdx, p2, p1);
        }
      }
      addWedgeFace(phiStart, -1);
      addWedgeFace(phiStart + phiLength, 1);
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geom.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geom.setIndex(indices);
    geom.computeVertexNormals();
    return geom;
  }

  /**
   * Builds asymmetric biconvex Crystalline Lens (flatter anterior, steeper posterior)
   * with live Accommodation thickness parameter (0 = relaxed far, 1 = accommodated near)
   */
  function createLensGeometry(THREE, accommodation = 0.15) {
    const eqRadius = 0.455 - accommodation * 0.035;
    const antThickness = 0.19 + accommodation * 0.065;
    const postThickness = 0.25 + accommodation * 0.045;

    const pts = [];
    const n = 40;
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI; // 0 (posterior pole) -> PI/2 (equator) -> PI (anterior pole)
      const sinA = Math.sin(a);
      const cosA = Math.cos(a);
      const r = eqRadius * Math.pow(sinA, 0.92);
      const z = cosA < 0 ? -cosA * antThickness : -cosA * postThickness;
      pts.push(new THREE.Vector2(r, z));
    }
    const lathe = new THREE.LatheGeometry(pts, 56);
    lathe.rotateX(Math.PI / 2); // Align lathe Y-axis onto Optical +Z axis
    lathe.computeVertexNormals();
    return lathe;
  }

  /**
   * Builds annular Iris disc with live Pupil Light Reflex radius & slight anterior lens-bow cone
   */
  function createIrisGeometry(THREE, pupilLevel = 0.45, isCutaway = true) {
    // pupilLevel: 0 = dilated dark (r=0.25), 1 = constricted bright light (r=0.095)
    const rInner = 0.245 - pupilLevel * 0.145;
    const rOuter = 0.565;
    const phiStart = isCutaway ? 1.52 : 0;
    const phiLength = isCutaway ? Math.PI * 2 - 1.25 : Math.PI * 2;

    const rSeg = 22;
    const pSeg = 72;
    const positions = [];
    const uvs = [];
    const indices = [];

    // Slight forward physiological bow over anterior lens pole + thickness
    for (let side = 0; side < 2; side++) {
      const zShift = side === 0 ? 0.016 : -0.016;
      for (let ir = 0; ir <= rSeg; ir++) {
        const vr = ir / rSeg;
        const r = rInner + vr * (rOuter - rInner);
        const bow = Math.sin((1 - vr) * Math.PI * 0.65) * 0.038;
        for (let ip = 0; ip <= pSeg; ip++) {
          const up = ip / pSeg;
          const phi = phiStart + up * phiLength;
          const x = r * Math.cos(phi);
          const y = r * Math.sin(phi);
          positions.push(x, y, bow + zShift);
          // Map onto circular iris texture
          const texR = 0.22 + vr * 0.76;
          uvs.push(0.5 + 0.49 * texR * Math.cos(phi), 0.5 + 0.49 * texR * Math.sin(phi));
        }
      }
    }

    const row = pSeg + 1;
    const stride = (rSeg + 1) * row;
    for (let side = 0; side < 2; side++) {
      const base = side * stride;
      for (let ir = 0; ir < rSeg; ir++) {
        for (let ip = 0; ip < pSeg; ip++) {
          const a = base + ir * row + ip;
          const b = a + 1;
          const c = a + row;
          const d = c + 1;
          if (side === 0) indices.push(a, b, c, b, d, c);
          else indices.push(a, c, b, b, c, d);
        }
      }
    }

    // Inner pupillary ruff rim
    for (let ip = 0; ip < pSeg; ip++) {
      const f0 = ip;
      const f1 = ip + 1;
      const b0 = stride + ip;
      const b1 = stride + ip + 1;
      indices.push(f0, b0, f1, f1, b0, b1);
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geom.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geom.setIndex(indices);
    geom.computeVertexNormals();
    return geom;
  }

  /**
   * Builds Ciliary Body pleated processes + Zonular Suspensory Ligament fibers
   */
  function createCiliaryAndZonules(THREE, isCutaway, accommodation = 0.15) {
    const group = new THREE.Group();
    group.name = "CiliaryAndZonules";
    group.userData = { structureId: "ciliary" };

    const phiStart = isCutaway ? 1.72 : 0;
    const phiLength = isCutaway ? Math.PI * 2 - 1.48 : Math.PI * 2;

    const ciliaryMat = new THREE.MeshStandardMaterial({
      color: 0x8f1d38,
      roughness: 0.48,
      metalness: 0.04,
      side: THREE.DoubleSide
    });

    // Base muscular ring (pars plana + pars plicata)
    const ringShell = createThickSphericalShell(THREE, {
      rInner: 0.985,
      rOuter: 1.065,
      thetaStart: 0.50,
      thetaEnd: 0.72,
      phiStart,
      phiLength,
      wSeg: 56,
      hSeg: 14
    });
    const baseMesh = new THREE.Mesh(ringShell, ciliaryMat);
    baseMesh.userData = { structureId: "ciliary" };
    group.add(baseMesh);

    // Pleated Ciliary Processes + Zonule Suspensory Strands
    const processCount = isCutaway ? 48 : 64;
    const finGeom = new THREE.ConeGeometry(0.026, 0.22, 7);
    finGeom.rotateZ(Math.PI / 2);

    const zonulePositions = [];
    const eqLensR = 0.448 - accommodation * 0.032;

    for (let i = 0; i < processCount; i++) {
      const u = i / Math.max(1, processCount - 1);
      const phi = phiStart + u * phiLength;
      const cosP = Math.cos(phi);
      const sinP = Math.sin(phi);

      const procMesh = new THREE.Mesh(finGeom, ciliaryMat);
      const rMid = 0.65 - accommodation * 0.02;
      procMesh.position.set(cosP * rMid, sinP * rMid, 0.72);
      procMesh.rotation.z = phi;
      procMesh.scale.set(1.0, 0.65, 1.35);
      procMesh.userData = { structureId: "ciliary" };
      group.add(procMesh);

      // Anterior & posterior zonule attachment strands from ciliary process to lens equator
      const cX = cosP * (0.58 - accommodation * 0.02);
      const cY = sinP * (0.58 - accommodation * 0.02);
      const lX = cosP * eqLensR;
      const lY = sinP * eqLensR;

      zonulePositions.push(cX, cY, 0.71, lX, lY, 0.60);
      zonulePositions.push(cX, cY, 0.66, lX, lY, 0.52);
    }

    const zonuleGeom = new THREE.BufferGeometry();
    zonuleGeom.setAttribute("position", new THREE.Float32BufferAttribute(zonulePositions, 3));
    const zonuleMat = new THREE.LineBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.72
    });
    const zonuleLines = new THREE.LineSegments(zonuleGeom, zonuleMat);
    zonuleLines.userData = { structureId: "ciliary" };
    group.add(zonuleLines);

    return group;
  }

  /**
   * Builds posterior Optic Nerve Stalk (dural sheath, pial fascicles, Central Retinal Artery/Vein)
   */
  function createOpticNerveStalk(THREE) {
    const group = new THREE.Group();
    group.name = "OpticNerveStalk";
    group.userData = { structureId: "optic_nerve" };

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.30, -0.02, -1.09),
      new THREE.Vector3(0.41, -0.04, -1.42),
      new THREE.Vector3(0.56, -0.07, -1.88),
      new THREE.Vector3(0.76, -0.10, -2.35)
    ]);

    // Outer Dural Meningeal Sheath
    const sheathGeom = new THREE.TubeGeometry(curve, 32, 0.195, 24, false);
    const sheathMat = new THREE.MeshStandardMaterial({
      color: 0xe7dfd3,
      roughness: 0.52,
      side: THREE.DoubleSide
    });
    const sheathMesh = new THREE.Mesh(sheathGeom, sheathMat);
    sheathMesh.userData = { structureId: "optic_nerve" };
    group.add(sheathMesh);

    // Myelinated Neural Core exposed at posterior cut end
    const coreGeom = new THREE.TubeGeometry(curve, 32, 0.148, 20, false);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0x3b2f06,
      roughness: 0.42
    });
    const coreMesh = new THREE.Mesh(coreGeom, coreMat);
    coreMesh.userData = { structureId: "optic_nerve" };
    group.add(coreMesh);

    //Posterior cut face showing Central Retinal Artery (red) & Vein (blue)
    const endPt = curve.getPoint(1);
    const tangent = curve.getTangent(1);
    const capGroup = new THREE.Group();
    capGroup.position.copy(endPt);
    capGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent.clone().normalize());

    const capDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.15, 0.015, 24),
      new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.4 })
    );
    capDisc.userData = { structureId: "optic_nerve" };
    capGroup.add(capDisc);

    const artMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.026, 0.026, 0.03, 14),
      new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3 })
    );
    artMesh.position.set(-0.03, 0.008, 0);
    artMesh.userData = { structureId: "optic_nerve" };
    capGroup.add(artMesh);

    const veinMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 0.03, 14),
      new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.3 })
    );
    veinMesh.position.set(0.032, 0.008, 0.01);
    veinMesh.userData = { structureId: "optic_nerve" };
    capGroup.add(veinMesh);

    group.add(capGroup);
    return group;
  }

  /**
   * Builds the 4 Extraocular Rectus Muscles + glistening white tendinous insertions
   */
  function createExtraocularMuscles(THREE, isCutaway) {
    const group = new THREE.Group();
    group.name = "ExtraocularMuscles";
    group.userData = { structureId: "muscles" };

    const muscleMat = new THREE.MeshStandardMaterial({
      color: 0xb92b3a,
      roughness: 0.46,
      metalness: 0.04
    });
    const tendonMat = new THREE.MeshStandardMaterial({
      color: 0xf4efe9,
      roughness: 0.30,
      metalness: 0.05
    });

    // Angles around globe: Superior (+Y: PI/2), Inferior (-Y: -PI/2), Medial (0), Lateral (PI)
    const specs = [
      { name: "SuperiorRectus", phi: Math.PI * 0.56, cutHide: false },
      { name: "InferiorRectus", phi: -Math.PI * 0.5, cutHide: false },
      { name: "TemporalRectus", phi: Math.PI, cutHide: false },
      { name: "NasalRectus", phi: -0.08, cutHide: false }
    ];

    specs.forEach((spec) => {
      // Skip placing a strap across the open cutaway window if it overlaps [0.18, 1.85]
      if (isCutaway && spec.phi > 0.15 && spec.phi < 1.82) return;

      const cp = Math.cos(spec.phi);
      const sp = Math.sin(spec.phi);

      const strapCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(cp * 0.99, sp * 0.99, 0.68),
        new THREE.Vector3(cp * 1.22, sp * 1.22, 0.22),
        new THREE.Vector3(cp * 1.24, sp * 1.24, -0.45),
        new THREE.Vector3(cp * 1.05, sp * 1.05, -1.35),
        new THREE.Vector3(cp * 0.86, sp * 0.86, -2.05)
      ]);

      // Muscle belly
      const bellyCurve = new THREE.CatmullRomCurve3(strapCurve.getPoints(16).slice(3));
      const bellyGeom = new THREE.TubeGeometry(bellyCurve, 28, 0.115, 14, false);
      // Flatten radially into anatomical strap
      const pos = bellyGeom.attributes.position;
      const v = new THREE.Vector3();
      const radial = new THREE.Vector3(cp, sp, 0).normalize();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        const centerline = bellyCurve.getPointAt(Math.min(1, Math.floor(i / 15) / 28));
        const delta = v.clone().sub(centerline);
        const rComp = delta.dot(radial);
        v.addScaledVector(radial, -rComp * 0.58);
        pos.setXYZ(i, v.x, v.y, v.z);
      }
      bellyGeom.computeVertexNormals();

      const bellyMesh = new THREE.Mesh(bellyGeom, muscleMat);
      bellyMesh.userData = { structureId: "muscles" };
      group.add(bellyMesh);

      // Anterior Tendon Insertion onto Sclera
      const tendonCurve = new THREE.CatmullRomCurve3(strapCurve.getPoints(16).slice(0, 5));
      const tendonGeom = new THREE.TubeGeometry(tendonCurve, 12, 0.088, 12, false);
      const tPos = tendonGeom.attributes.position;
      for (let i = 0; i < tPos.count; i++) {
        v.fromBufferAttribute(tPos, i);
        const centerline = tendonCurve.getPointAt(Math.min(1, Math.floor(i / 13) / 12));
        const delta = v.clone().sub(centerline);
        const rComp = delta.dot(radial);
        v.addScaledVector(radial, -rComp * 0.72);
        tPos.setXYZ(i, v.x, v.y, v.z);
      }
      tendonGeom.computeVertexNormals();
      const tendonMesh = new THREE.Mesh(tendonGeom, tendonMat);
      tendonMesh.userData = { structureId: "muscles" };
      group.add(tendonMesh);
    });

    return group;
  }

  /**
   * Main builder returning { root, structureNodes, rebuildDynamic, toThreeJSON }
   */
  function build(THREE, initialState = {}) {
    const irisTex = createIrisTexture(THREE);
    const retinaTex = createRetinaTexture(THREE);
    const scleraTex = createScleraTexture(THREE);

    const state = {
      viewMode: initialState.viewMode || "cutaway", // 'cutaway' | 'whole' | 'exploded'
      pupilLight: initialState.pupilLight ?? 0.45,
      accommodation: initialState.accommodation ?? 0.18,
      pathology: initialState.pathology || "none", // 'none' | 'pvd' | 'cataract' | 'retinal_detachment' | 'epiretinal_membrane' | 'macular_hole'
      pathologySeverity: initialState.pathologySeverity ?? 0.0
    };

    const root = new THREE.Group();
    root.name = "MacroHumanEyeball";

    // Parse base landmarks (Macula/Fovea & Optic Disc Head) directly from eyeball.three.json via THREE.ObjectLoader!
    const loader = new THREE.ObjectLoader();
    const jsonParsedRoot = loader.parse(window.EYEBALL_THREE_JSON);

    const structureGroups = {};
    Object.keys(window.EYEBALL_ANATOMY.structures).forEach((id) => {
      const g = new THREE.Group();
      g.name = `Struct_${id}`;
      g.userData = { structureId: id, basePosition: new THREE.Vector3(0, 0, 0) };
      structureGroups[id] = g;
      root.add(g);
    });

    // Attach ObjectLoader-parsed Macula/Fovea & Optic Disc meshes into their respective structure groups
    jsonParsedRoot.children.slice().forEach((child) => {
      const sid = child.userData && child.userData.structureId;
      if (sid && structureGroups[sid]) {
        if (child.name === "MaculaAndFovea") {
          child.position.set(-0.14, -0.02, -1.006);
          child.lookAt(0, 0, 0);
        } else if (child.name === "OpticDiscHead") {
          child.position.set(0.27, -0.02, -0.978);
          child.lookAt(0, 0, 0);
          child.rotateX(Math.PI / 2);
        }
        child.traverse((n) => {
          n.userData = { ...n.userData, structureId: sid };
        });
        structureGroups[sid].add(child);
      }
    });

    // Shared PBR Materials
    const materials = {
      sclera: new THREE.MeshPhysicalMaterial({
        map: scleraTex,
        color: 0xffffff,
        roughness: 0.36,
        metalness: 0.0,
        clearcoat: 0.45,
        clearcoatRoughness: 0.22,
        side: THREE.DoubleSide
      }),
      choroid: new THREE.MeshStandardMaterial({
        color: 0x5c1424,
        roughness: 0.56,
        metalness: 0.05,
        side: THREE.DoubleSide
      }),
      retina: new THREE.MeshStandardMaterial({
        map: retinaTex,
        color: 0xffb396,
        roughness: 0.44,
        metalness: 0.02,
        side: THREE.DoubleSide
      }),
      cornea: new THREE.MeshPhysicalMaterial({
        color: 0xdff6ff,
        roughness: 0.04,
        metalness: 0.0,
        transmission: 0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        envMapIntensity: 1.9,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
        side: THREE.DoubleSide
      }),
      iris: new THREE.MeshStandardMaterial({
        map: irisTex,
        bumpMap: irisTex,
        bumpScale: 0.018,
        roughness: 0.52,
        metalness: 0.04,
        side: THREE.DoubleSide
      }),
      lens: new THREE.MeshPhysicalMaterial({
        color: 0xe6f7ff,
        roughness: 0.06,
        metalness: 0.0,
        transmission: 0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 1.6,
        transparent: true,
        opacity: 0.44,
        side: THREE.DoubleSide
      }),
      vitreous: new THREE.MeshPhysicalMaterial({
        color: 0xa5f3fc,
        roughness: 0.12,
        metalness: 0.0,
        transmission: 0,
        clearcoat: 0.7,
        envMapIntensity: 1.2,
        transparent: true,
        opacity: 0.20,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    };

    const sharedMaterialSet = new Set(Object.values(materials));

    // Pre-allocated scratch vectors for zero-GC updateFrame
    const _zeroVec = new THREE.Vector3(0, 0, 0);
    const _pupilOrigin = new THREE.Vector3(0, 0, 0.85);
    const _rayDir = new THREE.Vector3();
    const _explodeTargets = {};
    Object.keys(structureGroups).forEach((id) => {
      const meta = window.EYEBALL_ANATOMY.structures[id];
      _explodeTargets[id] = meta.explodeOffset
        ? new THREE.Vector3(...meta.explodeOffset)
        : _zeroVec;
    });

    // Static Optic Nerve Stalk
    structureGroups.optic_nerve.add(createOpticNerveStalk(THREE));

    function disposeNodeResources(obj) {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (let i = 0; i < mats.length; i++) {
          if (!sharedMaterialSet.has(mats[i])) mats[i].dispose();
        }
      }
    }

    function clearDisposableGroup(grp, preserveJSONNodes = false) {
      grp.children.slice().forEach((child) => {
        if (preserveJSONNodes && (child.name === "MaculaAndFovea" || child.name === "OpticDiscHead" || child.name === "OpticNerveStalk")) {
          return;
        }
        grp.remove(child);
        child.traverse(disposeNodeResources);
      });
    }

    function rebuildStaticShells() {
      const isCutaway = state.viewMode !== "whole";
      const shellPhiStart = isCutaway ? 1.85 : 0;
      const shellPhiLen = isCutaway ? Math.PI * 2 - 1.67 : Math.PI * 2;

      // 1. Sclera
      clearDisposableGroup(structureGroups.sclera);
      const scleraMesh = new THREE.Mesh(
        createThickSphericalShell(THREE, {
          rInner: 1.125,
          rOuter: 1.20,
          thetaStart: 0.50,
          thetaEnd: 2.94,
          phiStart: shellPhiStart,
          phiLength: shellPhiLen,
          wSeg: 68,
          hSeg: 46
        }),
        materials.sclera
      );
      scleraMesh.userData = { structureId: "sclera" };
      structureGroups.sclera.add(scleraMesh);

      // 2. Choroid
      clearDisposableGroup(structureGroups.choroid);
      const choroidMesh = new THREE.Mesh(
        createThickSphericalShell(THREE, {
          rInner: 1.072,
          rOuter: 1.121,
          thetaStart: 0.52,
          thetaEnd: 2.93,
          phiStart: shellPhiStart,
          phiLength: shellPhiLen,
          wSeg: 64,
          hSeg: 44
        }),
        materials.choroid
      );
      choroidMesh.userData = { structureId: "choroid" };
      structureGroups.choroid.add(choroidMesh);

      // 3. Retina Base Shell (preserve overlay if present, re-added by rebuildRetinaPathology)
      clearDisposableGroup(structureGroups.retina);
      const retinaMesh = new THREE.Mesh(
        createThickSphericalShell(THREE, {
          rInner: 1.024,
          rOuter: 1.068,
          thetaStart: 0.70,
          thetaEnd: 2.92,
          phiStart: shellPhiStart,
          phiLength: shellPhiLen,
          wSeg: 64,
          hSeg: 42
        }),
        materials.retina
      );
      retinaMesh.userData = { structureId: "retina" };
      structureGroups.retina.add(retinaMesh);

      // 4. Cornea (protruding dome centered at z = +0.526 so limbus joins sclera seamlessly)
      clearDisposableGroup(structureGroups.cornea);
      const corneaPhiStart = isCutaway ? 1.92 : 0;
      const corneaPhiLen = isCutaway ? Math.PI * 2 - 1.80 : Math.PI * 2;
      const corneaMesh = new THREE.Mesh(
        createThickSphericalShell(THREE, {
          rInner: 0.735,
          rOuter: 0.782,
          thetaStart: 0.0,
          thetaEnd: 0.832,
          phiStart: corneaPhiStart,
          phiLength: corneaPhiLen,
          wSeg: 56,
          hSeg: 28
        }),
        materials.cornea
      );
      corneaMesh.position.set(0, 0, 0.526);
      corneaMesh.userData = { structureId: "cornea" };
      structureGroups.cornea.add(corneaMesh);

      // 9. Extraocular Rectus Muscles
      clearDisposableGroup(structureGroups.muscles);
      structureGroups.muscles.add(createExtraocularMuscles(THREE, isCutaway));
    }

    function rebuildIris() {
      const isCutaway = state.viewMode !== "whole";
      clearDisposableGroup(structureGroups.iris);
      const irisMesh = new THREE.Mesh(
        createIrisGeometry(THREE, state.pupilLight, isCutaway),
        materials.iris
      );
      irisMesh.position.set(0, 0, 0.855);
      irisMesh.userData = { structureId: "iris" };
      structureGroups.iris.add(irisMesh);
    }

    const _clearLensCol = new THREE.Color(0xe6f7ff);
    const _catLensCol = new THREE.Color(0xd99b38);

    function rebuildLensAndCiliary() {
      const isCutaway = state.viewMode !== "whole";
      clearDisposableGroup(structureGroups.lens);
      const catSev = state.pathology === "cataract" ? state.pathologySeverity : 0;
      materials.lens.color.copy(_clearLensCol).lerp(_catLensCol, catSev * 0.92);
      materials.lens.opacity = 0.44 + catSev * 0.52;
      materials.lens.roughness = 0.06 + catSev * 0.62;
      materials.lens.clearcoat = 1.0 - catSev * 0.7;

      const lensMesh = new THREE.Mesh(
        createLensGeometry(THREE, state.accommodation),
        materials.lens
      );
      lensMesh.position.set(0, 0, 0.565);
      lensMesh.userData = { structureId: "lens" };
      structureGroups.lens.add(lensMesh);

      if (catSev > 0.04) {
        structureGroups.lens.add(createCataractOverlay(THREE, catSev, state.accommodation));
      }

      clearDisposableGroup(structureGroups.ciliary);
      structureGroups.ciliary.add(createCiliaryAndZonules(THREE, isCutaway, state.accommodation));
    }

    function rebuildVitreousAndPVD() {
      const isCutaway = state.viewMode !== "whole";
      clearDisposableGroup(structureGroups.vitreous);
      const pvdSev = state.pathology === "pvd" ? state.pathologySeverity : 0;
      const vitScaleZ = 1.0 - Math.max(0, pvdSev - 0.32) * 0.56;
      const vitMesh = new THREE.Mesh(createVitreousGeometry(THREE, isCutaway), materials.vitreous);
      vitMesh.userData = { structureId: "vitreous" };
      if (vitScaleZ < 0.999) {
        vitMesh.scale.set(1.0 - (1.0 - vitScaleZ) * 0.16, 1.0 - (1.0 - vitScaleZ) * 0.16, vitScaleZ);
        vitMesh.position.z = (1.0 - vitScaleZ) * 0.36;
      }
      structureGroups.vitreous.add(vitMesh);

      floaterItems = [];
      if (pvdSev > 0.02) {
        structureGroups.vitreous.add(createPVDFloaterOverlay(THREE, pvdSev, vitScaleZ));
      }
    }

    function rebuildRetinaPathology() {
      rdBillowMesh = null;
      const existing = structureGroups.retina.getObjectByName("RetinalDetachmentOverlay");
      if (existing) {
        structureGroups.retina.remove(existing);
        existing.traverse(disposeNodeResources);
      }
      if (state.pathology === "retinal_detachment" && state.pathologySeverity > 0.03) {
        structureGroups.retina.add(createRetinalDetachmentOverlay(THREE, state.pathologySeverity));
      }
    }

    function rebuildFoveaPathology() {
      clearDisposableGroup(structureGroups.fovea, true);
      if (state.pathology === "epiretinal_membrane" && state.pathologySeverity > 0.03) {
        structureGroups.fovea.add(createEpiretinalMembraneOverlay(THREE, state.pathologySeverity));
      } else if (state.pathology === "macular_hole" && state.pathologySeverity > 0.03) {
        structureGroups.fovea.add(createMacularHoleOverlay(THREE, state.pathologySeverity));
      }
    }

    function rebuildGeometry() {
      rebuildStaticShells();
      rebuildIris();
      rebuildLensAndCiliary();
      rebuildVitreousAndPVD();
      rebuildRetinaPathology();
      rebuildFoveaPathology();
    }

    // Dynamic Pathology Overlay Builders
    let floaterItems = [];
    let rdBillowMesh = null;

    function createCataractOverlay(THREE, sev, accommodation) {
      const grp = new THREE.Group();
      grp.name = "CataractOverlay";
      grp.position.set(0, 0, 0.565);
      grp.userData = { structureId: "lens" };

      // 1. Nuclear Sclerotic Amber-Brown Opacity Core
      const coreGeo = createLensGeometry(THREE, accommodation);
      const coreMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(0xfbbf24).lerp(new THREE.Color(0x92400e), sev),
        emissive: 0x451a03,
        roughness: 0.75,
        transparent: true,
        opacity: Math.min(0.92, 0.20 + sev * 0.72)
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      coreMesh.scale.set(0.56 + sev * 0.16, 0.56 + sev * 0.16, 0.62 + sev * 0.14);
      coreMesh.userData = { structureId: "lens" };
      grp.add(coreMesh);

      // 2. Cortical Radial Spoke Opacities (cloudy milky wedges)
      const spokeMat = new THREE.MeshStandardMaterial({
        color: 0xfef3c7,
        emissive: 0x78350f,
        roughness: 0.85,
        transparent: true,
        opacity: Math.max(0, (sev - 0.15) * 0.82),
        side: THREE.DoubleSide
      });
      const spokeCount = 9;
      for (let i = 0; i < spokeCount; i++) {
        const a = (i / spokeCount) * Math.PI * 2 + 0.3;
        const wedge = new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.34, 4), spokeMat);
        wedge.scale.set(1.0, 1.0, 0.25);
        wedge.position.set(Math.cos(a) * 0.23, Math.sin(a) * 0.23, i % 2 === 0 ? 0.09 : -0.09);
        wedge.rotation.z = a + Math.PI / 2;
        wedge.userData = { structureId: "lens" };
        grp.add(wedge);
      }

      // 3. Light-Scattering Visual Rays (Mie scattering / glare instead of sharp focus)
      const rayPts = [];
      for (let r = -2; r <= 2; r++) {
        const yIn = r * 0.08;
        rayPts.push(0, yIn, 0.62, 0, yIn * 0.72, 0.0);
        const spread = sev * 0.42;
        rayPts.push(0, yIn * 0.72, 0.0, (r % 2 ? 0.14 : -0.14) * sev, yIn * 0.35 + spread * (r * 0.55), -1.35);
        rayPts.push(0, yIn * 0.72, 0.0, -0.09 * sev, yIn * 0.1 - spread * (r * 0.45), -1.35);
      }
      const rayGeo = new THREE.BufferGeometry();
      rayGeo.setAttribute("position", new THREE.Float32BufferAttribute(rayPts, 3));
      const rayMat = new THREE.LineBasicMaterial({
        color: 0xfde047,
        transparent: true,
        opacity: 0.25 + sev * 0.50
      });
      const rays = new THREE.LineSegments(rayGeo, rayMat);
      rays.userData = { structureId: "lens" };
      grp.add(rays);

      return grp;
    }

    function createRetinalDetachmentOverlay(THREE, sev) {
      const grp = new THREE.Group();
      grp.name = "RetinalDetachmentOverlay";
      grp.userData = { structureId: "retina" };

      // 1. Bullous Detached Neurosensory Retinal Fold billowing inward on exposed upper-left retinal wall
      const tMin = 1.68;
      const tMax = 2.68;
      const pMin = 2.02;
      const pMax = 3.22;
      const segU = 34;
      const segV = 34;
      const positions = [];
      const uvs = [];
      const indices = [];

      for (let iv = 0; iv <= segV; iv++) {
        const v = iv / segV;
        const theta = tMin + v * (tMax - tMin);
        for (let iu = 0; iu <= segU; iu++) {
          const u = iu / segU;
          const phi = pMin + u * (pMax - pMin);
          const env = Math.sin(u * Math.PI) * Math.sin(v * Math.PI);
          const folds = 1.0 + Math.sin(u * Math.PI * 5.0 + v * 2.5) * 0.14;
          const billow = env * env * folds * (0.06 + sev * 0.34);
          const r = 1.022 - billow;
          const st = Math.sin(theta);
          positions.push(r * st * Math.cos(phi), r * st * Math.sin(phi), r * Math.cos(theta));
          uvs.push(u, v);
        }
      }
      const row = segU + 1;
      for (let iv = 0; iv < segV; iv++) {
        for (let iu = 0; iu < segU; iu++) {
          const a = iv * row + iu;
          const b = a + 1;
          const c = a + row;
          const d = c + 1;
          indices.push(a, b, c, b, d, c);
        }
      }
      const billowGeo = new THREE.BufferGeometry();
      billowGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      billowGeo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
      billowGeo.setIndex(indices);
      billowGeo.computeVertexNormals();

      const billowMat = new THREE.MeshPhysicalMaterial({
        color: 0xfb923c,
        emissive: 0x431407,
        roughness: 0.36,
        clearcoat: 0.4,
        transparent: true,
        opacity: 0.94,
        side: THREE.DoubleSide
      });
      rdBillowMesh = new THREE.Mesh(billowGeo, billowMat);
      rdBillowMesh.userData = { structureId: "retina" };
      grp.add(rdBillowMesh);

      // 2. Translucent Subretinal Fluid Cushion between detached retina & choroid
      const fluidGeo = billowGeo.clone();
      const fPos = fluidGeo.attributes.position;
      for (let i = 0; i < fPos.count; i++) {
        const vx = fPos.getX(i);
        const vy = fPos.getY(i);
        const vz = fPos.getZ(i);
        const curR = Math.hypot(vx, vy, vz);
        const midR = (curR + 1.024) * 0.5;
        const sc = midR / (curR || 1);
        fPos.setXYZ(i, vx * sc, vy * sc, vz * sc);
      }
      fluidGeo.computeVertexNormals();
      const fluidMesh = new THREE.Mesh(
        fluidGeo,
        new THREE.MeshPhysicalMaterial({
          color: 0x38bdf8,
          roughness: 0.12,
          transparent: true,
          opacity: 0.36,
          side: THREE.DoubleSide,
          depthWrite: false
        })
      );
      fluidMesh.userData = { structureId: "retina" };
      grp.add(fluidMesh);

      // 3. Full-Thickness Horseshoe Retinal Tear exposing dark crimson RPE + Anterior Traction Flap
      const tearTheta = 1.98;
      const tearPhi = 2.45;
      const rTear = 1.015 - sev * 0.14;
      const tx = rTear * Math.sin(tearTheta) * Math.cos(tearPhi);
      const ty = rTear * Math.sin(tearTheta) * Math.sin(tearPhi);
      const tz = rTear * Math.cos(tearTheta);

      const tearGroup = new THREE.Group();
      tearGroup.position.set(tx, ty, tz);
      tearGroup.lookAt(0, 0, 0);

      const tearBreak = new THREE.Mesh(
        new THREE.CircleGeometry(0.065 + sev * 0.045, 20, 0, Math.PI * 1.45),
        new THREE.MeshBasicMaterial({ color: 0x7f1d1d, side: THREE.DoubleSide })
      );
      tearBreak.position.z = 0.012;
      tearBreak.userData = { structureId: "retina" };
      tearGroup.add(tearBreak);

      const tearRim = new THREE.Mesh(
        new THREE.TorusGeometry(0.068 + sev * 0.045, 0.011, 8, 24, Math.PI * 1.45),
        new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0x713f12 })
      );
      tearRim.position.z = 0.015;
      tearRim.userData = { structureId: "retina" };
      tearGroup.add(tearRim);

      const flap = new THREE.Mesh(
        new THREE.ConeGeometry(0.055, 0.11, 8),
        new THREE.MeshStandardMaterial({ color: 0xfdba74, side: THREE.DoubleSide })
      );
      flap.rotation.x = Math.PI * 0.35;
      flap.position.set(0, 0.02, 0.065);
      flap.userData = { structureId: "retina" };
      tearGroup.add(flap);

      grp.add(tearGroup);

      // 4. Taut Vitreoretinal Traction Strand pulling from vitreous base onto the tear flap
      const strandCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(tx * 0.92, ty * 0.92, tz * 0.92),
        new THREE.Vector3(tx * 0.65, ty * 0.72, tz * 0.35 + 0.15),
        new THREE.Vector3(-0.35, 0.42, 0.42)
      ]);
      const strandMesh = new THREE.Mesh(
        new THREE.TubeGeometry(strandCurve, 18, 0.012, 7, false),
        new THREE.MeshStandardMaterial({
          color: 0xe0f2fe,
          emissive: 0x0284c7,
          transparent: true,
          opacity: 0.78
        })
      );
      strandMesh.userData = { structureId: "vitreous" };
      grp.add(strandMesh);

      return grp;
    }

    function createEpiretinalMembraneOverlay(THREE, sev) {
      const grp = new THREE.Group();
      grp.name = "EpiretinalMembraneOverlay";
      grp.position.set(-0.14, -0.02, -0.996);
      grp.lookAt(0, 0, 0);
      grp.userData = { structureId: "fovea" };

      // 1. Glistening Fibrocellular Cellophane Sheet over Macula
      const sheetGeo = new THREE.CircleGeometry(0.14 + sev * 0.15, 40);
      const sPos = sheetGeo.attributes.position;
      for (let i = 0; i < sPos.count; i++) {
        const x = sPos.getX(i);
        const y = sPos.getY(i);
        const r = Math.hypot(x, y);
        const ang = Math.atan2(y, x);
        const wrinkle = Math.sin(ang * 10.0) * 0.012 * sev * (r / 0.25);
        sPos.setZ(i, 0.012 + wrinkle - r * r * 0.18);
      }
      sheetGeo.computeVertexNormals();

      const sheetMat = new THREE.MeshPhysicalMaterial({
        color: 0xf1f5f9,
        emissive: 0x334155,
        roughness: 0.14,
        metalness: 0.18,
        clearcoat: 1.0,
        transparent: true,
        opacity: 0.24 + sev * 0.52,
        side: THREE.DoubleSide
      });
      const sheetMesh = new THREE.Mesh(sheetGeo, sheetMat);
      sheetMesh.userData = { structureId: "fovea" };
      grp.add(sheetMesh);

      // 2. Radial Contraction Striae (Surface Retinal Wrinkles) & Tortuous Kinked Vessels
      const striaMat = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        emissive: 0x475569,
        roughness: 0.22,
        transparent: true,
        opacity: 0.45 + sev * 0.48
      });
      const vesselMat = new THREE.MeshStandardMaterial({
        color: 0xdc2626,
        emissive: 0x450a0a,
        roughness: 0.35
      });

      const striaCount = 12;
      for (let i = 0; i < striaCount; i++) {
        const a = (i / striaCount) * Math.PI * 2;
        const len = 0.15 + sev * 0.16;
        const pts = [];
        for (let k = 0; k <= 6; k++) {
          const t = k / 6;
          const rr = 0.025 + t * len;
          const kink = Math.sin(t * Math.PI * 2.5 + i) * 0.016 * sev;
          pts.push(
            new THREE.Vector3(
              Math.cos(a) * rr - Math.sin(a) * kink,
              Math.sin(a) * rr + Math.cos(a) * kink,
              0.018 - rr * rr * 0.18
            )
          );
        }
        const curve = new THREE.CatmullRomCurve3(pts);
        const isVessel = i % 3 === 0;
        const tube = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 14, isVessel ? 0.0085 : 0.0055, 6, false),
          isVessel ? vesselMat : striaMat
        );
        tube.userData = { structureId: "fovea" };
        grp.add(tube);
      }

      return grp;
    }

    function createMacularHoleOverlay(THREE, sev) {
      const grp = new THREE.Group();
      grp.name = "MacularHoleOverlay";
      grp.position.set(-0.14, -0.02, -0.996);
      grp.lookAt(0, 0, 0);
      grp.userData = { structureId: "fovea" };

      const holeR = 0.022 + sev * 0.058;

      // 1. Swollen Cystoid Edematous Cuff encircling the foveal rim
      const cuffMat = new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        emissive: 0x78350f,
        roughness: 0.35
      });
      const cuff = new THREE.Mesh(
        new THREE.TorusGeometry(holeR + 0.024, 0.018 + sev * 0.014, 14, 32),
        cuffMat
      );
      cuff.position.z = 0.018;
      cuff.userData = { structureId: "fovea" };
      grp.add(cuff);

      const cystMat = new THREE.MeshPhysicalMaterial({
        color: 0xfde68a,
        roughness: 0.2,
        transparent: true,
        opacity: 0.85
      });
      for (let c = 0; c < 10; c++) {
        const a = (c / 10) * Math.PI * 2;
        const bead = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 8), cystMat);
        bead.position.set(Math.cos(a) * (holeR + 0.028), Math.sin(a) * (holeR + 0.028), 0.026);
        bead.userData = { structureId: "fovea" };
        grp.add(bead);
      }

      // 2. Full-Thickness Punched-Out Central Defect (exposing deep crimson RPE/Choroid floor)
      if (sev > 0.22) {
        const holeFloor = new THREE.Mesh(
          new THREE.CircleGeometry(holeR, 28),
          new THREE.MeshBasicMaterial({ color: 0x450a0a, side: THREE.DoubleSide })
        );
        holeFloor.position.z = 0.014;
        holeFloor.userData = { structureId: "fovea" };
        grp.add(holeFloor);

        const dotMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
        for (let d = 0; d < 5; d++) {
          const a = d * 1.4;
          const dot = new THREE.Mesh(new THREE.CircleGeometry(0.008, 10), dotMat);
          dot.position.set(Math.cos(a) * holeR * 0.45, Math.sin(a) * holeR * 0.45, 0.016);
          dot.userData = { structureId: "fovea" };
          grp.add(dot);
        }
      }

      // 3. Vitreomacular Traction (VMT) Cone + Lifted Operculum (Stages 3–4)
      const vmtMat = new THREE.MeshPhysicalMaterial({
        color: 0xe0f2fe,
        emissive: 0x0369a1,
        roughness: 0.2,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      const vmtCone = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 24, 1, true), vmtMat);
      vmtCone.rotation.x = -Math.PI / 2;
      vmtCone.position.z = 0.18 + Math.max(0, sev - 0.5) * 0.14;
      vmtCone.userData = { structureId: "vitreous" };
      grp.add(vmtCone);

      if (sev > 0.48) {
        const operculum = new THREE.Mesh(
          new THREE.CylinderGeometry(holeR * 0.68, holeR * 0.62, 0.018, 18),
          new THREE.MeshStandardMaterial({ color: 0xfdba74, emissive: 0x7c2d12 })
        );
        operculum.rotation.x = Math.PI / 2;
        operculum.position.z = 0.10 + (sev - 0.48) * 0.26;
        operculum.userData = { structureId: "fovea" };
        grp.add(operculum);
      }

      return grp;
    }

    function createPVDFloaterOverlay(THREE, pvd, vitScaleZ) {
      floaterItems = [];
      const grp = new THREE.Group();
      grp.name = "PVDFloaterOverlay";
      grp.userData = { structureId: "vitreous" };

      // 1. Detached Posterior Hyaloid Cortex Membrane (visible once PVD begins > 0.32)
      if (pvd > 0.32) {
        const detachRatio = (pvd - 0.32) / 0.68;
        const cortexGeo = new THREE.SphereGeometry(
          1.012,
          40,
          24,
          0,
          Math.PI * 2,
          Math.PI * 0.52,
          Math.PI * 0.48
        );
        cortexGeo.rotateX(Math.PI / 2);
        const cortexMat = new THREE.MeshPhysicalMaterial({
          color: 0xfde68a,
          emissive: 0x451a03,
          roughness: 0.25,
          transparent: true,
          opacity: 0.22 + detachRatio * 0.22,
          side: THREE.DoubleSide,
          depthWrite: false
        });
        const cortexMesh = new THREE.Mesh(cortexGeo, cortexMat);
        cortexMesh.scale.set(1.0 - (1.0 - vitScaleZ) * 0.16, 1.0 - (1.0 - vitScaleZ) * 0.16, vitScaleZ);
        cortexMesh.position.z = (1.0 - vitScaleZ) * 0.36;
        cortexMesh.userData = { structureId: "vitreous" };
        grp.add(cortexMesh);

        // 2. Classic Weiss Ring detaching forward from the Optic Disc (0.27, -0.02, -0.978)
        const weissMat = new THREE.MeshStandardMaterial({
          color: 0xfef08a,
          emissive: 0x713f12,
          roughness: 0.38
        });
        const weissRing = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.020, 12, 28), weissMat);
        weissRing.position.set(
          0.27 - detachRatio * 0.12,
          -0.02 + detachRatio * 0.04,
          -0.95 + detachRatio * 0.56
        );
        weissRing.rotation.set(0.18 * detachRatio, 0.25, 0.1);
        weissRing.userData = { structureId: "vitreous" };
        grp.add(weissRing);
        floaterItems.push({ mesh: weissRing, basePos: weissRing.position.clone(), phase: 0.5, amp: 0.025 });
      }

      // 3. Aggregated Collagen Floater Strands & Nodules + Retinal Shadow Projections
      const count = Math.max(3, Math.round(pvd * 14));
      const floaterMat = new THREE.MeshStandardMaterial({
        color: 0x475569,
        emissive: 0x1e293b,
        roughness: 0.65,
        transparent: true,
        opacity: 0.78
      });
      const shadowMat = new THREE.MeshBasicMaterial({
        color: 0x180502,
        transparent: true,
        opacity: 0.38 + pvd * 0.28,
        side: THREE.DoubleSide,
        depthWrite: false
      });

      const pupilOrigin = new THREE.Vector3(0, 0, 0.85);
      for (let i = 0; i < count; i++) {
        const angle = i * 2.39996; // Golden angle distribution inside posterior vitreous
        const rad = 0.12 + ((i * 7) % 10) * 0.045;
        const zDepth = -0.08 - ((i * 3) % 7) * 0.085 + Math.max(0, pvd - 0.35) * 0.22;
        const fx = Math.cos(angle) * rad;
        const fy = Math.sin(angle) * rad - 0.04;

        let fMesh;
        if (i % 2 === 0) {
          // Cobweb-like collagen fibril strand
          const c = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.09, -0.04, 0),
            new THREE.Vector3(0.0, 0.04, 0.03),
            new THREE.Vector3(0.08, -0.02, -0.02),
            new THREE.Vector3(0.13, 0.05, 0.02)
          ]);
          fMesh = new THREE.Mesh(new THREE.TubeGeometry(c, 12, 0.013, 6, false), floaterMat);
        } else {
          // Dense collagen nodule
          fMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.028, 0), floaterMat);
        }
        fMesh.position.set(fx, fy, zDepth);
        fMesh.userData = { structureId: "vitreous" };
        grp.add(fMesh);

        // Project shadow along optical ray from pupil onto posterior retinal sphere (r = 1.018)
        const rayDir = fMesh.position.clone().sub(pupilOrigin).normalize();
        // Ray-sphere intersection for sphere centered at origin, r = 1.018
        const b = pupilOrigin.dot(rayDir);
        const cVal = pupilOrigin.lengthSq() - 1.018 * 1.018;
        const disc = b * b - cVal;
        let shadowMesh = null;
        if (disc > 0) {
          const tHit = -b + Math.sqrt(disc);
          const hitPt = pupilOrigin.clone().addScaledVector(rayDir, tHit);
          shadowMesh = new THREE.Mesh(new THREE.CircleGeometry(0.052, 16), shadowMat);
          shadowMesh.position.copy(hitPt);
          shadowMesh.lookAt(0, 0, 0);
          shadowMesh.userData = { structureId: "retina" };
          grp.add(shadowMesh);
        }

        floaterItems.push({
          mesh: fMesh,
          shadow: shadowMesh,
          basePos: fMesh.position.clone(),
          phase: i * 1.37,
          amp: 0.035
        });
      }

      return grp;
    }

    rebuildGeometry();

    const structureEntries = Object.entries(structureGroups);

    // Zero-allocation exploded-view & floater drift interpolation each frame
    function updateFrame(dt, elapsed = 0) {
      const isExploded = state.viewMode === "exploded";
      const lerpAlpha = Math.min(1, dt * 7.5);
      for (let i = 0; i < structureEntries.length; i++) {
        const [id, grp] = structureEntries[i];
        const target = isExploded ? _explodeTargets[id] : _zeroVec;
        if (grp.position.distanceToSquared(target) > 1e-6) {
          grp.position.lerp(target, lerpAlpha);
        } else if (!grp.position.equals(target)) {
          grp.position.copy(target);
        }
      }

      if (floaterItems.length > 0) {
        const pupilLenSq = _pupilOrigin.lengthSq();
        for (let i = 0; i < floaterItems.length; i++) {
          const item = floaterItems[i];
          item.mesh.position.set(
            item.basePos.x + Math.sin(elapsed * 0.9 + item.phase) * item.amp,
            item.basePos.y + Math.cos(elapsed * 0.75 + item.phase) * item.amp,
            item.basePos.z + Math.sin(elapsed * 0.6 + item.phase * 1.5) * (item.amp * 0.5)
          );
          item.mesh.rotation.z = elapsed * 0.25 + item.phase;
          if (item.shadow) {
            _rayDir.subVectors(item.mesh.position, _pupilOrigin).normalize();
            const b = _pupilOrigin.dot(_rayDir);
            const cVal = pupilLenSq - 1.018 * 1.018;
            const disc = b * b - cVal;
            if (disc > 0) {
              const tHit = -b + Math.sqrt(disc);
              item.shadow.position.copy(_pupilOrigin).addScaledVector(_rayDir, tHit);
              item.shadow.lookAt(_zeroVec);
            }
          }
        }
      }
      if (rdBillowMesh) {
        const s = 1 + Math.sin(elapsed * 1.8) * 0.006;
        rdBillowMesh.scale.setScalar(s);
      }
    }

    function rebuildActivePathologyOnly(prevPathology, nextPathology) {
      const affected = new Set([prevPathology, nextPathology]);
      if (affected.has("cataract")) rebuildLensAndCiliary();
      if (affected.has("pvd")) rebuildVitreousAndPVD();
      if (affected.has("retinal_detachment")) rebuildRetinaPathology();
      if (affected.has("epiretinal_membrane") || affected.has("macular_hole")) {
        rebuildFoveaPathology();
      }
    }

    function setParams(next) {
      if (next.viewMode !== undefined && next.viewMode !== state.viewMode) {
        const prevCut = state.viewMode !== "whole";
        state.viewMode = next.viewMode;
        const nextCut = state.viewMode !== "whole";
        if (prevCut !== nextCut) {
          rebuildStaticShells();
          rebuildIris();
          rebuildLensAndCiliary();
          rebuildVitreousAndPVD();
        }
      }

      if (next.pupilLight !== undefined && Math.abs(next.pupilLight - state.pupilLight) > 0.005) {
        state.pupilLight = next.pupilLight;
        rebuildIris();
      }

      if (next.accommodation !== undefined && Math.abs(next.accommodation - state.accommodation) > 0.005) {
        state.accommodation = next.accommodation;
        rebuildLensAndCiliary();
      }

      const prevPath = state.pathology;
      const pathChanged = next.pathology !== undefined && next.pathology !== state.pathology;
      const sevChanged =
        next.pathologySeverity !== undefined &&
        Math.abs(next.pathologySeverity - state.pathologySeverity) > 0.005;

      if (pathChanged) state.pathology = next.pathology;
      if (sevChanged) state.pathologySeverity = next.pathologySeverity;

      if (pathChanged || sevChanged) {
        rebuildActivePathologyOnly(prevPath, state.pathology);
      }
    }

    return {
      root,
      structureGroups,
      state,
      setParams,
      updateFrame
    };
  }

  return { build };
})();
