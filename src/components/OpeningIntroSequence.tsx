import {useEffect, useRef, useState} from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import {Volume2, VolumeX} from 'lucide-react';

interface OpeningIntroSequenceProps {
  onComplete: () => void;
}

const _dummy = new THREE.Object3D();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function playProceduralGlassChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;
    const freqs = [1046.5, 1318.5, 1567.98, 2093.0, 2637.02];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, now + i * 0.025);
      osc.frequency.exponentialRampToValueAtTime(f * 0.985, now + 0.55);
      gain.gain.setValueAtTime(0.0001, now + i * 0.025);
      gain.gain.exponentialRampToValueAtTime(0.035, now + i * 0.025 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.025);
      osc.stop(now + 0.65);
    });
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 900);
  } catch {
    // Ignore blocked audio contexts cleanly
  }
}

export function OpeningIntroSequence({onComplete}: OpeningIntroSequenceProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const shockwaveRef = useRef<HTMLDivElement | null>(null);

  const [stageLabel, setStageLabel] = useState('STAGE 01 · BLUEPRINT GRID INITIALIZATION');
  const [progressPct, setProgressPct] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const soundEnabledRef = useRef(soundEnabled);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  const triggerExit = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.45,
        ease: 'power2.out',
        onComplete: () => onCompleteRef.current(),
      });
    } else {
      onCompleteRef.current();
    }
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      onCompleteRef.current();
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05070c);
    scene.fog = new THREE.FogExp2(0x05070c, 0.036);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(42, width / Math.max(height, 1), 0.1, 120);
    camera.position.set(10.5, 8.2, 10.5);
    camera.lookAt(0, 1.1, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      onCompleteRef.current();
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // 3-Point Lighting Rig
    const hemi = new THREE.HemisphereLight(0x67e8f9, 0x0f172a, 1.1);
    scene.add(hemi);

    const warmKey = new THREE.DirectionalLight(0xffedd5, 2.2);
    warmKey.position.set(8, 12, 6);
    scene.add(warmKey);

    const cyanRim = new THREE.DirectionalLight(0x06b6d4, 1.8);
    cyanRim.position.set(-8, 6, -7);
    scene.add(cyanRim);

    const interiorLight = new THREE.PointLight(0xf59e0b, 0, 12);
    interiorLight.position.set(0, 2.1, 0);
    scene.add(interiorLight);

    const disposables: {dispose: () => void}[] = [];

    // STAGE 1: Isometric Wireframe Blueprint Grid drawing itself line-by-line
    const gridVertices: number[] = [];
    const extent = 9;
    const step = 1.0;
    for (let i = -extent; i <= extent; i += step) {
      // X-axis lines
      gridVertices.push(-extent, 0, i, extent, 0, i);
      // Z-axis lines
      gridVertices.push(i, 0, -extent, i, 0, extent);
    }
    // Inner villa blueprint perimeter datum lines
    const planLines = [
      [-3.2, 0.02, -2.2, 3.2, 0.02, -2.2],
      [3.2, 0.02, -2.2, 3.2, 0.02, 2.2],
      [3.2, 0.02, 2.2, -3.2, 0.02, 2.2],
      [-3.2, 0.02, 2.2, -3.2, 0.02, -2.2],
      [0.4, 0.02, -2.2, 0.4, 0.02, 2.2],
      [-3.2, 0.02, 0.2, 0.4, 0.02, 0.2],
    ];
    planLines.forEach((l) => gridVertices.push(...l));

    const blueprintGeo = new THREE.BufferGeometry();
    blueprintGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridVertices, 3));
    const totalGridVertices = gridVertices.length / 3;
    blueprintGeo.setDrawRange(0, 0);

    const blueprintMat = new THREE.LineBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.72,
    });
    const blueprintLines = new THREE.LineSegments(blueprintGeo, blueprintMat);
    scene.add(blueprintLines);
    disposables.push(blueprintGeo, blueprintMat);

    // STAGE 2: Modern Glass Villa Real-Time Construction Group
    const villaGroup = new THREE.Group();
    scene.add(villaGroup);

    const concreteMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.75,
      metalness: 0.15,
    });
    const brickMat = new THREE.MeshStandardMaterial({
      color: 0x9a4e32,
      roughness: 0.85,
      metalness: 0.05,
    });
    const slabMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.5,
      metalness: 0.2,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x67e8f9,
      roughness: 0.12,
      metalness: 0.1,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const amberGlowMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.4,
      roughness: 0.3,
    });
    disposables.push(concreteMat, brickMat, slabMat, glassMat, amberGlowMat);

    // Foundation Floor Slab
    const floorGeo = new THREE.BoxGeometry(6.6, 0.22, 4.6);
    const floorSlab = new THREE.Mesh(floorGeo, slabMat);
    floorSlab.position.set(0, 1.8, 0);
    floorSlab.scale.set(0.01, 1, 0.01);
    villaGroup.add(floorSlab);
    disposables.push(floorGeo);

    // 6 Structural Columns (Bottom-pivoted via geometry translation)
    const colGeo = new THREE.BoxGeometry(0.26, 2.8, 0.26);
    colGeo.translate(0, 1.4, 0);
    disposables.push(colGeo);

    const colCoords: [number, number][] = [
      [-3.05, -2.05],
      [0.15, -2.05],
      [3.05, -2.05],
      [-3.05, 2.05],
      [0.15, 2.05],
      [3.05, 2.05],
    ];
    const columns: THREE.Mesh[] = colCoords.map(([x, z]) => {
      const col = new THREE.Mesh(colGeo, concreteMat);
      col.position.set(x, 0.11, z);
      col.scale.set(1, 0.001, 1);
      villaGroup.add(col);
      return col;
    });

    // Layer-by-Layer Brick Walls (3 horizontal courses on back & side walls)
    const backCourseGeo = new THREE.BoxGeometry(3.2, 0.85, 0.2);
    backCourseGeo.translate(0, 0.425, 0);
    const sideCourseGeo = new THREE.BoxGeometry(0.2, 0.85, 4.1);
    sideCourseGeo.translate(0, 0.425, 0);
    disposables.push(backCourseGeo, sideCourseGeo);

    const wallCourses: THREE.Mesh[] = [];
    for (let layer = 0; layer < 3; layer++) {
      const backWall = new THREE.Mesh(backCourseGeo, brickMat);
      backWall.position.set(-1.45, 0.15 + layer * 0.88, -2.05);
      backWall.scale.set(1, 0.001, 1);
      villaGroup.add(backWall);
      wallCourses.push(backWall);

      const sideWall = new THREE.Mesh(sideCourseGeo, brickMat);
      sideWall.position.set(-3.05, 0.15 + layer * 0.88, 0);
      sideWall.scale.set(1, 0.001, 1);
      villaGroup.add(sideWall);
      wallCourses.push(sideWall);
    }

    // Cantilevered Roof Slab + Warm Amber Cove Trim
    const roofGeo = new THREE.BoxGeometry(7.1, 0.24, 5.0);
    const roofSlab = new THREE.Mesh(roofGeo, slabMat);
    roofSlab.position.set(0, 5.8, 0);
    roofSlab.visible = false;
    villaGroup.add(roofSlab);

    const trimGeo = new THREE.BoxGeometry(6.9, 0.08, 4.8);
    const amberTrim = new THREE.Mesh(trimGeo, amberGlowMat);
    amberTrim.position.set(0, 2.86, 0);
    amberTrim.scale.set(0.01, 1, 0.01);
    villaGroup.add(amberTrim);
    disposables.push(roofGeo, trimGeo);

    // Modern Glass Curtain Wall Facades (Front & Right)
    const frontGlassGeo = new THREE.BoxGeometry(6.0, 2.6, 0.06);
    const frontGlass = new THREE.Mesh(frontGlassGeo, glassMat);
    frontGlass.position.set(0, 1.45, 2.05);
    villaGroup.add(frontGlass);

    const rightGlassGeo = new THREE.BoxGeometry(0.06, 2.6, 4.0);
    const rightGlass = new THREE.Mesh(rightGlassGeo, glassMat);
    rightGlass.position.set(3.05, 1.45, 0);
    villaGroup.add(rightGlass);
    disposables.push(frontGlassGeo, rightGlassGeo);

    // Interior Furniture Silhouette Revealed in Stage 4
    const interiorGroup = new THREE.Group();
    const sofaGeo = new THREE.BoxGeometry(2.2, 0.55, 0.95);
    const tableGeo = new THREE.BoxGeometry(1.1, 0.35, 0.7);
    const sofaMesh = new THREE.Mesh(sofaGeo, concreteMat);
    sofaMesh.position.set(-1.1, 0.42, 0.2);
    const tableMesh = new THREE.Mesh(tableGeo, amberGlowMat);
    tableMesh.position.set(-1.1, 0.32, 1.25);
    interiorGroup.add(sofaMesh, tableMesh);
    interiorGroup.scale.setScalar(0.01);
    villaGroup.add(interiorGroup);
    disposables.push(sofaGeo, tableGeo);

    // STAGE 3: Glass Shatter & Particle Burst InstancedMesh
    const shardCount = 96;
    const shardGeo = new THREE.TetrahedronGeometry(0.11, 0);
    const shardMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0,
    });
    const shardMesh = new THREE.InstancedMesh(shardGeo, shardMat, shardCount);
    const shardData: {vx: number; vy: number; vz: number; rx: number; ry: number}[] = [];
    const cyan = new THREE.Color(0x06b6d4);
    const amber = new THREE.Color(0xf59e0b);
    for (let i = 0; i < shardCount; i++) {
      const angle = (i / shardCount) * Math.PI * 2 + (i % 5) * 0.4;
      const speed = 2.6 + (i % 7) * 0.65;
      shardData.push({
        vx: Math.cos(angle) * speed,
        vy: ((i % 9) - 3.5) * 0.65 + 1.2,
        vz: Math.sin(angle) * speed,
        rx: (i % 4) * 2.1,
        ry: (i % 5) * 1.9,
      });
      _dummy.position.set(0, 1.5, 0);
      _dummy.scale.setScalar(0.8 + (i % 3) * 0.4);
      _dummy.updateMatrix();
      shardMesh.setMatrixAt(i, _dummy.matrix);
      shardMesh.setColorAt(i, i % 3 === 0 ? amber : cyan);
    }
    shardMesh.instanceMatrix.needsUpdate = true;
    if (shardMesh.instanceColor) shardMesh.instanceColor.needsUpdate = true;
    shardMesh.frustumCulled = false;
    scene.add(shardMesh);
    disposables.push(shardGeo, shardMat);

    // GSAP Master Sequence Timeline (5.9 seconds total)
    const state = {
      drawProgress: 0,
      burstTime: 0,
      burstActive: 0,
      camX: 10.5,
      camY: 8.2,
      camZ: 10.5,
      lookY: 1.1,
    };

    const tl = gsap.timeline({
      onUpdate: () => {
        setProgressPct(Math.round(tl.progress() * 100));
        const count = Math.floor(state.drawProgress * totalGridVertices);
        blueprintGeo.setDrawRange(0, count - (count % 2));
        camera.position.set(state.camX, state.camY, state.camZ);
        camera.lookAt(0, state.lookY, 0);
      },
      onComplete: () => {
        triggerExit();
      },
    });

    // Stage 1 (0s - 2.0s): Blueprint Grid Draw Line-by-Line
    tl.to(state, {
      drawProgress: 1,
      duration: 1.9,
      ease: 'power2.inOut',
    });

    // Stage 2 (1.8s - 3.9s): Real-Time 3D Construction (Slab -> Columns -> Brick Courses -> Roof & Glass)
    tl.add(() => setStageLabel('STAGE 02 · STRUCTURAL ASSEMBLY & EXTRUSION'), 1.85);
    tl.to(
      floorSlab.position,
      {y: 0.11, duration: 0.45, ease: 'power3.out'},
      1.9
    );
    tl.to(
      floorSlab.scale,
      {x: 1, z: 1, duration: 0.55, ease: 'power3.out'},
      1.9
    );

    // Columns rise
    columns.forEach((col, i) => {
      tl.to(
        col.scale,
        {y: 1, duration: 0.55, ease: 'power3.out'},
        2.15 + i * 0.06
      );
    });

    // Brick wall courses extrude layer-by-layer
    wallCourses.forEach((course, i) => {
      tl.to(
        course.scale,
        {y: 1, duration: 0.38, ease: 'power2.out'},
        2.55 + Math.floor(i / 2) * 0.24
      );
    });

    // Roof slab locks in + glass curtain walls materialize
    tl.set(roofSlab, {visible: true}, 3.15);
    tl.to(
      roofSlab.position,
      {y: 3.02, duration: 0.55, ease: 'bounce.out'},
      3.15
    );
    tl.to(
      amberTrim.scale,
      {x: 1, z: 1, duration: 0.5, ease: 'power3.out'},
      3.35
    );
    tl.to(
      glassMat,
      {opacity: 0.42, duration: 0.55, ease: 'power2.out'},
      3.35
    );

    // Stage 3 (4.0s - 5.4s): Camera Tilt/Zoom + "ANKIT SUTHAR" Slam + Shatter Particle Burst
    tl.add(() => {
      setStageLabel('STAGE 03 · SPATIAL REVEAL');
      if (soundEnabledRef.current) {
        playProceduralGlassChime();
      }
    }, 3.95);

    tl.to(
      state,
      {
        camX: 5.4,
        camY: 2.5,
        camZ: 6.4,
        lookY: 1.5,
        duration: 1.15,
        ease: 'power3.inOut',
      },
      3.95
    );

    if (titleRef.current) {
      tl.fromTo(
        titleRef.current,
        {opacity: 0, scale: 1.48, y: 18},
        {opacity: 1, scale: 1, y: 0, duration: 0.55, ease: 'back.out(1.4)'},
        4.15
      );
    }

    if (shockwaveRef.current) {
      tl.fromTo(
        shockwaveRef.current,
        {opacity: 0.9, scale: 0.2},
        {opacity: 0, scale: 2.8, duration: 0.75, ease: 'power2.out'},
        4.18
      );
    }

    tl.set(shardMat, {opacity: 0.95}, 4.18);
    tl.to(
      state,
      {burstActive: 1, burstTime: 1.35, duration: 1.35, ease: 'power2.out'},
      4.18
    );
    tl.to(shardMat, {opacity: 0, duration: 0.6}, 4.85);

    // Stage 4 (5.3s - 6.1s): Villa Opens Smoothly Into Interior Space -> Portfolio Home
    tl.add(() => setStageLabel('STAGE 04 · ENTERING INTERIOR SPACE'), 5.3);
    tl.to(interiorLight, {intensity: 4.5, duration: 0.5}, 5.25);
    tl.to(interiorGroup.scale, {x: 1, y: 1, z: 1, duration: 0.5, ease: 'power3.out'}, 5.25);
    tl.to(roofSlab.position, {y: 5.2, duration: 0.75, ease: 'power3.inOut'}, 5.3);
    tl.to(frontGlass.position, {z: 5.5, duration: 0.75, ease: 'power3.inOut'}, 5.3);
    tl.to(glassMat, {opacity: 0.08, duration: 0.6}, 5.35);
    tl.to(
      state,
      {camX: 0.6, camY: 1.75, camZ: 2.35, lookY: 1.0, duration: 0.85, ease: 'power3.in'},
      5.35
    );
    if (titleRef.current) {
      tl.to(titleRef.current, {opacity: 0, scale: 0.92, duration: 0.45}, 5.45);
    }

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const syncState = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (syncState === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;

      if (state.burstActive > 0) {
        const t = state.burstTime;
        for (let i = 0; i < shardCount; i++) {
          const s = shardData[i];
          _dummy.position.set(
            s.vx * t,
            1.5 + s.vy * t - 1.4 * t * t * 0.3,
            s.vz * t
          );
          _dummy.rotation.set(s.rx * t, s.ry * t, 0);
          _dummy.scale.setScalar(Math.max(0.01, 1.1 - t * 0.65));
          _dummy.updateMatrix();
          shardMesh.setMatrixAt(i, _dummy.matrix);
        }
        shardMesh.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    frameId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      tl.kill();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 bg-[#05070C] flex flex-col justify-between overflow-hidden"
      role="dialog"
      aria-label="Architectural 3D Opening Sequence"
    >
      {/* Fullscreen Three.js Construction Canvas */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full" />

      {/* Top HUD Bar */}
      <div className="relative z-10 flex items-center justify-between px-6 md:px-10 py-5">
        <div className="text-xs font-mono tracking-wider text-[#06B6D4]">
          {stageLabel}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              if (next) playProceduralGlassChime();
            }}
            aria-label={soundEnabled ? 'Mute spatial sound' : 'Enable spatial chime'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-slate-300 bg-[#0B101B]/90 border border-white/15 hover:text-white rounded-lg transition-colors cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#06B6D4]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-slate-400" />
            )}
            <span className="hidden sm:inline">{soundEnabled ? 'Audio On' : 'Sound'}</span>
          </button>

          <button
            type="button"
            onClick={triggerExit}
            className="px-4 py-1.5 text-xs font-semibold text-[#07090F] bg-[#06B6D4] hover:bg-[#22D3EE] rounded-lg transition-colors cursor-pointer"
          >
            Skip Intro
          </button>
        </div>
      </div>

      {/* Stage 3 Center Neon Title Slam + Shockwave Ring */}
      <div className="relative z-10 flex-1 flex items-center justify-center pointer-events-none px-6">
        <div
          ref={shockwaveRef}
          className="absolute w-48 h-48 rounded-full border-2 border-[#06B6D4]/80 opacity-0"
        />
        <div ref={titleRef} className="text-center opacity-0">
          <div className="text-xs font-mono tracking-[0.28em] text-[#F59E0B] mb-3">
            INTERIOR DESIGNER & SPATIAL PLANNER
          </div>
          <h2 className="text-[clamp(2.5rem,7vw,5.5rem)] font-bold tracking-tight text-white font-display drop-shadow-[0_0_36px_rgba(6,182,212,0.65)]">
            ANKIT{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06B6D4] via-white to-[#F59E0B]">
              SUTHAR
            </span>
          </h2>
        </div>
      </div>

      {/* Bottom Construction Progress Bar */}
      <div className="relative z-10 px-6 md:px-10 py-6">
        <div className="max-w-md mx-auto space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 tabular-nums">
            <span>INITIALIZING SPATIAL PORTFOLIO</span>
            <span className="text-[#06B6D4]">{progressPct}%</span>
          </div>
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#06B6D4] to-[#F59E0B] origin-left transition-transform duration-100"
              style={{transform: `scaleX(${progressPct / 100})`}}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
