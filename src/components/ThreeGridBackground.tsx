import {useEffect, useRef} from 'react';
import * as THREE from 'three';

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

export function ThreeGridBackground() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07090f);
    scene.fog = new THREE.FogExp2(0x07090f, 0.042);

    const camera = new THREE.PerspectiveCamera(
      52,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      120
    );
    camera.position.set(0, 5.2, 15);
    camera.lookAt(0, 0.5, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Architectural Dual-Layer Grid
    const primaryGrid = new THREE.GridHelper(64, 48, 0x06b6d4, 0x112238);
    primaryGrid.position.y = -2.2;
    (primaryGrid.material as THREE.Material).transparent = true;
    (primaryGrid.material as THREE.Material).opacity = 0.28;
    scene.add(primaryGrid);

    const upperGrid = new THREE.GridHelper(64, 16, 0xf59e0b, 0x172033);
    upperGrid.position.y = 7.5;
    (upperGrid.material as THREE.Material).transparent = true;
    (upperGrid.material as THREE.Material).opacity = 0.1;
    scene.add(upperGrid);

    // Instanced Floating Architectural Datum Nodes (Cyan & Amber)
    const nodeCount = 84;
    const nodeGeo = new THREE.OctahedronGeometry(0.065, 0);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.72,
    });
    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);

    const nodeMeta: {x: number; y: number; z: number; speed: number; phase: number}[] = [];
    const cyanColor = new THREE.Color(0x06b6d4);
    const amberColor = new THREE.Color(0xf59e0b);

    for (let i = 0; i < nodeCount; i++) {
      const x = (Math.sin(i * 12.9898) * 0.5 + (i % 9) / 9 - 0.5) * 28;
      const y = ((i % 7) - 3) * 1.45;
      const z = -((i % 12) * 1.8) + 4;
      nodeMeta.push({
        x,
        y,
        z,
        speed: 0.35 + (i % 5) * 0.12,
        phase: i * 0.7,
      });
      _dummy.position.set(x, y, z);
      const scale = 0.85 + (i % 4) * 0.18;
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      instancedNodes.setMatrixAt(i, _dummy.matrix);
      instancedNodes.setColorAt(i, i % 4 === 0 ? amberColor : cyanColor);
    }
    instancedNodes.instanceMatrix.needsUpdate = true;
    if (instancedNodes.instanceColor) instancedNodes.instanceColor.needsUpdate = true;
    instancedNodes.computeBoundingSphere();
    scene.add(instancedNodes);

    let pointerX = 0;
    let pointerY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, {passive: true});

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let contextLost = false;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const handleContextRestored = () => {
      contextLost = false;
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    let frameId = 0;
    let disposed = false;
    let prevTime = performance.now();
    let elapsed = 0;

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

    function tick() {
      if (disposed) return;
      if (!contextLost) {
        const now = performance.now();
        const dt = Math.min((now - prevTime) / 1000, 0.1);
        prevTime = now;
        elapsed += dt;

        // Smooth camera pointer parallax
        camera.position.x = THREE.MathUtils.damp(camera.position.x, pointerX * 1.1, 2.5, dt);
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          5.2 - pointerY * 0.45,
          2.5,
          dt
        );
        camera.lookAt(0, 0.5, 0);

        if (!prefersReducedMotion) {
          primaryGrid.position.z = (elapsed * 0.4) % 1.333;
          for (let i = 0; i < nodeCount; i++) {
            const n = nodeMeta[i];
            _dummy.position.set(
              n.x,
              n.y + Math.sin(elapsed * n.speed + n.phase) * 0.22,
              n.z
            );
            _dummy.rotation.y = elapsed * 0.4 + n.phase;
            _dummy.updateMatrix();
            instancedNodes.setMatrixAt(i, _dummy.matrix);
          }
          instancedNodes.instanceMatrix.needsUpdate = true;
        }

        renderer.render(scene, camera);
      }

      if (prefersReducedMotion) {
        return;
      }
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      nodeGeo.dispose();
      nodeMat.dispose();
      primaryGrid.geometry.dispose();
      (primaryGrid.material as THREE.Material).dispose();
      upperGrid.geometry.dispose();
      (upperGrid.material as THREE.Material).dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
    />
  );
}
