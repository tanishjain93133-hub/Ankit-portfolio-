import {useEffect, useRef, useState} from 'react';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {ChevronDown, ChevronUp, Layers, RotateCcw} from 'lucide-react';

type ViewerMode = 'hybrid' | 'wireframe' | 'solid';
type CameraPreset = 'iso' | 'plan' | 'eye';

const CAMERA_PRESETS: Record<CameraPreset, {pos: [number, number, number]; target: [number, number, number]}> = {
  iso: {pos: [6.8, 4.9, 7.2], target: [0, 0.85, 0]},
  plan: {pos: [0.01, 10.5, 0.01], target: [0, 0.5, 0]},
  eye: {pos: [4.2, 1.85, 5.4], target: [-0.3, 1.05, -0.4]},
};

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

function createProceduralFloorGridTexture(renderer: THREE.WebGLRenderer): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0D1321';
  ctx.fillRect(0, 0, 512, 512);

  // Fine CAD subgrid
  ctx.strokeStyle = 'rgba(6, 182, 212, 0.14)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 512; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Primary structural module lines
  ctx.strokeStyle = 'rgba(6, 182, 212, 0.36)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

export function Blueprint3DViewer() {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);

  const [mode, setMode] = useState<ViewerMode>('hybrid');
  const [explodeRatio, setExplodeRatio] = useState<number>(0.18);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('iso');
  const [hudCollapsed, setHudCollapsed] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  // Mutable refs for Three.js loop without tearing down WebGL
  const modeRef = useRef<ViewerMode>(mode);
  const explodeTargetRef = useRef<number>(explodeRatio);
  const cameraGoalRef = useRef<{pos: THREE.Vector3; target: THREE.Vector3} | null>(null);
  const requestRenderRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    modeRef.current = mode;
    requestRenderRef.current?.();
  }, [mode]);

  useEffect(() => {
    explodeTargetRef.current = explodeRatio;
    requestRenderRef.current?.();
  }, [explodeRatio]);

  const applyCameraPreset = (preset: CameraPreset) => {
    setCameraPreset(preset);
    const p = CAMERA_PRESETS[preset];
    cameraGoalRef.current = {
      pos: new THREE.Vector3(...p.pos),
      target: new THREE.Vector3(...p.target),
    };
    requestRenderRef.current?.();
  };

  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x090d16);
    scene.fog = new THREE.FogExp2(0x090d16, 0.032);

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(...CAMERA_PRESETS.iso.pos);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Mandatory studio environment reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.minDistance = 4.2;
    controls.maxDistance = 16;
    controls.target.set(...CAMERA_PRESETS.iso.target);
    controls.update();

    // Cancel scripted camera move when user grabs controls
    const handleControlStart = () => {
      cameraGoalRef.current = null;
    };
    controls.addEventListener('start', handleControlStart);

    // 3-Point Architectural Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0x67e8f9, 0x0f172a, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffedd5, 2.1);
    keyLight.position.set(6, 9, 5);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -6;
      keyLight.shadow.camera.right = 6;
      keyLight.shadow.camera.top = 6;
      keyLight.shadow.camera.bottom = -6;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x06b6d4, 1.3);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    // Ground Contact Shadow & Architectural Datum Floor
    const floorTex = createProceduralFloorGridTexture(renderer);
    const basePlinthMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.78,
      metalness: 0.18,
    });
    const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.18, 4.6), basePlinthMat);
    basePlinth.position.y = -0.09;
    basePlinth.receiveShadow = true;
    scene.add(basePlinth);

    // Composite 10-part Architectural Pavilion Group
    const solidGroup = new THREE.Group();
    const wireframeGroup = new THREE.Group();
    scene.add(solidGroup);
    scene.add(wireframeGroup);

    const concreteMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.82,
      metalness: 0.12,
    });
    const walnutMat = new THREE.MeshStandardMaterial({
      color: 0x7c4a2d,
      roughness: 0.52,
      metalness: 0.08,
    });
    const upholsteryMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.9,
      metalness: 0.02,
    });
    const travertineMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.35,
      metalness: 0.05,
    });
    const brassAmberMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.95,
      roughness: 0.25,
      metalness: 0.85,
    });
    const flutedGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x67e8f9,
      roughness: 0.14,
      metalness: 0.05,
      transmission: isSoftwareGl ? 0 : 0.72,
      transparent: true,
      opacity: isSoftwareGl ? 0.32 : 0.78,
      ior: 1.52,
      depthWrite: false,
    });

    const wireCyanMat = new THREE.LineBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.92,
    });
    const wireAmberMat = new THREE.LineBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.85,
    });

    const disposables: {dispose: () => void}[] = [
      floorTex,
      basePlinthMat,
      concreteMat,
      walnutMat,
      upholsteryMat,
      travertineMat,
      brassAmberMat,
      flutedGlassMat,
      wireCyanMat,
      wireAmberMat,
    ];

    // Layer tracking for Exploded Elevation View
    const solidLayers: {obj: THREE.Object3D; baseY: number; lift: number}[] = [];
    const wireLayers: {obj: THREE.Object3D; baseY: number; lift: number}[] = [];

    function addArchitecturalPart(
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
      pos: [number, number, number],
      lift: number,
      isAccentWire = false,
      renderOrder = 0
    ) {
      disposables.push(geo);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...pos);
      mesh.castShadow = !isSoftwareGl;
      mesh.receiveShadow = !isSoftwareGl;
      mesh.renderOrder = renderOrder;
      solidGroup.add(mesh);
      solidLayers.push({obj: mesh, baseY: pos[1], lift});

      const edgesGeo = new THREE.EdgesGeometry(geo);
      disposables.push(edgesGeo);
      const line = new THREE.LineSegments(edgesGeo, isAccentWire ? wireAmberMat : wireCyanMat);
      line.position.set(...pos);
      wireframeGroup.add(line);
      wireLayers.push({obj: line, baseY: pos[1], lift});
    }

    // 1. Structural RCC Columns (4 corners)
    const colPositions: [number, number, number][] = [
      [-2.85, 1.3, -1.95],
      [2.85, 1.3, -1.95],
      [-2.85, 1.3, 1.95],
      [2.85, 1.3, 1.95],
    ];
    colPositions.forEach((p) => {
      addArchitecturalPart(new THREE.BoxGeometry(0.24, 2.6, 0.24), concreteMat, p, 0.5);
    });

    // 2. Back Feature Concrete Wall & Timber Slats
    addArchitecturalPart(new THREE.BoxGeometry(5.5, 2.4, 0.14), concreteMat, [0, 1.2, -1.95], 0.6);
    addArchitecturalPart(new THREE.BoxGeometry(2.8, 2.1, 0.16), walnutMat, [-1.1, 1.08, -1.82], 0.75, true);

    // 3. Fluted Glass Partition Divider
    addArchitecturalPart(
      new THREE.BoxGeometry(0.06, 2.25, 2.2),
      flutedGlassMat,
      [1.25, 1.125, -0.55],
      0.85,
      false,
      2
    );

    // 4. L-Shaped Lounge Sofa (3 sub-parts)
    addArchitecturalPart(new THREE.BoxGeometry(2.4, 0.28, 0.9), walnutMat, [-1.15, 0.14, 0.4], 0.25);
    addArchitecturalPart(new THREE.BoxGeometry(2.35, 0.24, 0.85), upholsteryMat, [-1.15, 0.39, 0.4], 0.35);
    addArchitecturalPart(new THREE.BoxGeometry(0.85, 0.24, 1.5), upholsteryMat, [-1.9, 0.39, 1.05], 0.35);

    // 5. Low Travertine Coffee Table (2 sub-parts)
    addArchitecturalPart(new THREE.BoxGeometry(1.15, 0.08, 0.72), travertineMat, [-0.95, 0.36, 1.32], 0.45);
    addArchitecturalPart(new THREE.BoxGeometry(0.6, 0.28, 0.42), concreteMat, [-0.95, 0.16, 1.32], 0.2);

    // 6. Dining Table & Pendant Ring
    addArchitecturalPart(new THREE.BoxGeometry(1.3, 0.08, 1.65), walnutMat, [2.05, 0.74, 0.55], 0.45, true);
    addArchitecturalPart(new THREE.CylinderGeometry(0.06, 0.06, 0.7, 16), concreteMat, [2.05, 0.35, 0.55], 0.2);

    // 7. Cantilevered Roof Slab & Warm Amber Cove Ring
    addArchitecturalPart(new THREE.BoxGeometry(6.1, 0.18, 4.3), concreteMat, [0, 2.68, 0], 1.45);
    addArchitecturalPart(
      new THREE.TorusGeometry(0.55, 0.025, 12, 40),
      brassAmberMat,
      [2.05, 2.15, 0.55],
      1.2,
      true
    );

    // Pre-warm shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', handleResize);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    let currentExplode = explodeTargetRef.current;
    let prevTime = performance.now();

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
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const dt = Math.min((now - prevTime) / 1000, 0.1);
        prevTime = now;

        let needsMoreFrames = false;

        // Smooth explode interpolation
        const targetExplode = explodeTargetRef.current;
        if (Math.abs(currentExplode - targetExplode) > 0.002) {
          currentExplode = THREE.MathUtils.damp(currentExplode, targetExplode, 7, dt);
          needsMoreFrames = true;
        } else {
          currentExplode = targetExplode;
        }

        for (let i = 0; i < solidLayers.length; i++) {
          const sl = solidLayers[i];
          sl.obj.position.y = sl.baseY + sl.lift * currentExplode * 1.4;
          const wl = wireLayers[i];
          wl.obj.position.y = wl.baseY + wl.lift * currentExplode * 1.4;
        }

        // Toggle visibility based on viewer mode
        const activeMode = modeRef.current;
        solidGroup.visible = activeMode !== 'wireframe';
        wireframeGroup.visible = activeMode !== 'solid';
        wireCyanMat.opacity = activeMode === 'wireframe' ? 0.96 : 0.42;

        // Smooth camera preset transition
        if (cameraGoalRef.current) {
          camera.position.x = THREE.MathUtils.damp(
            camera.position.x,
            cameraGoalRef.current.pos.x,
            5.5,
            dt
          );
          camera.position.y = THREE.MathUtils.damp(
            camera.position.y,
            cameraGoalRef.current.pos.y,
            5.5,
            dt
          );
          camera.position.z = THREE.MathUtils.damp(
            camera.position.z,
            cameraGoalRef.current.pos.z,
            5.5,
            dt
          );
          controls.target.x = THREE.MathUtils.damp(
            controls.target.x,
            cameraGoalRef.current.target.x,
            5.5,
            dt
          );
          controls.target.y = THREE.MathUtils.damp(
            controls.target.y,
            cameraGoalRef.current.target.y,
            5.5,
            dt
          );
          controls.target.z = THREE.MathUtils.damp(
            controls.target.z,
            cameraGoalRef.current.target.z,
            5.5,
            dt
          );
          if (camera.position.distanceTo(cameraGoalRef.current.pos) < 0.03) {
            cameraGoalRef.current = null;
          } else {
            needsMoreFrames = true;
          }
        }

        if (controls.update()) {
          needsMoreFrames = true;
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsMoreFrames) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    requestRenderRef.current = requestRender;
    controls.addEventListener('change', requestRender);
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', handleControlStart);
      controls.removeEventListener('change', requestRender);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      envTex.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[420px] lg:min-h-[520px] rounded-2xl overflow-hidden border border-white/10 bg-[#090D16]">
      {/* Isolated WebGL Canvas Container */}
      {webglFailed ? (
        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
          <Layers className="w-10 h-10 text-[#06B6D4] mb-3" />
          <p className="text-sm font-semibold text-white">
            Interactive 3D Blueprint Viewport
          </p>
          <p className="text-xs text-slate-400 mt-1">
            AutoCAD 2D Datum ↔ SketchUp 3D Living Pavilion
          </p>
        </div>
      ) : (
        <div ref={canvasMountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      )}

      {/* Minimal Top-Left Spec Label (Non-obstructive) */}
      <div className="pointer-events-none absolute top-4 left-4 z-10 px-3 py-1.5 rounded-lg bg-[#0B101B]/85 border border-white/10 text-[11px] font-mono text-cyan-300">
        3D SPATIAL MODEL · DRAG TO ORBIT · SCROLL TO ZOOM
      </div>

      {/* Collapsible Unified Bottom Control Dock (Zero backdrop-filter over WebGL) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 w-[min(94%,640px)] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setHudCollapsed((prev) => !prev)}
          className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0B101B]/90 border border-white/12 text-[11px] font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          {hudCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5 text-[#06B6D4]" />
              <span>Show Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5 text-[#06B6D4]" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!hudCollapsed && (
          <div className="w-full rounded-xl bg-[#0B101B]/90 border border-white/12 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-xl">
            {/* View Mode Toggle */}
            <div className="flex items-center gap-1 p-0.5 bg-white/5 rounded-lg">
              {(
                [
                  {key: 'wireframe', label: '2D Blueprint'},
                  {key: 'hybrid', label: 'Hybrid'},
                  {key: 'solid', label: '3D Massing'},
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setMode(item.key)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    mode === item.key
                      ? 'bg-[#06B6D4] text-[#07090F] font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Exploded Elevation Slider */}
            <label className="flex items-center gap-2 text-[11px] font-mono text-slate-300">
              <span className="whitespace-nowrap">Explode</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={explodeRatio}
                onChange={(e) => setExplodeRatio(parseFloat(e.target.value))}
                className="w-20 accent-[#F59E0B] cursor-pointer"
                aria-label="Exploded architectural elevation slider"
              />
            </label>

            {/* Camera Presets */}
            <div className="flex items-center gap-1">
              {(
                [
                  {key: 'iso', label: 'Iso'},
                  {key: 'plan', label: 'Plan'},
                  {key: 'eye', label: 'Eye'},
                ] as const
              ).map((cam) => (
                <button
                  key={cam.key}
                  type="button"
                  onClick={() => applyCameraPreset(cam.key)}
                  className={`px-2 py-1 text-[11px] font-mono rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    cameraPreset === cam.key
                      ? 'border-[#F59E0B] text-[#F59E0B] bg-[#F59E0B]/10'
                      : 'border-white/10 text-slate-300 hover:text-white'
                  }`}
                >
                  {cam.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setExplodeRatio(0.18);
                  setMode('hybrid');
                  applyCameraPreset('iso');
                }}
                title="Reset 3D View"
                aria-label="Reset 3D View"
                className="p-1.5 rounded-md border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
