import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { ThemeMode } from './ThemeAndMotionBar';

interface ThreeGlassBackgroundProps {
  theme: ThemeMode;
  motionPaused: boolean;
}

interface FloatingShape {
  mesh: THREE.Mesh;
  basePos: THREE.Vector3;
  speed: number;
  phase: number;
  rotSpeed: THREE.Vector3;
}

export const ThreeGlassBackground: React.FC<ThreeGlassBackgroundProps> = ({
  theme,
  motionPaused,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<ThemeMode>(theme);
  const motionPausedRef = useRef<boolean>(motionPaused);
  const syncThemeRef = useRef<((mode: ThemeMode) => void) | null>(null);
  const syncLoopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    syncThemeRef.current?.(theme);
    syncLoopRef.current?.();
  }, [theme]);

  useEffect(() => {
    motionPausedRef.current = motionPaused;
    syncLoopRef.current?.();
  }, [motionPaused]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      // Gracefully fall back to CSS gradient + orbs layer when WebGL is unavailable
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 12);

    // Subtle procedural studio environment for MeshPhysicalMaterial glass refraction
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    const envLight1 = new THREE.Mesh(
      new THREE.SphereGeometry(2, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xeebf6d })
    );
    envLight1.position.set(6, 5, 4);
    const envLight2 = new THREE.Mesh(
      new THREE.SphereGeometry(2.5, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0x6e122d })
    );
    envLight2.position.set(-6, -4, 3);
    const envLight3 = new THREE.Mesh(
      new THREE.SphereGeometry(2, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xf0f0e7 })
    );
    envLight3.position.set(0, 7, -5);
    envScene.add(envLight1, envLight2, envLight3);
    const envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    // Subtle translucent backdrop plane kept <= 0.45 opacity so CSS gradient & code ribbon stay visible
    const bgPlaneGeom = new THREE.PlaneGeometry(42, 26);
    const bgPlaneMat = new THREE.MeshBasicMaterial({
      color: 0xf0f0e7,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });
    const bgPlane = new THREE.Mesh(bgPlaneGeom, bgPlaneMat);
    bgPlane.position.z = -8;
    scene.add(bgPlane);

    const ambientLight = new THREE.AmbientLight(0xf0f0e7, 0.9);
    const keyLight = new THREE.DirectionalLight(0xeebf6d, 1.8);
    keyLight.position.set(6, 7, 8);
    const rimLight = new THREE.PointLight(0x6e122d, 2.2, 32);
    rimLight.position.set(-6, -4, 6);
    const accentLight = new THREE.PointLight(0xd6a443, 1.6, 28);
    accentLight.position.set(4, -5, 5);
    scene.add(ambientLight, keyLight, rimLight, accentLight);

    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#f0f0e7'),
      transmission: 0.95,
      ior: 1.45,
      thickness: 2.2,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      metalness: 0.0,
      transparent: true,
      opacity: 0.92,
      envMapIntensity: 1.35,
    });

    const geometries: THREE.BufferGeometry[] = [
      new THREE.TorusGeometry(1.45, 0.4, 32, 96),
      new THREE.SphereGeometry(0.95, 40, 40),
      new THREE.CapsuleGeometry(0.52, 1.25, 16, 32),
      new THREE.SphereGeometry(0.62, 32, 32),
    ];

    const shapeSpecs = [
      { geomIdx: 0, pos: new THREE.Vector3(-4.2, 1.8, -1.2), speed: 0.35, phase: 0.2, rot: new THREE.Vector3(0.14, 0.18, 0.08) },
      { geomIdx: 1, pos: new THREE.Vector3(4.1, -1.6, -0.8), speed: 0.42, phase: 1.7, rot: new THREE.Vector3(0.08, 0.14, 0.1) },
      { geomIdx: 2, pos: new THREE.Vector3(3.4, 2.3, -2.0), speed: 0.3, phase: 3.1, rot: new THREE.Vector3(0.12, -0.1, 0.16) },
      { geomIdx: 3, pos: new THREE.Vector3(-3.0, -2.4, -1.6), speed: 0.48, phase: 4.4, rot: new THREE.Vector3(-0.1, 0.12, 0.06) },
    ];

    const shapes: FloatingShape[] = shapeSpecs.map((spec) => {
      const mesh = new THREE.Mesh(geometries[spec.geomIdx], glassMaterial);
      mesh.position.copy(spec.pos);
      scene.add(mesh);
      return {
        mesh,
        basePos: spec.pos.clone(),
        speed: spec.speed,
        phase: spec.phase,
        rotSpeed: spec.rot,
      };
    });

    const applyThemeLighting = (mode: ThemeMode) => {
      if (mode === 'dark') {
        bgPlaneMat.color.set('#1a1a1a');
        bgPlaneMat.opacity = 0.24;
        glassMaterial.color.set('#eebf6d');
        ambientLight.color.set('#eebf6d');
        ambientLight.intensity = 0.65;
        keyLight.color.set('#d6a443');
        keyLight.intensity = 2.1;
        rimLight.color.set('#6e122d');
        rimLight.intensity = 3.2;
        accentLight.color.set('#f0f0e7');
        accentLight.intensity = 1.4;
      } else {
        bgPlaneMat.color.set('#f0f0e7');
        bgPlaneMat.opacity = 0.14;
        glassMaterial.color.set('#f0f0e7');
        ambientLight.color.set('#f0f0e7');
        ambientLight.intensity = 1.15;
        keyLight.color.set('#eebf6d');
        keyLight.intensity = 1.7;
        rimLight.color.set('#6e122d');
        rimLight.intensity = 1.8;
        accentLight.color.set('#d6a443');
        accentLight.intensity = 1.5;
      }
    };

    syncThemeRef.current = applyThemeLighting;
    applyThemeLighting(themeRef.current);

    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      pointerTarget.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointerTarget.y = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
    };

    let animId = 0;
    let simTime = 0;
    let lastTimestamp = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;

      if (!motionPausedRef.current) {
        simTime += dt;
        pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.05;
        pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.05;

        camera.position.x = pointerCurrent.x * 0.55;
        camera.position.y = pointerCurrent.y * 0.4;
        camera.lookAt(0, 0, 0);

        for (const s of shapes) {
          s.mesh.position.x = s.basePos.x + Math.sin(simTime * s.speed + s.phase) * 0.45;
          s.mesh.position.y = s.basePos.y + Math.cos(simTime * s.speed * 0.85 + s.phase) * 0.4;
          s.mesh.rotation.x += s.rotSpeed.x * dt;
          s.mesh.rotation.y += s.rotSpeed.y * dt;
          s.mesh.rotation.z += s.rotSpeed.z * dt;
        }
      }

      renderer?.render(scene, camera);
    };

    const loop = (now: number) => {
      renderFrame(now);
      if (!motionPausedRef.current) {
        animId = window.requestAnimationFrame(loop);
      } else {
        animId = 0;
      }
    };

    const syncLoop = () => {
      if (motionPausedRef.current) {
        if (animId) {
          window.cancelAnimationFrame(animId);
          animId = 0;
        }
        renderer?.render(scene, camera);
      } else if (!animId) {
        lastTimestamp = performance.now();
        animId = window.requestAnimationFrame(loop);
      }
    };

    syncLoopRef.current = syncLoop;
    syncLoop();

    const handleResize = () => {
      if (!renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.render(scene, camera);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      syncThemeRef.current = null;
      syncLoopRef.current = null;
      geometries.forEach((g) => g.dispose());
      bgPlaneGeom.dispose();
      bgPlaneMat.dispose();
      glassMaterial.dispose();
      envLight1.geometry.dispose();
      (envLight1.material as THREE.Material).dispose();
      envLight2.geometry.dispose();
      (envLight2.material as THREE.Material).dispose();
      envLight3.geometry.dispose();
      (envLight3.material as THREE.Material).dispose();
      envRT.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
};

export default ThreeGlassBackground;
