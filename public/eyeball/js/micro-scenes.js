// Procedural 3D Tissue (Histology) & Molecular (Nanoscale) Scene Builders for all 11 Ocular Structures
window.MicroSceneBuilder = (function () {
  function tagSub(obj, structureId, subId, scaleLevel) {
    obj.userData = { ...obj.userData, structureId, subId, scaleLevel };
    obj.traverse((c) => {
      c.userData = { ...c.userData, structureId, subId, scaleLevel };
    });
    return obj;
  }

  function makeMat(THREE, hex, opts = {}) {
    return new THREE.MeshPhysicalMaterial({
      color: hex,
      emissive: opts.emissive ?? 0x000000,
      emissiveIntensity: opts.emissiveIntensity ?? 1.0,
      roughness: opts.roughness ?? 0.34,
      metalness: opts.metalness ?? 0.06,
      clearcoat: opts.clearcoat ?? 0.35,
      transparent: opts.transparent ?? false,
      opacity: opts.opacity ?? 1.0,
      transmission: opts.transmission ?? 0,
      side: THREE.DoubleSide
    });
  }

  // Reusable primitive: 3D Alpha-Helix ribbon coil
  function createAlphaHelix(THREE, radius, height, turns, tubeR, mat) {
    const pts = [];
    const steps = Math.max(36, Math.round(turns * 18));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const a = t * turns * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, (t - 0.5) * height, Math.sin(a) * radius));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.Mesh(new THREE.TubeGeometry(curve, steps, tubeR, 10, false), mat);
  }

  // Reusable primitive: Braided Triple-Helix Collagen Rod
  function createTripleHelix(THREE, length, radius, turns, colors, matOpts = {}) {
    const grp = new THREE.Group();
    for (let s = 0; s < 3; s++) {
      const phase = (s * Math.PI * 2) / 3;
      const pts = [];
      const steps = 64;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const a = t * turns * Math.PI * 2 + phase;
        pts.push(new THREE.Vector3((t - 0.5) * length, Math.cos(a) * radius, Math.sin(a) * radius));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const m = makeMat(THREE, colors[s % colors.length], matOpts);
      grp.add(new THREE.Mesh(new THREE.TubeGeometry(curve, steps, radius * 0.52, 9, false), m));
    }
    return grp;
  }

  // Reusable primitive: Phospholipid Bilayer patch (polar heads + acyl tails)
  function createLipidBilayer(THREE, nx, nz, spacing, headHex, tailHex, yOffset = 0) {
    const grp = new THREE.Group();
    const headGeom = new THREE.SphereGeometry(spacing * 0.34, 10, 8);
    const tailGeom = new THREE.CylinderGeometry(spacing * 0.08, spacing * 0.08, spacing * 1.05, 6);
    const headMat = makeMat(THREE, headHex, { roughness: 0.28 });
    const tailMat = makeMat(THREE, tailHex, { roughness: 0.55, transparent: true, opacity: 0.78 });

    const count = nx * nz * 2;
    const heads = new THREE.InstancedMesh(headGeom, headMat, count);
    const tails = new THREE.InstancedMesh(tailGeom, tailMat, count * 2);
    const dummy = new THREE.Object3D();
    let hi = 0;
    let ti = 0;

    for (let ix = 0; ix < nx; ix++) {
      for (let iz = 0; iz < nz; iz++) {
        const x = (ix - (nx - 1) / 2) * spacing;
        const z = (iz - (nz - 1) / 2) * spacing;
        // Hole in center if protein sits at origin
        if (Math.hypot(x, z) < spacing * 1.65) continue;
        const wave = Math.sin(x * 1.4 + z * 1.1) * 0.04;
        for (const leaflet of [1, -1]) {
          dummy.position.set(x, yOffset + leaflet * spacing * 1.25 + wave, z);
          dummy.rotation.set(0, 0, 0);
          dummy.updateMatrix();
          heads.setMatrixAt(hi++, dummy.matrix);

          for (const tShift of [-0.12, 0.12]) {
            dummy.position.set(x + tShift * spacing, yOffset + leaflet * spacing * 0.62 + wave, z);
            dummy.rotation.z = leaflet * tShift * 0.35;
            dummy.updateMatrix();
            tails.setMatrixAt(ti++, dummy.matrix);
          }
        }
      }
    }
    heads.count = hi;
    tails.count = ti;
    heads.instanceMatrix.needsUpdate = true;
    tails.instanceMatrix.needsUpdate = true;
    heads.computeBoundingSphere();
    tails.computeBoundingSphere();
    grp.add(heads, tails);
    return grp;
  }

  // Reusable primitive: Ball-and-stick molecule along 3D atom coordinates
  function createBallAndStick(THREE, atoms, bonds, scale = 1.0) {
    const grp = new THREE.Group();
    const sphereGeom = new THREE.SphereGeometry(0.11 * scale, 14, 12);
    atoms.forEach(([x, y, z, hex, rMul = 1]) => {
      const m = new THREE.Mesh(sphereGeom, makeMat(THREE, hex, { roughness: 0.22, clearcoat: 0.6 }));
      m.position.set(x * scale, y * scale, z * scale);
      m.scale.setScalar(rMul);
      grp.add(m);
    });
    bonds.forEach(([i, j, hex = 0xcbd5e1]) => {
      const a = new THREE.Vector3(atoms[i][0], atoms[i][1], atoms[i][2]).multiplyScalar(scale);
      const b = new THREE.Vector3(atoms[j][0], atoms[j][1], atoms[j][2]).multiplyScalar(scale);
      const dir = b.clone().sub(a);
      const len = dir.length();
      const cyl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.036 * scale, 0.036 * scale, len, 8),
        makeMat(THREE, hex, { roughness: 0.35 })
      );
      cyl.position.copy(a).addScaledVector(dir, 0.5);
      cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      grp.add(cyl);
    });
    return grp;
  }

  // Ambient microscopic particle dust / ions
  function createAmbientParticles(THREE, count, spread, hex) {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 2] = (Math.random() - 0.5) * spread;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const m = new THREE.PointsMaterial({
      color: hex,
      size: 0.045,
      transparent: true,
      opacity: 0.48
    });
    return new THREE.Points(g, m);
  }

  // ============================================================================
  // TISSUE LEVEL SCENES (11 Histological 3D Worlds)
  // ============================================================================
  const tissueBuilders = {
    cornea(THREE, sid, animators) {
      const root = new THREE.Group();
      // 1. Stratified Squamous Epithelium (top cobblestone layers)
      const epiGrp = new THREE.Group();
      const cellGeom = new THREE.SphereGeometry(0.19, 14, 10);
      const epiMat = makeMat(THREE, 0xf472b6, { roughness: 0.38 });
      for (let layer = 0; layer < 2; layer++) {
        for (let ix = -4; ix <= 4; ix++) {
          for (let iz = -3; iz <= 3; iz++) {
            const c = new THREE.Mesh(cellGeom, epiMat);
            c.scale.set(1.05, 0.52, 1.05);
            c.position.set(ix * 0.34 + (layer % 2) * 0.15, 1.18 - layer * 0.20, iz * 0.34);
            epiGrp.add(c);
          }
        }
      }
      root.add(tagSub(epiGrp, sid, "cornea_epi", "tissue"));

      // 2. Bowman's Layer
      const bowman = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 0.11, 2.4),
        makeMat(THREE, 0xfbbf24, { roughness: 0.32 })
      );
      bowman.position.y = 0.80;
      root.add(tagSub(bowman, sid, "bowman", "tissue"));

      // 3. Orthogonal Stromal Lamellae (plywood-stacked fibril sheets)
      const stromaGrp = new THREE.Group();
      const lamMatA = makeMat(THREE, 0x38bdf8, { transparent: true, opacity: 0.82 });
      const lamMatB = makeMat(THREE, 0x0284c7, { transparent: true, opacity: 0.82 });
      for (let p = 0; p < 6; p++) {
        const y = 0.56 - p * 0.24;
        const alongX = p % 2 === 0;
        for (let f = -5; f <= 5; f++) {
          const cyl = new THREE.Mesh(
            new THREE.CylinderGeometry(0.038, 0.038, alongX ? 3.1 : 2.3, 10),
            alongX ? lamMatA : lamMatB
          );
          if (alongX) {
            cyl.rotation.z = Math.PI / 2;
            cyl.position.set(0, y, f * 0.20);
          } else {
            cyl.rotation.x = Math.PI / 2;
            cyl.position.set(f * 0.26, y, 0);
          }
          stromaGrp.add(cyl);
        }
      }
      root.add(tagSub(stromaGrp, sid, "stroma_lamellae", "tissue"));

      // 4. Stellate Keratocytes between stromal lamellae
      const keraGrp = new THREE.Group();
      const keraMat = makeMat(THREE, 0xc084fc, { roughness: 0.3 });
      [
        [-0.7, 0.44, 0.3],
        [0.65, 0.20, -0.35],
        [-0.25, -0.04, -0.45],
        [0.55, -0.28, 0.42]
      ].forEach(([kx, ky, kz]) => {
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 10), keraMat);
        body.scale.set(1.8, 0.28, 1.4);
        body.position.set(kx, ky, kz);
        keraGrp.add(body);
        for (let arm = 0; arm < 4; arm++) {
          const ang = (arm * Math.PI) / 2 + 0.4;
          const proc = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.55, 8), keraMat);
          proc.rotation.z = Math.PI / 2;
          proc.rotation.y = ang;
          proc.position.set(kx + Math.cos(ang) * 0.32, ky, kz - Math.sin(ang) * 0.32);
          keraGrp.add(proc);
        }
      });
      root.add(tagSub(keraGrp, sid, "keratocyte", "tissue"));

      // 5. Descemet's + Hexagonal Endothelium monolayer
      const endoGrp = new THREE.Group();
      const desc = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 0.08, 2.4),
        makeMat(THREE, 0x6ee7b7, { roughness: 0.35 })
      );
      desc.position.y = -0.82;
      endoGrp.add(desc);

      const hexGeom = new THREE.CylinderGeometry(0.18, 0.18, 0.11, 6);
      const endoMat = makeMat(THREE, 0x10b981, { roughness: 0.28 });
      for (let r = -3; r <= 3; r++) {
        for (let q = -4; q <= 4; q++) {
          const hx = new THREE.Mesh(hexGeom, endoMat);
          hx.position.set(q * 0.33 + (r % 2) * 0.165, -0.95, r * 0.29);
          endoGrp.add(hx);
        }
      }
      root.add(tagSub(endoGrp, sid, "endothelium", "tissue"));
      return root;
    },

    sclera(THREE, sid, animators) {
      const root = new THREE.Group();
      // 1. Interwoven dense irregular collagen bundles
      const bundleGrp = new THREE.Group();
      const bMat1 = makeMat(THREE, 0xe2e8f0, { roughness: 0.45 });
      const bMat2 = makeMat(THREE, 0xcbd5e1, { roughness: 0.48 });
      for (let i = 0; i < 22; i++) {
        const y = (i / 21 - 0.5) * 1.65;
        const yaw = Math.sin(i * 2.3) * 1.35 + (i % 3) * 0.7;
        const pitch = Math.cos(i * 1.9) * 0.18;
        const pts = [];
        for (let k = -4; k <= 4; k++) {
          const t = k * 0.38;
          pts.push(
            new THREE.Vector3(
              Math.cos(yaw) * t,
              y + Math.sin(k * 0.9 + i) * 0.09 + t * pitch,
              Math.sin(yaw) * t
            )
          );
        }
        const curve = new THREE.CatmullRomCurve3(pts);
        const rad = 0.065 + (i % 4) * 0.025;
        bundleGrp.add(
          new THREE.Mesh(new THREE.TubeGeometry(curve, 28, rad, 10, false), i % 2 ? bMat1 : bMat2)
        );
      }
      root.add(tagSub(bundleGrp, sid, "sclera_bundles", "tissue"));

      // 2. Superficial Episcleral Capillary
      const capCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.55, 0.98, -0.65),
        new THREE.Vector3(-0.45, 1.04, -0.10),
        new THREE.Vector3(0.45, 1.02, 0.25),
        new THREE.Vector3(1.55, 0.96, 0.65)
      ]);
      const capGrp = new THREE.Group();
      capGrp.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(capCurve, 32, 0.095, 12, false),
          makeMat(THREE, 0xef4444, { roughness: 0.28, transparent: true, opacity: 0.88 })
        )
      );
      root.add(tagSub(capGrp, sid, "episclera_vessel", "tissue"));

      // 3. Spindle Scleral Fibroblasts
      const fibGrp = new THREE.Group();
      const fibMat = makeMat(THREE, 0xa78bfa);
      [
        [-0.6, 0.25, 0.45, 0.5],
        [0.55, -0.22, -0.35, -0.7],
        [0.1, 0.55, -0.5, 0.2],
        [-0.4, -0.55, 0.15, 1.1]
      ].forEach(([x, y, z, ry]) => {
        const sp = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 10), fibMat);
        sp.scale.set(2.9, 0.55, 0.65);
        sp.position.set(x, y, z);
        sp.rotation.y = ry;
        fibGrp.add(sp);
      });
      root.add(tagSub(fibGrp, sid, "sclera_fibroblast", "tissue"));

      // 4. Golden Elastic Microfibrils
      const elGrp = new THREE.Group();
      const elMat = makeMat(THREE, 0xfbbf24, { roughness: 0.3 });
      for (let e = 0; e < 12; e++) {
        const c = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-1.4, (e / 11 - 0.5) * 1.4, Math.sin(e) * 0.9),
          new THREE.Vector3(0, (e / 11 - 0.5) * 1.3 + 0.18, Math.cos(e) * 0.6),
          new THREE.Vector3(1.4, (e / 11 - 0.5) * 1.4, -Math.sin(e) * 0.9)
        ]);
        elGrp.add(new THREE.Mesh(new THREE.TubeGeometry(c, 24, 0.022, 7, false), elMat));
      }
      root.add(tagSub(elGrp, sid, "elastin_net", "tissue"));
      return root;
    },

    iris(THREE, sid, animators) {
      const root = new THREE.Group();
      // 1. Sphincter Pupillae Concentric Smooth Muscle Ring
      const sphGrp = new THREE.Group();
      const sphMat = makeMat(THREE, 0xfb7185, { roughness: 0.36 });
      for (let r = 0; r < 4; r++) {
        const torus = new THREE.Mesh(
          new THREE.TorusGeometry(0.55 + r * 0.11, 0.042, 12, 48, Math.PI * 1.65),
          sphMat
        );
        torus.rotation.x = Math.PI / 2;
        torus.position.y = 0.08 + (r % 2) * 0.06;
        sphGrp.add(torus);
      }
      root.add(tagSub(sphGrp, sid, "sphincter_muscle", "tissue"));

      // 2. Dilator Pupillae Radial Spokes
      const dilGrp = new THREE.Group();
      const dilMat = makeMat(THREE, 0xf97316, { roughness: 0.36 });
      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 1.65;
        const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.042, 1.05, 8), dilMat);
        spoke.rotation.z = Math.PI / 2;
        spoke.rotation.y = -a;
        spoke.position.set(Math.cos(a) * 1.32, -0.18, Math.sin(a) * 1.32);
        dilGrp.add(spoke);
      }
      root.add(tagSub(dilGrp, sid, "dilator_muscle", "tissue"));

      // 3. Stromal Melanocytes & Melanosomes
      const melGrp = new THREE.Group();
      const melMat = makeMat(THREE, 0xb45309, { roughness: 0.32 });
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 1.6;
        const rad = 0.85 + (i % 3) * 0.35;
        const cell = new THREE.Mesh(new THREE.DodecahedronGeometry(0.13, 1), melMat);
        cell.scale.set(1.4, 0.65, 1.1);
        cell.position.set(Math.cos(a) * rad, 0.32 + (i % 2) * 0.14, Math.sin(a) * rad);
        melGrp.add(cell);
      }
      root.add(tagSub(melGrp, sid, "iris_melanocyte", "tissue"));

      // 4. Double-Layered Posterior Pigment Epithelium
      const peGrp = new THREE.Group();
      const peMat = makeMat(THREE, 0x334155, { roughness: 0.42 });
      for (let layer = 0; layer < 2; layer++) {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(0.48, 1.88, 48, 4, 0, Math.PI * 1.65),
          peMat
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = -0.34 - layer * 0.09;
        peGrp.add(ring);
      }
      root.add(tagSub(peGrp, sid, "iris_pe", "tissue"));
      return root;
    },

    lens(THREE, sid, animators) {
      const root = new THREE.Group();
      // 1. Elastic Lens Capsule
      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(3.1, 0.16, 2.3),
        makeMat(THREE, 0x7dd3fc, { transparent: true, opacity: 0.72, clearcoat: 0.9 })
      );
      cap.position.y = 1.05;
      root.add(tagSub(cap, sid, "lens_capsule", "tissue"));

      // 2. Anterior Cuboidal Epithelium
      const epiGrp = new THREE.Group();
      const epiMat = makeMat(THREE, 0xf472b6, { roughness: 0.35 });
      for (let ix = -4; ix <= 4; ix++) {
        for (let iz = -3; iz <= 3; iz++) {
          const cube = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.22, 0.29), epiMat);
          cube.position.set(ix * 0.33, 0.82, iz * 0.33);
          epiGrp.add(cube);
        }
      }
      root.add(tagSub(epiGrp, sid, "ant_lens_epi", "tissue"));

      // 3. Tightly Packed Hexagonal Anucleate Lens Fiber Ribbons
      const fibGrp = new THREE.Group();
      const juncGrp = new THREE.Group();
      const hexPrism = new THREE.CylinderGeometry(0.18, 0.18, 2.25, 6);
      hexPrism.rotateX(Math.PI / 2);
      hexPrism.scale(1.35, 0.62, 1.0);

      const fMat1 = makeMat(THREE, 0x38bdf8, { transparent: true, opacity: 0.84, clearcoat: 0.8 });
      const fMat2 = makeMat(THREE, 0x0ea5e9, { transparent: true, opacity: 0.84, clearcoat: 0.8 });
      const knobGeom = new THREE.SphereGeometry(0.042, 10, 8);
      const knobMat = makeMat(THREE, 0xfbbf24, { roughness: 0.25 });

      for (let row = 0; row < 6; row++) {
        for (let col = -4; col <= 4; col++) {
          const x = col * 0.42 + (row % 2) * 0.21;
          const y = 0.50 - row * 0.24;
          const prism = new THREE.Mesh(hexPrism, (row + col) % 2 === 0 ? fMat1 : fMat2);
          prism.position.set(x, y, 0);
          fibGrp.add(prism);

          // Ball-and-socket lateral interlocks
          for (let kz = -2; kz <= 2; kz++) {
            const knob = new THREE.Mesh(knobGeom, knobMat);
            knob.position.set(x + 0.21, y + 0.05, kz * 0.42);
            juncGrp.add(knob);
          }
        }
      }
      root.add(tagSub(fibGrp, sid, "hex_fibers", "tissue"));
      root.add(tagSub(juncGrp, sid, "ball_socket", "tissue"));
      return root;
    },

    ciliary(THREE, sid, animators) {
      const root = new THREE.Group();
      // Ciliary Smooth Muscle base
      const musGrp = new THREE.Group();
      const musMat = makeMat(THREE, 0xfb7185);
      for (let i = 0; i < 10; i++) {
        const m = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.8, 12), musMat);
        m.rotation.z = Math.PI / 2;
        m.position.set(0, -0.85 - (i % 2) * 0.16, (i - 4.5) * 0.22);
        musGrp.add(m);
      }
      root.add(tagSub(musGrp, sid, "ciliary_muscle", "tissue"));

      // Pleated Bilayer Epithelium (PCE inner + NPCE outer) along folded villi
      const pceGrp = new THREE.Group();
      const npceGrp = new THREE.Group();
      const zonGrp = new THREE.Group();
      const pceMat = makeMat(THREE, 0xa855f7);
      const npceMat = makeMat(THREE, 0x38bdf8);
      const zonMat = makeMat(THREE, 0xfde047);

      for (let i = -14; i <= 14; i++) {
        const x = i * 0.11;
        const foldY = Math.sin(x * 3.4) * 0.52 - 0.1;
        const pCell = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.16, 1.4), pceMat);
        pCell.position.set(x, foldY - 0.09, 0);
        pceGrp.add(pCell);

        const npCell = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.16, 1.4), npceMat);
        npCell.position.set(x, foldY + 0.09, 0);
        npceGrp.add(npCell);

        // Zonule microfibril bundles anchoring into valleys/peaks and rising upward
        if (i % 4 === 0) {
          const curve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(x, foldY + 0.18, -0.25),
            new THREE.Vector3(x * 0.85, foldY + 0.75, 0),
            new THREE.Vector3(x * 0.65, 1.35, 0.25)
          ]);
          zonGrp.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.028, 8, false), zonMat));
        }
      }
      root.add(tagSub(pceGrp, sid, "pce_layer", "tissue"));
      root.add(tagSub(npceGrp, sid, "npce_layer", "tissue"));
      root.add(tagSub(zonGrp, sid, "zonule_bundle", "tissue"));
      return root;
    },

    vitreous(THREE, sid, animators) {
      const root = new THREE.Group();
      // 1. Ultra-fine 3D Collagen Scaffold
      const fibGrp = new THREE.Group();
      const fibMat = makeMat(THREE, 0x67e8f9, { transparent: true, opacity: 0.75 });
      for (let i = 0; i < 26; i++) {
        const p1 = new THREE.Vector3(
          Math.sin(i * 4.1) * 1.6,
          Math.cos(i * 2.7) * 1.3,
          Math.sin(i * 7.3) * 1.4
        );
        const p2 = p1.clone().negate().add(new THREE.Vector3(Math.cos(i) * 0.5, 0.2, -0.3));
        const mid = p1.clone().lerp(p2, 0.5).add(new THREE.Vector3(0, Math.sin(i) * 0.35, 0));
        const curve = new THREE.CatmullRomCurve3([p1, mid, p2]);
        fibGrp.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 22, 0.016, 7, false), fibMat));
      }
      root.add(tagSub(fibGrp, sid, "vitreous_fibrils", "tissue"));

      // 2. Hydrated Hyaluronan Gel Domains
      const gagGrp = new THREE.Group();
      const gagMat = makeMat(THREE, 0x34d399, { transparent: true, opacity: 0.26, clearcoat: 0.9 });
      for (let g = 0; g < 14; g++) {
        const sp = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32 + (g % 3) * 0.08, 2), gagMat);
        sp.position.set(
          Math.cos(g * 1.9) * 1.05,
          Math.sin(g * 2.5) * 0.85,
          Math.cos(g * 3.3) * 0.95
        );
        gagGrp.add(sp);
      }
      root.add(tagSub(gagGrp, sid, "gag_domain", "tissue"));

      // 3. Stellate Hyalocytes of Balazs
      const hyaGrp = new THREE.Group();
      const hyaMat = makeMat(THREE, 0xc084fc, { roughness: 0.3 });
      [
        [-0.75, 0.35, 0.25],
        [0.72, -0.38, -0.22],
        [0.05, 0.55, -0.55]
      ].forEach(([hx, hy, hz]) => {
        const soma = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), hyaMat);
        soma.position.set(hx, hy, hz);
        hyaGrp.add(soma);
        for (let k = 0; k < 6; k++) {
          const dir = new THREE.Vector3(
            Math.cos(k * 1.1),
            Math.sin(k * 1.7),
            Math.cos(k * 2.4)
          ).normalize();
          const arm = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.52, 7), hyaMat);
          arm.position.set(hx, hy, hz).addScaledVector(dir, 0.28);
          arm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
          hyaGrp.add(arm);
        }
      });
      root.add(tagSub(hyaGrp, sid, "hyalocyte", "tissue"));
      return root;
    },

    retina(THREE, sid, animators) {
      const root = new THREE.Group();
      // 1. Retinal Pigment Epithelium (RPE) base at bottom (y = -1.25)
      const rpeGrp = new THREE.Group();
      const rpeMat = makeMat(THREE, 0x78350f, { roughness: 0.45 });
      for (let q = -4; q <= 4; q++) {
        for (let r = -3; r <= 3; r++) {
          const hx = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.22, 6), rpeMat);
          hx.position.set(q * 0.39 + (r % 2) * 0.19, -1.28, r * 0.34);
          rpeGrp.add(hx);
        }
      }
      root.add(tagSub(rpeGrp, sid, "rpe_monolayer", "tissue"));

      // 2. Rod & Cone Photoreceptors
      const rodGrp = new THREE.Group();
      const coneGrp = new THREE.Group();
      const rodMat = makeMat(THREE, 0x60a5fa, { roughness: 0.3 });
      const coneMat = makeMat(THREE, 0xfbbf24, { roughness: 0.3 });

      for (let ix = -4; ix <= 4; ix++) {
        for (let iz = -2; iz <= 2; iz++) {
          const x = ix * 0.34 + (iz % 2) * 0.14;
          const z = iz * 0.38;
          const isCone = (Math.abs(ix) + Math.abs(iz)) % 3 === 0;
          if (isCone) {
            const cCell = new THREE.Group();
            const outer = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.48, 14), coneMat);
            outer.rotation.x = Math.PI; // tip toward RPE!
            outer.position.y = -0.86;
            const inner = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), coneMat);
            inner.scale.set(1, 1.6, 1);
            inner.position.y = -0.45;
            const soma = new THREE.Mesh(new THREE.SphereGeometry(0.10, 12, 10), coneMat);
            soma.position.y = -0.12;
            cCell.add(outer, inner, soma);
            cCell.position.set(x, 0, z);
            coneGrp.add(cCell);
          } else {
            const rCell = new THREE.Group();
            const outer = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.56, 12), rodMat);
            outer.position.y = -0.86;
            const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.075, 0.34, 12), rodMat);
            inner.position.y = -0.42;
            const soma = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), rodMat);
            soma.position.y = -0.10;
            rCell.add(outer, inner, soma);
            rCell.position.set(x, 0, z);
            rodGrp.add(rCell);
          }
        }
      }
      root.add(tagSub(rodGrp, sid, "rod_cell", "tissue"));
      root.add(tagSub(coneGrp, sid, "cone_cell", "tissue"));

      // 3. Bipolar & Horizontal Interneurons (middle layer y = +0.42)
      const bipGrp = new THREE.Group();
      const bipMat = makeMat(THREE, 0xa78bfa);
      for (let ix = -3; ix <= 3; ix++) {
        for (let iz = -1; iz <= 1; iz++) {
          const x = ix * 0.46;
          const z = iz * 0.52;
          const soma = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), bipMat);
          soma.position.set(x, 0.42, z);
          const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.72, 8), bipMat);
          stalk.position.set(x, 0.42, z);
          bipGrp.add(soma, stalk);
        }
      }
      root.add(tagSub(bipGrp, sid, "bipolar_cell", "tissue"));

      // 4. Retinal Ganglion Cells & Nerve Fiber Layer (top y = +1.05)
      const rgcGrp = new THREE.Group();
      const rgcMat = makeMat(THREE, 0xfb7185);
      for (let i = -2; i <= 2; i++) {
        const x = i * 0.65;
        const soma = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), rgcMat);
        soma.position.set(x, 1.02, 0);
        const axonCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(x, 1.02, 0),
          new THREE.Vector3(x + 0.35, 1.24, 0),
          new THREE.Vector3(1.85, 1.26, 0)
        ]);
        const axon = new THREE.Mesh(new THREE.TubeGeometry(axonCurve, 18, 0.028, 8, false), rgcMat);
        rgcGrp.add(soma, axon);
      }
      root.add(tagSub(rgcGrp, sid, "rgc_neuron", "tissue"));
      return root;
    },

    fovea(THREE, sid, animators) {
      const root = new THREE.Group();
      const lGrp = new THREE.Group();
      const mGrp = new THREE.Group();
      const sGrp = new THREE.Group();
      const henleGrp = new THREE.Group();

      const lMat = makeMat(THREE, 0xef4444);
      const mMat = makeMat(THREE, 0x22c55e);
      const sMat = makeMat(THREE, 0x3b82f6);
      const hMat = makeMat(THREE, 0xf59e0b, { transparent: true, opacity: 0.85 });

      // Hexagonal Trichromatic Cone Mosaic + Foveal Pit Henle sweep
      for (let q = -6; q <= 6; q++) {
        for (let r = -6; r <= 6; r++) {
          const x = (q + r * 0.5) * 0.24;
          const z = r * 0.21;
          const dist = Math.hypot(x, z);
          if (dist > 1.55) continue;

          // S-cones absent from central foveola (dist < 0.42), sparse (~9%) elsewhere
          const hash = Math.abs(q * 17 + r * 31) % 13;
          let type = "L";
          if (dist > 0.42 && hash === 0) type = "S";
          else if ((q * 3 + r * 5) % 2 === 0) type = "M";

          const coneLen = 0.72 + Math.exp(-dist * dist * 1.4) * 0.35; // foveal cones are extra long & slender!
          const mat = type === "L" ? lMat : type === "M" ? mMat : sMat;
          const targetGrp = type === "L" ? lGrp : type === "M" ? mGrp : sGrp;

          const shaft = new THREE.Mesh(new THREE.ConeGeometry(0.075, coneLen, 10), mat);
          shaft.rotation.x = Math.PI;
          shaft.position.set(x, -0.55, z);
          targetGrp.add(shaft);

          // Swept-aside Henle fibers forming the foveal pit!
          if (dist > 0.16 && (Math.abs(q + r) % 2 === 0)) {
            const radial = new THREE.Vector3(x, 0, z).normalize();
            const c = new THREE.CatmullRomCurve3([
              new THREE.Vector3(x, -0.15, z),
              new THREE.Vector3(x + radial.x * 0.45, 0.25 + dist * 0.35, z + radial.z * 0.45),
              new THREE.Vector3(x + radial.x * 0.85, 0.55 + dist * 0.52, z + radial.z * 0.85)
            ]);
            henleGrp.add(new THREE.Mesh(new THREE.TubeGeometry(c, 12, 0.018, 6, false), hMat));
          }
        }
      }
      root.add(
        tagSub(lGrp, sid, "l_cone", "tissue"),
        tagSub(mGrp, sid, "m_cone", "tissue"),
        tagSub(sGrp, sid, "s_cone", "tissue"),
        tagSub(henleGrp, sid, "henle_fibers", "tissue")
      );
      return root;
    },

    choroid(THREE, sid, animators) {
      const root = new THREE.Group();
      // 1. Pentalaminar Bruch's Membrane sheet at top
      const bruch = new THREE.Mesh(
        new THREE.BoxGeometry(3.3, 0.10, 2.5),
        makeMat(THREE, 0xfbbf24, { roughness: 0.32 })
      );
      bruch.position.y = 0.92;
      root.add(tagSub(bruch, sid, "bruchs_membrane", "tissue"));

      // 2. Lobular Fenestrated Choriocapillaris network
      const capGrp = new THREE.Group();
      const capMat = makeMat(THREE, 0xf43f5e, { transparent: true, opacity: 0.62, roughness: 0.25 });
      const vesselCurves = [];
      for (let z = -0.8; z <= 0.8; z += 0.53) {
        const c = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-1.6, 0.42, z),
          new THREE.Vector3(-0.5, 0.48, z + 0.16),
          new THREE.Vector3(0.5, 0.40, z - 0.16),
          new THREE.Vector3(1.6, 0.45, z)
        ]);
        vesselCurves.push(c);
        capGrp.add(new THREE.Mesh(new THREE.TubeGeometry(c, 28, 0.22, 14, false), capMat));
      }
      // Deeper Haller's large vessel
      const hallerCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.6, -0.55, -0.4),
        new THREE.Vector3(0, -0.48, 0.1),
        new THREE.Vector3(1.6, -0.58, 0.45)
      ]);
      capGrp.add(new THREE.Mesh(new THREE.TubeGeometry(hallerCurve, 28, 0.36, 16, false), capMat));
      root.add(tagSub(capGrp, sid, "choriocapillaris", "tissue"));

      // 3. Flowing Biconcave Erythrocytes (RBCs) inside capillaries!
      const rbcGrp = new THREE.Group();
      const rbcMat = makeMat(THREE, 0xdc2626, { roughness: 0.28, clearcoat: 0.6 });
      const rbcItems = [];
      vesselCurves.forEach((curve, ci) => {
        for (let k = 0; k < 5; k++) {
          const rbc = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.048, 10, 18), rbcMat);
          rbcGrp.add(rbc);
          rbcItems.push({ mesh: rbc, curve, phase: k / 5 + ci * 0.17 });
        }
      });
      root.add(tagSub(rbcGrp, sid, "rbc_stream", "tissue"));
      animators.push((t) => {
        rbcItems.forEach((item) => {
          const u = (item.phase + t * 0.14) % 1;
          item.mesh.position.copy(item.curve.getPointAt(u));
          item.mesh.rotation.set(t * 1.4 + item.phase * 6, t * 0.9, 0);
        });
      });

      // 4. Choroidal Melanocytes
      const melGrp = new THREE.Group();
      const melMat = makeMat(THREE, 0x78350f, { roughness: 0.45 });
      for (let i = 0; i < 12; i++) {
        const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.17, 1), melMat);
        m.scale.set(1.6, 0.6, 1.2);
        m.position.set(Math.cos(i * 2.1) * 1.2, -0.05 - (i % 2) * 0.55, Math.sin(i * 1.7) * 0.95);
        melGrp.add(m);
      }
      root.add(tagSub(melGrp, sid, "choroid_melanocyte", "tissue"));
      return root;
    },

    optic_nerve(THREE, sid, animators) {
      const root = new THREE.Group();
      // 1. Lamina Cribrosa Astrocytic Sieve plate at anterior end (z = +1.35)
      const lcGrp = new THREE.Group();
      const lcMat = makeMat(THREE, 0x94a3b8, { roughness: 0.48 });
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.28, 1.45, 36), lcMat);
      ring.position.z = 1.32;
      lcGrp.add(ring);
      for (let b = 0; b < 8; b++) {
        const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.8, 8), lcMat);
        beam.rotation.z = (b / 8) * Math.PI;
        beam.position.z = 1.32;
        lcGrp.add(beam);
      }
      root.add(tagSub(lcGrp, sid, "lamina_cribrosa", "tissue"));

      // 2. Central Retinal Artery & Vein along core
      const cvGrp = new THREE.Group();
      const art = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 3.0, 16),
        makeMat(THREE, 0xef4444)
      );
      art.rotation.x = Math.PI / 2;
      art.position.set(-0.11, 0.04, 0);
      const vein = new THREE.Mesh(
        new THREE.CylinderGeometry(0.125, 0.125, 3.0, 16),
        makeMat(THREE, 0x3b82f6)
      );
      vein.rotation.x = Math.PI / 2;
      vein.position.set(0.12, -0.04, 0);
      cvGrp.add(art, vein);
      root.add(tagSub(cvGrp, sid, "central_vessels", "tissue"));

      // 3. Myelinated RGC Axons with Nodes of Ranvier + Saltatory Action Potential Sparks!
      const axonGrp = new THREE.Group();
      const axonCoreMat = makeMat(THREE, 0xfef08a);
      const myelinMat = makeMat(THREE, 0xfde047, { roughness: 0.32 });
      const sparkMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      const sparks = [];

      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const rad = 0.58 + (i % 2) * 0.36;
        const x = Math.cos(a) * rad;
        const y = Math.sin(a) * rad;

        const core = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.9, 10), axonCoreMat);
        core.rotation.x = Math.PI / 2;
        core.position.set(x, y, 0);
        axonGrp.add(core);

        // 3 Myelin Internode segments separated by bare Nodes of Ranvier!
        for (const zSeg of [-0.92, 0.0, 0.88]) {
          const sheath = new THREE.Mesh(
            new THREE.CylinderGeometry(0.095, 0.095, 0.72, 14),
            myelinMat
          );
          sheath.rotation.x = Math.PI / 2;
          sheath.position.set(x, y, zSeg);
          axonGrp.add(sheath);
        }

        const spark = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), sparkMat);
        axonGrp.add(spark);
        sparks.push({ mesh: spark, x, y, phase: i * 0.19 });
      }
      root.add(tagSub(axonGrp, sid, "myelinated_axon", "tissue"));

      animators.push((t) => {
        sparks.forEach((s) => {
          const u = ((t * 0.85 + s.phase) % 1);
          s.mesh.position.set(s.x, s.y, 1.35 - u * 2.75);
        });
      });

      // 4. CNS Oligodendrocytes wrapping multiple axons
      const oliGrp = new THREE.Group();
      const oliMat = makeMat(THREE, 0xa78bfa);
      [
        [0.85, 0.75, -0.45],
        [-0.88, -0.68, 0.42]
      ].forEach(([ox, oy, oz]) => {
        const soma = new THREE.Mesh(new THREE.SphereGeometry(0.21, 14, 12), oliMat);
        soma.position.set(ox, oy, oz);
        oliGrp.add(soma);
        for (let p = 0; p < 4; p++) {
          const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.65, 8), oliMat);
          arm.position.set(ox * 0.72, oy * 0.72, oz + (p - 1.5) * 0.25);
          arm.lookAt(0, 0, oz);
          oliGrp.add(arm);
        }
      });
      root.add(tagSub(oliGrp, sid, "oligodendrocyte", "tissue"));
      return root;
    },

    muscles(THREE, sid, animators) {
      const root = new THREE.Group();
      // 1. Striated Skeletal Myofibers (alternating A-band & I-band sarcomere discs)
      const myoGrp = new THREE.Group();
      const aBandMat = makeMat(THREE, 0xe11d48, { roughness: 0.36 });
      const iBandMat = makeMat(THREE, 0xfda4af, { roughness: 0.40 });
      const srGrp = new THREE.Group();
      const srMat = makeMat(THREE, 0x38bdf8, { transparent: true, opacity: 0.75 });

      const fiberCoords = [
        [0, 0.48, 0],
        [-0.58, -0.35, 0.35],
        [0.58, -0.35, -0.35]
      ];
      fiberCoords.forEach(([fx, fy, fz]) => {
        for (let b = -7; b <= 7; b++) {
          const disc = new THREE.Mesh(
            new THREE.CylinderGeometry(0.32, 0.32, 0.19, 20),
            b % 2 === 0 ? aBandMat : iBandMat
          );
          disc.rotation.z = Math.PI / 2;
          disc.position.set(b * 0.20, fy, fz);
          myoGrp.add(disc);

          if (b % 3 === 0) {
            const tTubule = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.028, 8, 24), srMat);
            tTubule.rotation.y = Math.PI / 2;
            tTubule.position.set(b * 0.20, fy, fz);
            srGrp.add(tTubule);
          }
        }
      });
      root.add(tagSub(myoGrp, sid, "eom_myofiber", "tissue"));
      root.add(tagSub(srGrp, sid, "sr_tubules", "tissue"));

      // 3. Dense Subsarcolemmal Mitochondrial Clusters
      const mitoGrp = new THREE.Group();
      const mitoMat = makeMat(THREE, 0xf59e0b, { roughness: 0.28 });
      for (let m = 0; m < 14; m++) {
        const caps = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.18, 8, 12), mitoMat);
        caps.rotation.z = Math.PI / 2 + Math.sin(m) * 0.3;
        caps.position.set((m - 6.5) * 0.21, 0.88 + (m % 2) * 0.08, Math.cos(m * 2) * 0.24);
        mitoGrp.add(caps);
      }
      root.add(tagSub(mitoGrp, sid, "eom_mitochondria", "tissue"));

      // 4. Neuromuscular Motor Endplate
      const nmjGrp = new THREE.Group();
      const nmjMat = makeMat(THREE, 0xa78bfa);
      const axonCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.5, 1.55, 0.7),
        new THREE.Vector3(-0.15, 1.15, 0.35),
        new THREE.Vector3(0.05, 0.86, 0.15)
      ]);
      nmjGrp.add(new THREE.Mesh(new THREE.TubeGeometry(axonCurve, 18, 0.055, 10, false), nmjMat));
      for (let b = -2; b <= 2; b++) {
        const bouton = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 10), nmjMat);
        bouton.position.set(0.05 + b * 0.14, 0.84, 0.15 + (b % 2) * 0.09);
        nmjGrp.add(bouton);
      }
      root.add(tagSub(nmjGrp, sid, "motor_endplate", "tissue"));
      return root;
    }
  };

  // ============================================================================
  // MOLECULAR LEVEL SCENES (11 Nanoscale / Macromolecular 3D Worlds)
  // ============================================================================
  const molecularBuilders = {
    cornea(THREE, sid, animators) {
      const root = new THREE.Group();
      // 1. Hexagonal lattice of Type I/V Collagen Triple Helices
      const colGrp = new THREE.Group();
      const coords = [
        [0, 0],
        [0, 1.05],
        [0, -1.05],
        [0.91, 0.52],
        [-0.91, 0.52],
        [0.91, -0.52],
        [-0.91, -0.52]
      ];
      coords.forEach(([cy, cz]) => {
        const th = createTripleHelix(THREE, 2.9, 0.11, 5.5, [0x38bdf8, 0x7dd3fc, 0x0284c7]);
        th.position.set(0, cy, cz);
        colGrp.add(th);
      });
      root.add(tagSub(colGrp, sid, "col1_5_helix", "molecular"));

      // 2. Lumican / Keratocan Horseshoe SLRP Clamps
      const lumGrp = new THREE.Group();
      const lumMat = makeMat(THREE, 0xf59e0b);
      coords.forEach(([cy, cz], idx) => {
        for (const xShift of [-0.75, 0.75]) {
          const clamp = new THREE.Mesh(
            new THREE.TorusGeometry(0.20, 0.048, 10, 22, Math.PI * 1.45),
            lumMat
          );
          clamp.rotation.y = Math.PI / 2;
          clamp.rotation.x = idx * 0.9;
          clamp.position.set(xShift, cy, cz);
          lumGrp.add(clamp);
        }
      });
      root.add(tagSub(lumGrp, sid, "lumican_core", "molecular"));

      // 3. Keratan Sulfate GAG Spacer Bridges maintaining exact 62 nm lattice spacing
      const ksGrp = new THREE.Group();
      const ksMat = makeMat(THREE, 0xec4899);
      for (let i = 1; i < coords.length; i++) {
        const [y2, z2] = coords[i];
        for (const xShift of [-0.75, 0.75]) {
          const c = new THREE.CatmullRomCurve3([
            new THREE.Vector3(xShift, 0, 0),
            new THREE.Vector3(xShift + 0.14, y2 * 0.5 + 0.08, z2 * 0.5 - 0.08),
            new THREE.Vector3(xShift, y2, z2)
          ]);
          ksGrp.add(new THREE.Mesh(new THREE.TubeGeometry(c, 18, 0.028, 8, false), ksMat));
        }
      }
      root.add(tagSub(ksGrp, sid, "ks_gag", "molecular"));
      animators.push((t) => {
        root.position.y = Math.sin(t * 1.4) * 0.03;
      });
      return root;
    },

    sclera(THREE, sid, animators) {
      const root = new THREE.Group();
      // 1. Quarter-staggered thick Tropocollagen rods
      const colGrp = new THREE.Group();
      const offsets = [
        [-0.35, 0.42, 0],
        [0.25, 0.0, 0.35],
        [-0.15, -0.42, -0.32],
        [0.42, -0.38, 0.38]
      ];
      offsets.forEach(([ox, oy, oz]) => {
        const th = createTripleHelix(THREE, 2.7, 0.135, 6, [0xf8fafc, 0xcbd5e1, 0x94a3b8]);
        th.position.set(ox, oy, oz);
        colGrp.add(th);
      });
      root.add(tagSub(colGrp, sid, "sclera_tropocollagen", "molecular"));

      // 2. Hydroxylysyl Pyridinoline Trivalent Covalent Cross-Links
      const pyrGrp = new THREE.Group();
      const pyrAtoms = [
        [0, 0.14, 0, 0x3b82f6, 1.1],
        [0.12, 0.07, 0, 0xf97316, 1],
        [0.12, -0.07, 0, 0xf97316, 1],
        [0, -0.14, 0, 0xf97316, 1],
        [-0.12, -0.07, 0, 0xf97316, 1],
        [-0.12, 0.07, 0, 0xf97316, 1],
        [0, 0.34, 0.08, 0xfacc15, 0.9],
        [0.28, -0.22, -0.10, 0xfacc15, 0.9],
        [-0.28, -0.22, 0.12, 0xfacc15, 0.9]
      ];
      const pyrBonds = [
        [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
        [0, 6], [2, 7], [4, 8]
      ];
      [
        [-0.1, 0.21, 0.18],
        [0.15, -0.21, 0.02],
        [-0.55, -0.18, -0.15]
      ].forEach(([px, py, pz]) => {
        const mol = createBallAndStick(THREE, pyrAtoms, pyrBonds, 0.95);
        mol.position.set(px, py, pz);
        pyrGrp.add(mol);
      });
      root.add(tagSub(pyrGrp, sid, "pyridinoline_link", "molecular"));

      // 3. Decorin & Dermatan Sulfate surface clamps
      const decGrp = new THREE.Group();
      const decMat = makeMat(THREE, 0x2dd4bf);
      for (let d = -1; d <= 1; d++) {
        const arc = new THREE.Mesh(
          new THREE.TorusGeometry(0.24, 0.05, 10, 20, Math.PI * 1.3),
          decMat
        );
        arc.position.set(d * 0.85, 0.42, 0);
        arc.rotation.y = Math.PI / 2;
        decGrp.add(arc);
      }
      root.add(tagSub(decGrp, sid, "decorin_clamp", "molecular"));
      return root;
    },

    iris(THREE, sid, animators) {
      const root = new THREE.Group();
      // 1. Eumelanin π-Stacked Oligomer Sheets (left domain)
      const euGrp = new THREE.Group();
      const euMat = makeMat(THREE, 0xd97706, { roughness: 0.25, metalness: 0.15 });
      for (let stack = 0; stack < 5; stack++) {
        const sheet = new THREE.Group();
        for (let r = 0; r < 4; r++) {
          const a = (r / 4) * Math.PI * 2;
          const hexRing = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.036, 8, 6), euMat);
          hexRing.rotation.x = Math.PI / 2;
          hexRing.position.set(Math.cos(a) * 0.20, 0, Math.sin(a) * 0.20);
          sheet.add(hexRing);
        }
        sheet.position.set(-0.92, (stack - 2) * 0.26, 0);
        sheet.rotation.y = stack * 0.35;
        euGrp.add(sheet);
      }
      root.add(tagSub(euGrp, sid, "eumelanin_stack", "molecular"));

      // 2. M3 Muscarinic 7-TM Receptor in Smooth Muscle Membrane (right domain)
      const m3Grp = new THREE.Group();
      const bilayer = createLipidBilayer(THREE, 7, 7, 0.26, 0x475569, 0x334155, -0.15);
      bilayer.position.x = 0.72;
      m3Grp.add(bilayer);

      const m3Mat = makeMat(THREE, 0x2dd4bf);
      for (let h = 0; h < 7; h++) {
        const ang = (h / 7) * Math.PI * 2;
        const hx = createAlphaHelix(THREE, 0.085, 0.95, 3.2, 0.042, m3Mat);
        hx.position.set(0.72 + Math.cos(ang) * 0.24, -0.12, Math.sin(ang) * 0.24);
        m3Grp.add(hx);
      }
      root.add(tagSub(m3Grp, sid, "m3_receptor", "molecular"));

      // 3. Acetylcholine Ligand & Ca²⁺-Calmodulin trigger
      const achGrp = new THREE.Group();
      const achMol = createBallAndStick(
        THREE,
        [
          [0, 0, 0, 0x3b82f6, 1.2],
          [0.18, 0.12, 0, 0xf43f5e, 1],
          [-0.18, 0.10, 0.08, 0xfacc15, 1],
          [0.34, -0.04, 0.06, 0xef4444, 1.1]
        ],
        [[0, 1], [0, 2], [1, 3]],
        1.0
      );
      achMol.position.set(0.72, 0.58, 0);
      achGrp.add(achMol);
      root.add(tagSub(achGrp, sid, "ach_ligand", "molecular"));

      animators.push((t) => {
        achMol.position.y = 0.42 + Math.sin(t * 2.4) * 0.14;
        achMol.rotation.y = t * 1.2;
      });
      return root;
    },

    lens(THREE, sid, animators) {
      const root = new THREE.Group();
      // 1. αA/αB-Crystallin 24-Subunit Spherical Chaperone Cage (center)
      const alphaGrp = new THREE.Group();
      const subMat1 = makeMat(THREE, 0x38bdf8, { clearcoat: 0.7 });
      const subMat2 = makeMat(THREE, 0x0284c7, { clearcoat: 0.7 });
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < 24; i++) {
        const y = 1 - (i / 23) * 2;
        const rad = Math.sqrt(Math.max(0, 1 - y * y));
        const th = goldenAngle * i;
        const sub = new THREE.Mesh(
          new THREE.SphereGeometry(0.16, 14, 12),
          i % 2 === 0 ? subMat1 : subMat2
        );
        sub.position.set(Math.cos(th) * rad * 0.62, y * 0.62, Math.sin(th) * rad * 0.62);
        alphaGrp.add(sub);
      }
      root.add(tagSub(alphaGrp, sid, "alpha_crystallin", "molecular"));

      // 2. γ-Crystallin Double Greek-Key β-Barrel Monomers (surrounding short-range order)
      const gammaGrp = new THREE.Group();
      const gMat = makeMat(THREE, 0xa78bfa, { clearcoat: 0.6 });
      [
        [-1.32, 0.45, 0.25],
        [1.32, -0.35, -0.25],
        [-1.15, -0.58, -0.45],
        [1.18, 0.58, 0.42]
      ].forEach(([gx, gy, gz], idx) => {
        const monomer = new THREE.Group();
        const lobeA = new THREE.Mesh(new THREE.OctahedronGeometry(0.21, 1), gMat);
        lobeA.position.x = -0.14;
        const lobeB = new THREE.Mesh(new THREE.OctahedronGeometry(0.21, 1), gMat);
        lobeB.position.x = 0.14;
        monomer.add(lobeA, lobeB);
        monomer.position.set(gx, gy, gz);
        monomer.rotation.set(idx, idx * 0.7, 0);
        gammaGrp.add(monomer);
      });
      root.add(tagSub(gammaGrp, sid, "gamma_crystallin", "molecular"));

      // 3. Glutathione (GSH) Redox Tripeptides
      const gshGrp = new THREE.Group();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        const gsh = createBallAndStick(
          THREE,
          [
            [0, 0, 0, 0xfacc15, 1.25], // Cysteine sulfur (-SH)
            [0.16, 0.10, 0, 0x34d399, 1],
            [-0.16, 0.08, 0.06, 0x34d399, 1]
          ],
          [[0, 1], [0, 2]],
          0.9
        );
        gsh.position.set(Math.cos(a) * 1.12, Math.sin(a * 2) * 0.35, Math.sin(a) * 1.12);
        gshGrp.add(gsh);
      }
      root.add(tagSub(gshGrp, sid, "glutathione_shield", "molecular"));

      animators.push((t) => {
        alphaGrp.rotation.y = t * 0.28;
      });
      return root;
    },

    ciliary(THREE, sid, animators) {
      const root = new THREE.Group();
      // 1. Fibrillin-1 cbEGF Beads-on-a-String Elastic Polymer (upper cable)
      const fibGrp = new THREE.Group();
      const beadMat = makeMat(THREE, 0xfde047);
      const egfMat = makeMat(THREE, 0xf59e0b);
      for (let b = -5; b <= 5; b++) {
        const isBigBead = b % 3 === 0;
        const mesh = new THREE.Mesh(
          new THREE.SphereGeometry(isBigBead ? 0.15 : 0.085, 14, 12),
          isBigBead ? beadMat : egfMat
        );
        if (!isBigBead) mesh.scale.set(1.5, 0.85, 0.85);
        mesh.position.set(b * 0.26, 0.82 + Math.sin(b * 0.8) * 0.06, 0);
        fibGrp.add(mesh);
      }
      root.add(tagSub(fibGrp, sid, "fibrillin_chain", "molecular"));

      // Shared Epithelial Membrane below
      const bilayer = createLipidBilayer(THREE, 11, 7, 0.26, 0x64748b, 0x334155, -0.35);
      root.add(bilayer);

      // 2. Na⁺/K⁺-ATPase Ion Pump (left transmembrane complex)
      const nakGrp = new THREE.Group();
      const alphaSub = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.24, 0.55, 10, 16),
        makeMat(THREE, 0xf43f5e)
      );
      alphaSub.position.set(-0.72, -0.25, 0);
      const betaSub = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.13, 0.48, 8, 14),
        makeMat(THREE, 0xfb7185)
      );
      betaSub.position.set(-0.42, -0.10, 0.12);
      nakGrp.add(alphaSub, betaSub);
      root.add(tagSub(nakGrp, sid, "nak_atpase", "molecular"));

      // 3. Aquaporin-1 (AQP1) Water Channel Tetramer + Streaming H₂O
      const aqpGrp = new THREE.Group();
      const aqpMat = makeMat(THREE, 0x38bdf8);
      [
        [0.52, 0.18],
        [0.92, 0.18],
        [0.52, -0.18],
        [0.92, -0.18]
      ].forEach(([ax, az]) => {
        const pore = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.78, 16, 1, true), aqpMat);
        pore.position.set(ax, -0.35, az);
        aqpGrp.add(pore);
      });
      const h2oDrops = [];
      const h2oMat = makeMat(THREE, 0xbae6fd, { emissive: 0x0284c7 });
      for (let w = 0; w < 6; w++) {
        const drop = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), h2oMat);
        aqpGrp.add(drop);
        h2oDrops.push({ mesh: drop, phase: w / 6 });
      }
      root.add(tagSub(aqpGrp, sid, "aquaporin1", "molecular"));

      animators.push((t) => {
        fibGrp.scale.x = 1 + Math.sin(t * 2.0) * 0.055;
        h2oDrops.forEach((d) => {
          const u = (t * 0.55 + d.phase) % 1;
          d.mesh.position.set(0.72, -0.95 + u * 1.35, 0);
        });
      });
      return root;
    },

    vitreous(THREE, sid, animators) {
      const root = new THREE.Group();
      // 1. Type II / IX / XI Hybrid Collagen Fibril Core
      const colGrp = createTripleHelix(THREE, 3.0, 0.13, 6, [0x38bdf8, 0x0ea5e9, 0x7dd3fc]);
      // Type IX Chondroitin Sulfate side-chains projecting outward
      const csMat = makeMat(THREE, 0xa855f7);
      for (let s = -3; s <= 3; s++) {
        const branch = createAlphaHelix(THREE, 0.05, 0.48, 2.5, 0.018, csMat);
        branch.position.set(s * 0.36, 0.28, 0);
        branch.rotation.z = 0.4;
        colGrp.add(branch);
      }
      root.add(tagSub(colGrp, sid, "col2_9_hybrid", "molecular"));

      // 2. Giant Coiled Hyaluronan (Hyaluronic Acid) Disaccharide Polymer Chains
      const haGrp = new THREE.Group();
      const haMat = makeMat(THREE, 0x2dd4bf);
      for (let c = 0; c < 3; c++) {
        const pts = [];
        for (let i = 0; i <= 48; i++) {
          const u = i / 48;
          const ang = u * Math.PI * 5 + c * 2.1;
          pts.push(
            new THREE.Vector3(
              (u - 0.5) * 2.8,
              Math.cos(ang) * 0.68 + (c - 1) * 0.25,
              Math.sin(ang) * 0.68
            )
          );
        }
        const curve = new THREE.CatmullRomCurve3(pts);
        haGrp.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 0.036, 9, false), haMat));
      }
      root.add(tagSub(haGrp, sid, "ha_polymer", "molecular"));

      // 3. L-Ascorbate (Vitamin C) Lactone Rings scavenging O₂
      const ascGrp = new THREE.Group();
      for (let k = 0; k < 5; k++) {
        const ring = createBallAndStick(
          THREE,
          [
            [0, 0.12, 0, 0xfacc15, 1],
            [0.11, 0.04, 0, 0xfacc15, 1],
            [0.07, -0.10, 0, 0xfacc15, 1],
            [-0.07, -0.10, 0, 0xfacc15, 1],
            [-0.11, 0.04, 0, 0xef4444, 1.1],
            [0.22, 0.12, 0, 0xef4444, 1]
          ],
          [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [1, 5]],
          1.05
        );
        const a = (k / 5) * Math.PI * 2;
        ring.position.set((k - 2) * 0.55, Math.sin(a) * 0.85, Math.cos(a) * 0.85);
        ascGrp.add(ring);
      }
      root.add(tagSub(ascGrp, sid, "ascorbate_mol", "molecular"));
      return root;
    },

    retina(THREE, sid, animators) {
      const root = new THREE.Group();
      // 1. DHA-Rich Photoreceptor Disc Lipid Bilayer
      const bilayer = createLipidBilayer(THREE, 11, 11, 0.26, 0x38bdf8, 0x0369a1, 0);
      root.add(tagSub(bilayer, sid, "disc_bilayer", "molecular"));

      // 2. Rhodopsin 7-Transmembrane α-Helix Bundle
      const rhoGrp = new THREE.Group();
      const rhoMat = makeMat(THREE, 0xc084fc, { clearcoat: 0.65 });
      let helix6 = null;
      for (let h = 0; h < 7; h++) {
        const ang = (h / 7) * Math.PI * 2;
        const hx = createAlphaHelix(THREE, 0.095, 1.15, 3.6, 0.048, rhoMat);
        hx.position.set(Math.cos(ang) * 0.31, 0.02, Math.sin(ang) * 0.31);
        hx.rotation.z = Math.sin(h) * 0.10;
        if (h === 5) helix6 = hx;
        rhoGrp.add(hx);
      }
      root.add(tagSub(rhoGrp, sid, "rhodopsin_7tm", "molecular"));

      // 3. 11-cis-Retinal Chromophore inside the pocket (animates cis -> all-trans straightening!)
      const retGrp = new THREE.Group();
      const iononeRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.10, 0.032, 8, 6),
        makeMat(THREE, 0xfacc15)
      );
      iononeRing.position.set(-0.14, 0.08, 0);
      const polyeneTail = new THREE.Group();
      const tailArm = createBallAndStick(
        THREE,
        [
          [0, 0, 0, 0xfacc15, 1],
          [0.12, 0.05, 0, 0xfacc15, 1],
          [0.24, 0.0, 0, 0xfacc15, 1],
          [0.35, 0.06, 0, 0x3b82f6, 1.15] // Protonated Schiff base Lys296!
        ],
        [[0, 1], [1, 2], [2, 3]],
        0.85
      );
      polyeneTail.add(tailArm);
      polyeneTail.position.set(-0.04, 0.08, 0);
      retGrp.add(iononeRing, polyeneTail);

      // Incoming Photon wavepacket
      const photon = new THREE.Mesh(
        new THREE.SphereGeometry(0.065, 12, 10),
        new THREE.MeshBasicMaterial({ color: 0x67e8f9 })
      );
      retGrp.add(photon);
      root.add(tagSub(retGrp, sid, "retinal_chromophore", "molecular"));

      // 4. Cytoplasmic Transducin (Gαtβγ) Heterotrimer below Rhodopsin
      const gtGrp = new THREE.Group();
      const gAlpha = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 16, 14),
        makeMat(THREE, 0x34d399)
      );
      gAlpha.scale.set(1.2, 0.85, 1.0);
      gAlpha.position.set(-0.14, -0.78, 0.08);
      const gBeta = new THREE.Mesh(
        new THREE.TorusGeometry(0.16, 0.065, 10, 7),
        makeMat(THREE, 0x10b981)
      );
      gBeta.position.set(0.22, -0.82, -0.05);
      gtGrp.add(gAlpha, gBeta);
      root.add(tagSub(gtGrp, sid, "transducin_gt", "molecular"));

      animators.push((t) => {
        const cycle = (t * 0.55) % 1;
        if (cycle < 0.45) {
          // Photon approaches 11-cis-retinal (bent)
          const p = cycle / 0.45;
          photon.visible = true;
          photon.position.set(-1.35 * (1 - p), 0.95 * (1 - p) + 0.08, 0);
          polyeneTail.rotation.z = -0.62; // 11-cis bend
          if (helix6) helix6.rotation.z = 0.05;
          gtGrp.position.x = 0;
        } else {
          // Photoisomerized to all-trans-retinal! Helix VI tilts out & Transducin activates!
          photon.visible = false;
          const act = Math.sin(((cycle - 0.45) / 0.55) * Math.PI);
          polyeneTail.rotation.z = -0.62 + act * 0.62; // straight all-trans!
          if (helix6) helix6.rotation.z = 0.05 + act * 0.28;
          gtGrp.position.x = act * 0.22;
        }
      });
      return root;
    },

    fovea(THREE, sid, animators) {
      const root = new THREE.Group();
      const bilayer = createLipidBilayer(THREE, 11, 9, 0.26, 0x64748b, 0x334155, 0);
      root.add(bilayer);

      // 1. L/M Cone Photopsin + 3 Hydroxyl Spectral Tuning Residues (Ser180, Tyr277, Thr285)
      const opsinGrp = new THREE.Group();
      const opsinMat = makeMat(THREE, 0xf97316, { clearcoat: 0.6 });
      for (let h = 0; h < 7; h++) {
        const a = (h / 7) * Math.PI * 2;
        const hx = createAlphaHelix(THREE, 0.09, 1.10, 3.4, 0.045, opsinMat);
        hx.position.set(Math.cos(a) * 0.29, 0, Math.sin(a) * 0.29);
        opsinGrp.add(hx);
      }
      // Highlighted polar OH spectral-tuning triad spheres
      const ohMat = makeMat(THREE, 0xef4444, { clearcoat: 0.9 });
      [
        [0.16, 0.14, 0.12],
        [-0.15, 0.05, 0.15],
        [0.05, -0.10, -0.16]
      ].forEach(([ox, oy, oz]) => {
        const s = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 10), ohMat);
        s.position.set(ox, oy, oz);
        opsinGrp.add(s);
      });
      root.add(tagSub(opsinGrp, sid, "cone_photopsin", "molecular"));

      // 2. Cone 11-cis-Retinal inside pocket
      const cRet = createBallAndStick(
        THREE,
        [
          [-0.12, 0.04, 0, 0xfde047, 1.2],
          [0.0, 0.08, 0, 0xfde047, 1],
          [0.12, 0.02, 0, 0xfde047, 1]
        ],
        [[0, 1], [1, 2]],
        1.0
      );
      root.add(tagSub(cRet, sid, "cone_retinal", "molecular"));

      // 3. Membrane-Spanning Lutein & Meso-Zeaxanthin Carotenoid Rivets
      const lutGrp = new THREE.Group();
      [
        [-0.95, 0.35],
        [0.95, -0.32],
        [-0.85, -0.52],
        [0.88, 0.52]
      ].forEach(([lx, lz]) => {
        const atoms = [];
        const bonds = [];
        for (let c = 0; c < 7; c++) {
          atoms.push([(c % 2) * 0.05, (c - 3) * 0.16, 0, 0xeab308, c === 0 || c === 6 ? 1.45 : 0.9]);
          if (c > 0) bonds.push([c - 1, c]);
        }
        // Terminal hydroxyl oxygens anchoring to polar phospholipid heads
        atoms.push([0.08, -0.62, 0, 0xef4444, 1.0], [0.08, 0.62, 0, 0xef4444, 1.0]);
        bonds.push([0, 7], [6, 8]);
        const mol = createBallAndStick(THREE, atoms, bonds, 0.95);
        mol.position.set(lx, 0, lz);
        lutGrp.add(mol);
      });
      root.add(tagSub(lutGrp, sid, "lutein_zeaxanthin", "molecular"));
      return root;
    },

    choroid(THREE, sid, animators) {
      const root = new THREE.Group();
      // 1. Hemoglobin α₂β₂ Tetramer + 2. Four Iron-Porphyrin Heme + O₂ Centers
      const hbGrp = new THREE.Group();
      const hemeGrp = new THREE.Group();
      const globinCoords = [
        [-0.44, 0.38, 0.22, 0xef4444],
        [0.44, 0.38, -0.22, 0xdc2626],
        [-0.44, -0.38, -0.22, 0xf87171],
        [0.44, -0.38, 0.22, 0xb91c1c]
      ];
      const o2Mols = [];

      globinCoords.forEach(([gx, gy, gz, col], idx) => {
        const sub = new THREE.Group();
        const gMat = makeMat(THREE, col, { clearcoat: 0.5 });
        for (let h = 0; h < 4; h++) {
          const hx = createAlphaHelix(THREE, 0.08, 0.52, 2.2, 0.042, gMat);
          hx.rotation.set(h * 0.8, h * 1.1, 0.4);
          hx.position.set(Math.cos(h * 1.6) * 0.14, Math.sin(h * 1.6) * 0.14, 0);
          sub.add(hx);
        }
        sub.position.set(gx, gy, gz);
        hbGrp.add(sub);

        // Planar Heme Porphyrin + Fe²⁺ + O₂
        const heme = new THREE.Group();
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.14, 0.028, 8, 4),
          makeMat(THREE, 0xfacc15)
        );
        const fe = new THREE.Mesh(
          new THREE.SphereGeometry(0.065, 12, 10),
          makeMat(THREE, 0xf97316, { metalness: 0.5 })
        );
        const o2 = createBallAndStick(
          THREE,
          [
            [-0.045, 0, 0, 0x38bdf8, 0.9],
            [0.045, 0, 0, 0x38bdf8, 0.9]
          ],
          [[0, 1]],
          1.0
        );
        heme.add(ring, fe, o2);
        heme.position.set(gx * 1.15, gy * 1.05, gz * 1.25);
        hemeGrp.add(heme);
        o2Mols.push({ mesh: o2, phase: idx * 0.8 });
      });
      root.add(tagSub(hbGrp, sid, "hb_tetramer", "molecular"));
      root.add(tagSub(hemeGrp, sid, "heme_porphyrin", "molecular"));

      // 3. VEGF-A / VEGFR2 Receptor Complex on side
      const vegfGrp = new THREE.Group();
      const rMat = makeMat(THREE, 0x38bdf8);
      for (const s of [-0.16, 0.16]) {
        const stalk = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.75, 8, 12), rMat);
        stalk.position.set(1.42 + s, -0.15, 0);
        vegfGrp.add(stalk);
      }
      const ligand = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.18, 1),
        makeMat(THREE, 0x34d399)
      );
      ligand.position.set(1.42, 0.36, 0);
      vegfGrp.add(ligand);
      root.add(tagSub(vegfGrp, sid, "vegf_dimer", "molecular"));

      animators.push((t) => {
        hbGrp.scale.setScalar(1 + Math.sin(t * 2.2) * 0.028); // T <-> R allosteric breathing!
        o2Mols.forEach((o) => {
          o.mesh.position.z = 0.14 + Math.max(0, Math.sin(t * 1.8 + o.phase)) * 0.22;
        });
      });
      return root;
    },

    optic_nerve(THREE, sid, animators) {
      const root = new THREE.Group();
      // 1. 4-Domain Nav1.6 Voltage-Gated Sodium Channel in Nodal Membrane
      const navGrp = new THREE.Group();
      const nodalBilayer = createLipidBilayer(THREE, 8, 8, 0.25, 0x475569, 0x1e293b, 0);
      nodalBilayer.position.x = -0.55;
      navGrp.add(nodalBilayer);

      const domMat = makeMat(THREE, 0x38bdf8, { clearcoat: 0.7 });
      const s4Mat = makeMat(THREE, 0x60a5fa);
      const s4Sensors = [];
      for (let d = 0; d < 4; d++) {
        const a = (d / 4) * Math.PI * 2 + Math.PI / 4;
        const dom = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.56, 10, 14), domMat);
        dom.position.set(-0.55 + Math.cos(a) * 0.30, 0, Math.sin(a) * 0.30);
        navGrp.add(dom);

        const s4 = createAlphaHelix(THREE, 0.06, 0.72, 2.8, 0.032, s4Mat);
        s4.position.set(-0.55 + Math.cos(a) * 0.48, 0, Math.sin(a) * 0.48);
        navGrp.add(s4);
        s4Sensors.push(s4);
      }
      root.add(tagSub(navGrp, sid, "nav16_channel", "molecular"));

      // 2. Streaming Na⁺ Ions through Nav1.6 Selectivity Filter
      const naGrp = new THREE.Group();
      const naMat = makeMat(THREE, 0xfde047, { clearcoat: 0.9 });
      const naIons = [];
      for (let k = 0; k < 6; k++) {
        const ion = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 10), naMat);
        naGrp.add(ion);
        naIons.push({ mesh: ion, phase: k / 6 });
      }
      root.add(tagSub(naGrp, sid, "na_ion_stream", "molecular"));

      // 3. Compact Myelin Bilayers zippered by Myelin Basic Protein (MBP) (right side)
      const mbpGrp = new THREE.Group();
      const mSheet1 = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 0.14, 1.35),
        makeMat(THREE, 0x94a3b8)
      );
      mSheet1.position.set(1.05, 0.28, 0);
      const mSheet2 = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 0.14, 1.35),
        makeMat(THREE, 0x94a3b8)
      );
      mSheet2.position.set(1.05, -0.28, 0);
      mbpGrp.add(mSheet1, mSheet2);

      const mbpMat = makeMat(THREE, 0xc084fc);
      for (let z = -0.45; z <= 0.45; z += 0.30) {
        const zipper = createAlphaHelix(THREE, 0.07, 0.42, 2.2, 0.035, mbpMat);
        zipper.position.set(1.05, 0, z);
        mbpGrp.add(zipper);
      }
      root.add(tagSub(mbpGrp, sid, "mbp_bilayer", "molecular"));

      animators.push((t) => {
        const gate = Math.sin(t * 2.5) * 0.08;
        s4Sensors.forEach((s) => (s.position.y = gate));
        naIons.forEach((n) => {
          const u = (t * 0.7 + n.phase) % 1;
          n.mesh.position.set(-0.55, 0.95 - u * 1.9, 0);
        });
      });
      return root;
    },

    muscles(THREE, sid, animators) {
      const root = new THREE.Group();
      // 1. Double-Stranded Helical F-Actin Thin Filament (top track)
      const actinGrp = new THREE.Group();
      const aMat1 = makeMat(THREE, 0x38bdf8);
      const aMat2 = makeMat(THREE, 0x0284c7);
      for (let i = 0; i < 22; i++) {
        const x = (i - 10.5) * 0.14;
        const a = i * 0.48;
        for (const strand of [0, Math.PI]) {
          const gActin = new THREE.Mesh(
            new THREE.SphereGeometry(0.11, 12, 10),
            strand === 0 ? aMat1 : aMat2
          );
          gActin.position.set(x, 0.55 + Math.cos(a + strand) * 0.11, Math.sin(a + strand) * 0.11);
          actinGrp.add(gActin);
        }
      }
      root.add(tagSub(actinGrp, sid, "f_actin_helix", "molecular"));

      // 2. Tropomyosin Cable + Troponin (TnC/TnI/TnT) & Mg-ATP
      const tropGrp = new THREE.Group();
      const tmHelix = createTripleHelix(THREE, 3.0, 0.16, 2.6, [0xfacc15, 0xf59e0b]);
      tmHelix.position.y = 0.55;
      tropGrp.add(tmHelix);
      for (const tx of [-0.85, 0.45]) {
        const tn = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.16, 1),
          makeMat(THREE, 0xeab308)
        );
        tn.position.set(tx, 0.76, 0.16);
        tropGrp.add(tn);
      }
      root.add(tagSub(tropGrp, sid, "troponin_atp", "molecular"));

      // 3. Superfast Myosin II (MYH13) Thick Backbone + Power-Stroking S1 Motor Heads!
      const myoGrp = new THREE.Group();
      const myoMat = makeMat(THREE, 0xf43f5e, { clearcoat: 0.65 });
      const thickRod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.16, 3.1, 16),
        makeMat(THREE, 0xbe123c)
      );
      thickRod.rotation.z = Math.PI / 2;
      thickRod.position.y = -0.58;
      myoGrp.add(thickRod);

      const heads = [];
      for (let h = -2; h <= 2; h++) {
        const pivot = new THREE.Group();
        pivot.position.set(h * 0.58, -0.45, 0);
        const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.58, 10), myoMat);
        neck.position.y = 0.28;
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 12), myoMat);
        head.scale.set(1.45, 0.85, 0.9);
        head.position.set(0.08, 0.62, 0);
        pivot.add(neck, head);
        myoGrp.add(pivot);
        heads.push({ pivot, phase: h * 0.9 });
      }
      root.add(tagSub(myoGrp, sid, "myosin_motor", "molecular"));

      animators.push((t) => {
        heads.forEach((h) => {
          const swing = Math.sin(t * 3.2 + h.phase);
          h.pivot.rotation.z = swing * 0.36;
          h.pivot.position.y = -0.46 + Math.max(0, swing) * 0.12;
        });
      });
      return root;
    }
  };

  function buildScene(THREE, structureId, scaleLevel) {
    const group = new THREE.Group();
    group.name = `Micro_${structureId}_${scaleLevel}`;
    const animators = [];

    // Subtle scientific grid ring / microscope reference stage
    const ringGrid = new THREE.PolarGridHelper(
      2.35,
      12,
      6,
      64,
      scaleLevel === "tissue" ? 0x334155 : 0x1e3a5f,
      scaleLevel === "tissue" ? 0x1e293b : 0x0f172a
    );
    ringGrid.position.y = -1.55;
    group.add(ringGrid);

    // Ambient microscopic particles
    const dust = createAmbientParticles(
      THREE,
      120,
      4.6,
      scaleLevel === "tissue" ? 0xa78bfa : 0x34d399
    );
    group.add(dust);
    animators.push((t) => {
      dust.rotation.y = t * 0.04;
    });

    const table = scaleLevel === "tissue" ? tissueBuilders : molecularBuilders;
    const builder = table[structureId] || table.retina;
    const content = builder(THREE, structureId, animators);
    group.add(content);

    return {
      root: group,
      update(elapsedTime) {
        for (let i = 0; i < animators.length; i++) {
          animators[i](elapsedTime);
        }
      },
      dispose() {
        group.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
            else obj.material.dispose();
          }
        });
      }
    };
  }

  return { buildScene };
})();
