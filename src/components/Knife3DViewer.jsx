import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/* ═══════════════════════════════════════════════════════════════
   X KNIFES — Realistic WebGL 3D Knife Engine (Three.js + HDR)
   PMREM Studio Environment · Brushed Steel & Anodized Titanium
   Collision-Free Balisong Kinematics · Authentic Trick Physics
   ═══════════════════════════════════════════════════════════════ */

function createKnifeMesh(type, bladeColorHex, accentColorHex) {
  const root = new THREE.Group();

  const bladeMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(bladeColorHex || '#d8e0eb'),
    metalness: 0.94,
    roughness: 0.14,
    envMapIntensity: 1.6,
  });

  const edgeSteelMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#f4f7fb'),
    metalness: 0.98,
    roughness: 0.08,
    envMapIntensity: 1.8,
  });

  const titaniumMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#2c3040'),
    metalness: 0.85,
    roughness: 0.28,
    envMapIntensity: 1.3,
  });

  const carbonMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#181a24'),
    metalness: 0.35,
    roughness: 0.45,
    envMapIntensity: 1.0,
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accentColorHex || '#ff2d2d'),
    metalness: 0.85,
    roughness: 0.2,
    emissive: new THREE.Color(accentColorHex || '#ff2d2d'),
    emissiveIntensity: 0.18,
    envMapIntensity: 1.4,
  });

  // ── 1. BUTTERFLY KNIFE (CS2 / Custom Titanium Balisong) ─────
  if (type === 'butterfly') {
    // Curved CS2-style balisong blade
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(-0.14, -0.05);
    bladeShape.lineTo(0.14, -0.05);
    bladeShape.quadraticCurveTo(0.24, 0.75, 0.2, 1.55);
    bladeShape.quadraticCurveTo(0.14, 2.05, 0.0, 2.35);
    bladeShape.quadraticCurveTo(-0.16, 1.95, -0.22, 1.4);
    bladeShape.quadraticCurveTo(-0.22, 0.65, -0.14, -0.05);
    bladeShape.closePath();

    // Weight-reduction slot in blade
    const bladeSlot = new THREE.Path();
    bladeSlot.absellipse(0, 0.85, 0.035, 0.35, 0, Math.PI * 2, true, 0);
    bladeShape.holes.push(bladeSlot);

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.028,
      bevelSize: 0.022,
      bevelSegments: 4,
    });
    bladeGeo.translate(0, 0, -0.0275);
    const blade = new THREE.Mesh(bladeGeo, bladeMat);
    blade.position.set(0, 0.08, 0);
    root.add(blade);

    // Tang & Zen pin collar
    const tang = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.22, 0.09), edgeSteelMat);
    tang.position.set(0, 0.04, 0);
    root.add(tang);

    // Helper to build a machined skeletonized titanium handle
    const buildHandle = (isBite) => {
      const hShape = new THREE.Shape();
      hShape.moveTo(-0.11, 0.08);
      hShape.lineTo(0.11, 0.08);
      hShape.lineTo(0.13, -2.05);
      hShape.quadraticCurveTo(0, -2.22, -0.13, -2.05);
      hShape.closePath();

      // Speed holes along handle
      for (let i = 0; i < 4; i++) {
        const hole = new THREE.Path();
        hole.absellipse(0, -0.42 - i * 0.4, 0.042, 0.11, 0, Math.PI * 2, true, 0);
        hShape.holes.push(hole);
      }

      const hGeo = new THREE.ExtrudeGeometry(hShape, {
        depth: 0.15,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.015,
        bevelSegments: 3,
      });
      hGeo.translate(0, 0, -0.075);

      const handleMesh = new THREE.Mesh(hGeo, isBite ? carbonMat : titaniumMat);
      return handleMesh;
    };

    const screwGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.22, 24);
    screwGeo.rotateX(Math.PI / 2);

    // SAFE HANDLE (Left side: x = -0.17).
    // Open = 0 rad (hanging down). Closed = -Math.PI (swings OUT left & UP!).
    const safePivot = new THREE.Group();
    safePivot.position.set(-0.17, 0, 0);
    safePivot.add(new THREE.Mesh(screwGeo, accentMat));
    safePivot.add(buildHandle(false));

    const safeAccentPin = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.19, 16), accentMat);
    safeAccentPin.rotation.x = Math.PI / 2;
    safeAccentPin.position.set(0, -1.96, 0);
    safePivot.add(safeAccentPin);

    // BITE HANDLE (Right side: x = +0.17).
    // Open = 0 rad (hanging down). Closed = +Math.PI (swings OUT right & UP!).
    const bitePivot = new THREE.Group();
    bitePivot.position.set(0.17, 0, 0);
    bitePivot.add(new THREE.Mesh(screwGeo, edgeSteelMat));
    bitePivot.add(buildHandle(true));

    // T-Latch on bite handle
    const latch = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.24, 0.1), accentMat);
    latch.position.set(-0.07, -2.18, 0);
    bitePivot.add(latch);

    root.add(safePivot);
    root.add(bitePivot);

    root.userData = { type, safePivot, bitePivot };
    return root;
  }

  // ── 2. KARAMBIT (Swept Hawk-Bill + Contoured Grip + Ring) ───
  if (type === 'karambit') {
    const assembly = new THREE.Group();

    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(-0.08, 0.05);
    bladeShape.quadraticCurveTo(0.75, 0.3, 1.18, 1.05);
    bladeShape.quadraticCurveTo(1.32, 1.55, 0.92, 1.98);
    bladeShape.quadraticCurveTo(0.84, 1.48, 0.52, 0.95);
    bladeShape.quadraticCurveTo(0.24, 0.52, -0.18, 0.35);
    bladeShape.closePath();

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 4,
    });
    bladeGeo.translate(0, 0, -0.03);
    const blade = new THREE.Mesh(bladeGeo, bladeMat);
    assembly.add(blade);

    // Contoured finger-grooved handle
    const handleShape = new THREE.Shape();
    handleShape.moveTo(-0.22, 0.32);
    handleShape.quadraticCurveTo(-0.44, -0.3, -0.35, -0.85);
    handleShape.quadraticCurveTo(-0.42, -1.15, -0.22, -1.48);
    handleShape.lineTo(0.14, -1.48);
    handleShape.quadraticCurveTo(0.02, -0.7, 0.08, 0.14);
    handleShape.closePath();

    const handleGeo = new THREE.ExtrudeGeometry(handleShape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.02,
      bevelSegments: 3,
    });
    handleGeo.translate(0, 0, -0.09);
    const handle = new THREE.Mesh(handleGeo, carbonMat);
    assembly.add(handle);

    // Titanium handle screws
    for (let i = 0; i < 2; i++) {
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.24, 16), accentMat);
      pin.rotation.x = Math.PI / 2;
      pin.position.set(-0.14, -0.25 - i * 0.85, 0);
      assembly.add(pin);
    }

    // Beveled Finger Ring
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.075, 20, 48), titaniumMat);
    ring.position.set(-0.04, -1.76, 0);
    assembly.add(ring);

    const ringAccent = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.025, 12, 48), accentMat);
    ringAccent.position.set(-0.04, -1.76, 0);
    assembly.add(ringAccent);

    assembly.position.set(-0.25, 0.15, 0);
    root.add(assembly);
    root.userData = { type, assembly };
    return root;
  }

  // ── 3. M9 BAYONET (Clip-Point, Sawback, Crossguard & Grip) ──
  if (type === 'm9-bayonet') {
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(-0.24, 0);
    bladeShape.lineTo(0.24, 0);
    bladeShape.lineTo(0.26, 1.55);
    bladeShape.lineTo(0.06, 2.3);
    bladeShape.lineTo(-0.14, 1.98);
    bladeShape.lineTo(-0.24, 1.48);
    // Sawback spine teeth
    for (let i = 0; i < 6; i++) {
      const y = 1.35 - i * 0.16;
      bladeShape.lineTo(-0.28, y);
      bladeShape.lineTo(-0.23, y - 0.08);
    }
    bladeShape.closePath();

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.07,
      bevelEnabled: true,
      bevelThickness: 0.032,
      bevelSize: 0.024,
      bevelSegments: 4,
    });
    bladeGeo.translate(0, 0, -0.035);
    const blade = new THREE.Mesh(bladeGeo, bladeMat);
    blade.position.y = 0.06;
    root.add(blade);

    // Fuller groove
    const fuller = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.25, 0.13), accentMat);
    fuller.position.set(0.05, 0.88, 0);
    root.add(fuller);

    // Crossguard + muzzle ring
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.14, 0.24), titaniumMat);
    root.add(guard);

    const muzzleRing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.04, 16, 32), edgeSteelMat);
    muzzleRing.position.set(-0.42, 0, 0);
    muzzleRing.rotation.y = Math.PI / 2;
    root.add(muzzleRing);

    // Ribbed tactical grip
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 1.72, 24), carbonMat);
    handle.position.set(0, -0.92, 0);
    root.add(handle);

    for (let i = 0; i < 7; i++) {
      const rib = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.026, 12, 28), accentMat);
      rib.rotation.x = Math.PI / 2;
      rib.position.set(0, -0.32 - i * 0.2, 0);
      root.add(rib);
    }

    const pommel = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 0.22, 24), titaniumMat);
    pommel.position.set(0, -1.86, 0);
    root.add(pommel);

    root.userData = { type };
    return root;
  }

  // ── 4. SKELETON KNIFE (CNC Machined One-Piece Steel) ─────────
  const skelShape = new THREE.Shape();
  skelShape.moveTo(-0.22, -1.86);
  skelShape.lineTo(0.22, -1.86);
  skelShape.lineTo(0.28, -0.15);
  skelShape.lineTo(0.18, 0.1);
  skelShape.lineTo(0.28, 0.4);
  skelShape.lineTo(0.24, 1.55);
  skelShape.lineTo(0, 2.28);
  skelShape.lineTo(-0.24, 1.55);
  skelShape.lineTo(-0.28, 0.4);
  skelShape.lineTo(-0.18, 0.1);
  skelShape.lineTo(-0.28, -0.15);
  skelShape.closePath();

  const addOvalHole = (y, rx, ry) => {
    const hole = new THREE.Path();
    hole.absellipse(0, y, rx, ry, 0, Math.PI * 2, true, 0);
    skelShape.holes.push(hole);
  };
  addOvalHole(1.12, 0.08, 0.36);
  addOvalHole(-0.45, 0.11, 0.38);
  addOvalHole(-1.32, 0.1, 0.32);

  const skelGeo = new THREE.ExtrudeGeometry(skelShape, {
    depth: 0.07,
    bevelEnabled: true,
    bevelThickness: 0.028,
    bevelSize: 0.02,
    bevelSegments: 4,
  });
  skelGeo.translate(0, 0, -0.035);
  const skelMesh = new THREE.Mesh(skelGeo, bladeMat);
  root.add(skelMesh);

  const ringAccent = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.04, 16, 32), accentMat);
  ringAccent.position.set(0, -1.96, 0);
  root.add(ringAccent);

  root.userData = { type };
  return root;
}

export default function Knife3DViewer({
  knife,
  trickTrigger = 0,
  autoRotate = true,
  showGrid = true,
  height = 420,
  onRotationChange,
}) {
  const mountRef = useRef(null);
  const stateRef = useRef({
    rotX: 0.12,
    rotY: -0.45,
    velX: 0,
    velY: 0,
    zoom: 1,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    trickTime: -1,
    autoRotate,
  });

  const [isDraggingUI, setIsDraggingUI] = useState(false);

  useEffect(() => {
    stateRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    if (trickTrigger > 0) {
      stateRef.current.trickTime = 0;
    }
  }, [trickTrigger]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const h = container.clientHeight || height;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / h, 0.1, 100);
    camera.position.set(0, 0.15, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.4;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // ── Studio HDR Environment Map (Makes metal gleam realistically!) ──
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    // ── Key, Rim & Fill Lights ───────────────────────────────
    const ambient = new THREE.AmbientLight('#ffffff', 0.6);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#ffffff', 2.8);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(knife?.accentColor || '#ff2d2d', 6.5, 20);
    rimLight.position.set(-3.5, 1.5, -2.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight('#bae6fd', 1.5);
    fillLight.position.set(-4, -2, 4);
    scene.add(fillLight);

    // ── Optional 3D Pedestal Grid ─────────────────────────────
    if (showGrid) {
      const gridHelper = new THREE.GridHelper(8, 16, 0xff2d2d, 0x26263a);
      gridHelper.position.y = -2.45;
      gridHelper.material.opacity = 0.35;
      gridHelper.material.transparent = true;
      scene.add(gridHelper);
    }

    // ── Build Real 3D Knife Mesh ──────────────────────────────
    const knifeGroup = createKnifeMesh(
      knife?.type || 'butterfly',
      knife?.bladeColor || '#d8e0eb',
      knife?.accentColor || '#ff2d2d'
    );
    scene.add(knifeGroup);

    let animId = 0;
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const s = stateRef.current;

      if (!s.isDragging) {
        s.rotX += s.velX;
        s.rotY += s.velY;
        s.velX *= 0.92;
        s.velY *= 0.92;

        if (s.autoRotate && s.trickTime < 0) {
          s.rotY += dt * 1.15;
        }
      }

      s.rotX = Math.max(-1.4, Math.min(1.4, s.rotX));

      let extraRotX = 0;
      let extraRotY = 0;
      let extraRotZ = 0;
      let extraPosY = Math.sin(now * 0.0025) * 0.05;

      // ── Collision-Free High-Speed Balisong Combo (5.0s) ────
      if (knifeGroup.userData.type === 'butterfly') {
        const { safePivot, bitePivot } = knifeGroup.userData;
        if (s.trickTime >= 0) {
          s.trickTime += dt;
          const dur = 5.0;
          const p = Math.min(s.trickTime / dur, 1);

          if (p < 1) {
            // 1) Fast outward snap close (0.00 -> 0.14)
            if (p < 0.14) {
              const k = Math.sin((p / 0.14) * Math.PI * 0.5);
              safePivot.rotation.z = -Math.PI * k;
              bitePivot.rotation.z = Math.PI * k;
            }
            // 2) Rapid Double Y2K Rollover (0.14 -> 0.44)
            else if (p < 0.44) {
              const k = (p - 0.14) / 0.3;
              const wave = Math.sin(k * Math.PI * 2);
              safePivot.rotation.z = -Math.PI;
              bitePivot.rotation.z = Math.PI * (0.5 + 0.5 * Math.cos(k * Math.PI * 2));
              extraRotZ = Math.PI * 6 * k;
              extraRotX = wave * 0.55;
            }
            // 3) High-speed Chaplin aerial spin (0.44 -> 0.74)
            else if (p < 0.74) {
              const k = (p - 0.44) / 0.3;
              safePivot.rotation.z = -Math.PI * (1 - Math.abs(Math.sin(k * Math.PI * 2)));
              bitePivot.rotation.z = Math.PI * Math.abs(Math.sin(k * Math.PI * 2));
              extraRotY = Math.PI * 6 * k;
              extraRotZ = Math.PI * 4 * k;
              extraPosY += Math.sin(k * Math.PI) * 0.4;
            }
            // 4) Snappy Zenith Open & Lock (0.74 -> 1.00)
            else {
              const k = (p - 0.74) / 0.26;
              const snap = 1 - Math.pow(1 - k, 4);
              safePivot.rotation.z = -Math.PI * 0.65 * (1 - snap);
              bitePivot.rotation.z = Math.PI * 0.65 * (1 - snap);
              extraRotZ = Math.PI * 2 * snap;
              extraRotY = Math.sin(k * Math.PI) * 0.6;
            }
          } else {
            s.trickTime = -1;
            safePivot.rotation.z = 0;
            bitePivot.rotation.z = 0;
          }
        } else {
          safePivot.rotation.z = THREE.MathUtils.lerp(safePivot.rotation.z, 0, 0.2);
          bitePivot.rotation.z = THREE.MathUtils.lerp(bitePivot.rotation.z, 0, 0.2);
        }
      } else if (knifeGroup.userData.type === 'karambit' && s.trickTime >= 0) {
        s.trickTime += dt;
        const p = s.trickTime / 4.5;
        if (p < 1) {
          // High-speed multi-spin finger-ring twirl (6 full fast rotations)
          const ease = 1 - Math.pow(1 - p, 2);
          extraRotZ = Math.PI * 12 * ease;
          extraRotX = Math.sin(p * Math.PI * 6) * 0.45;
          extraRotY = Math.sin(p * Math.PI * 3) * 0.55;
          extraPosY += Math.sin(p * Math.PI * 2) * 0.28;
        } else {
          s.trickTime = -1;
        }
      } else if (knifeGroup.userData.type === 'm9-bayonet' && s.trickTime >= 0) {
        s.trickTime += dt;
        const p = s.trickTime / 4.6;
        if (p < 1) {
          // Fast Double Tactical Flip-Catch + Slash + Rapid Edge Inspect
          if (p < 0.38) {
            const k = p / 0.38;
            extraRotX = -Math.PI * 6 * k;
            extraPosY += Math.sin(k * Math.PI * 2) * 0.42;
          } else if (p < 0.68) {
            const k = (p - 0.38) / 0.3;
            extraRotZ = Math.sin(k * Math.PI * 2) * -1.1;
            extraRotX = Math.sin(k * Math.PI * 2) * 0.65;
          } else {
            const k = (p - 0.68) / 0.32;
            extraRotY = Math.sin(k * Math.PI * 4) * 1.1;
          }
        } else {
          s.trickTime = -1;
        }
      } else if (knifeGroup.userData.type === 'skeleton' && s.trickTime >= 0) {
        s.trickTime += dt;
        const p = s.trickTime / 4.4;
        if (p < 1) {
          // Rapid Triple Aerial Gyroscopic Throw-Spin
          extraRotX = Math.PI * 10 * p;
          extraRotY = Math.PI * 6 * p;
          extraRotZ = Math.sin(p * Math.PI * 4) * 0.5;
          extraPosY += Math.abs(Math.sin(p * Math.PI * 2)) * 0.65;
        } else {
          s.trickTime = -1;
        }
      }

      knifeGroup.rotation.set(s.rotX + extraRotX, s.rotY + extraRotY, extraRotZ);
      knifeGroup.position.y = extraPosY;
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 6.2 / s.zoom, 0.12);

      if (onRotationChange) {
        onRotationChange({
          x: Math.round(THREE.MathUtils.radToDeg(s.rotX)),
          y: Math.round(((THREE.MathUtils.radToDeg(s.rotY) % 360) + 360) % 360),
          zoom: Math.round(s.zoom * 100),
        });
      }

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const nh = container.clientHeight || height;
      camera.aspect = w / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(w, nh);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      envRT.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
    };
  }, [knife?.id, knife?.type, knife?.bladeColor, knife?.accentColor, showGrid, height]);

  const handlePointerDown = (e) => {
    stateRef.current.isDragging = true;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
    stateRef.current.velX = 0;
    stateRef.current.velY = 0;
    setIsDraggingUI(true);
  };

  const handlePointerMove = (e) => {
    const s = stateRef.current;
    if (!s.isDragging) return;
    const dx = e.clientX - s.lastX;
    const dy = e.clientY - s.lastY;
    s.velY = dx * 0.008;
    s.velX = dy * 0.008;
    s.rotY += s.velY;
    s.rotX += s.velX;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
  };

  const handlePointerUp = () => {
    stateRef.current.isDragging = false;
    setIsDraggingUI(false);
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const s = stateRef.current;
    s.zoom = Math.max(0.65, Math.min(2.1, s.zoom - e.deltaY * 0.001));
  };

  return (
    <div
      ref={mountRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onWheel={handleWheel}
      style={{
        width: '100%',
        height: `${height}px`,
        cursor: isDraggingUI ? 'grabbing' : 'grab',
        touchAction: 'none',
        userSelect: 'none',
      }}
    />
  );
}
