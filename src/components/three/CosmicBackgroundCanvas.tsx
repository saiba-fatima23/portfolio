import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { useLocation } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import { THEMES } from '../../utils/themes';
import { isWebGLAvailable, WebGLErrorBoundary } from './WebGLErrorBoundary';

function createSoftNebulaTexture(innerHex: string, outerHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 128);
  grad.addColorStop(0, innerHex);
  grad.addColorStop(0.45, outerHex);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

const ROUTE_CAMERA_TARGETS: Record<string, [number, number, number]> = {
  '/': [0, 0, 15],
  '/about': [-2.2, 1.2, 13.5],
  '/skills': [2.4, 0.8, 12.8],
  '/projects': [0, -1.4, 13.2],
  '/achievements': [-1.8, -0.9, 14],
  '/education': [1.9, 1.4, 14],
  '/avatar-studio': [0, 0.6, 12.5],
  '/contact': [0, -0.6, 13.8],
  '/dashboard': [0, 1.5, 15],
};

const SceneContents: React.FC<{ routePath: string; reducedMotion: boolean }> = ({ routePath, reducedMotion }) => {
  const { theme } = usePortfolio();
  const palette = THEMES[theme].three;

  const groupRef = useRef<THREE.Group>(null);
  const geo1Ref = useRef<THREE.Mesh>(null);
  const geo2Ref = useRef<THREE.Mesh>(null);
  const geo3Ref = useRef<THREE.Mesh>(null);

  const nebulaTexPrimary = useMemo(
    () => createSoftNebulaTexture(`${palette.nebulaPrimary}66`, `${palette.nebulaSecondary}18`),
    [palette.nebulaPrimary, palette.nebulaSecondary]
  );

  const nebulaTexSecondary = useMemo(
    () => createSoftNebulaTexture(`${palette.nebulaSecondary}55`, `${palette.nebulaPrimary}12`),
    [palette.nebulaPrimary, palette.nebulaSecondary]
  );

  const baseTarget = useMemo(() => {
    if (routePath.startsWith('/projects/')) return [1.2, -0.8, 12.6] as [number, number, number];
    return ROUTE_CAMERA_TARGETS[routePath] || [0, 0, 15];
  }, [routePath]);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    // Smooth camera parallax + route transition glide
    const pointerX = state.pointer.x * 1.15;
    const pointerY = state.pointer.y * 0.85;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, baseTarget[0] + pointerX, delta * 1.8);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, baseTarget[1] + pointerY, delta * 1.8);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, baseTarget[2], delta * 1.6);
    state.camera.lookAt(0, 0, 0);

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.015;
    }
    if (geo1Ref.current) {
      geo1Ref.current.rotation.x += delta * 0.22;
      geo1Ref.current.rotation.y += delta * 0.18;
    }
    if (geo2Ref.current) {
      geo2Ref.current.rotation.y -= delta * 0.2;
      geo2Ref.current.rotation.z += delta * 0.15;
    }
    if (geo3Ref.current) {
      geo3Ref.current.rotation.x += delta * 0.14;
      geo3Ref.current.rotation.z -= delta * 0.22;
    }
  });

  return (
    <>
      <color attach="background" args={[palette.background]} />
      <fog attach="fog" args={[palette.fog, 14, 42]} />
      <ambientLight intensity={palette.ambientIntensity} />
      <pointLight position={[10, 8, 10]} intensity={1.4} color={palette.starSecondary} />
      <pointLight position={[-12, -8, 6]} intensity={1.1} color={palette.nebulaSecondary} />

      <group ref={groupRef}>
        {!THEMES[theme].isLight && (
          <Stars radius={55} depth={38} count={reducedMotion ? 1200 : 2800} factor={3.4} saturation={0.4} fade speed={reducedMotion ? 0 : 0.6} />
        )}

        <Sparkles
          count={reducedMotion ? 45 : 110}
          scale={[28, 18, 18]}
          size={THEMES[theme].isLight ? 2.6 : 2.1}
          speed={reducedMotion ? 0 : 0.28}
          opacity={THEMES[theme].isLight ? 0.45 : 0.65}
          color={palette.starSecondary}
        />

        {/* Volumetric Nebula Cloud Billboards */}
        <mesh position={[-7, 3.5, -12]}>
          <planeGeometry args={[26, 26]} />
          <meshBasicMaterial map={nebulaTexPrimary} transparent depthWrite={false} opacity={THEMES[theme].isLight ? 0.45 : 0.72} />
        </mesh>
        <mesh position={[8.5, -3.2, -15]}>
          <planeGeometry args={[30, 30]} />
          <meshBasicMaterial map={nebulaTexSecondary} transparent depthWrite={false} opacity={THEMES[theme].isLight ? 0.4 : 0.68} />
        </mesh>

        {/* Floating Futuristic 3D Geometric Relics */}
        <mesh ref={geo1Ref} position={[-8.2, 3.6, -4]}>
          <icosahedronGeometry args={[0.85, 0]} />
          <meshStandardMaterial color={palette.starSecondary} wireframe transparent opacity={0.32} />
        </mesh>

        <mesh ref={geo2Ref} position={[8.6, 2.8, -5.5]}>
          <octahedronGeometry args={[0.72, 0]} />
          <meshStandardMaterial color={palette.nebulaSecondary} wireframe transparent opacity={0.34} />
        </mesh>

        <mesh ref={geo3Ref} position={[6.8, -4.2, -3.5]}>
          <torusGeometry args={[0.75, 0.16, 12, 36]} />
          <meshStandardMaterial color={palette.coreStar} wireframe transparent opacity={0.26} />
        </mesh>
      </group>
    </>
  );
};

const CssCosmicFallback: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-space cosmic-grid-bg"
  >
    <div className="absolute -left-32 -top-32 h-[34rem] w-[34rem] rounded-full bg-lavender/15 blur-[130px]" />
    <div className="absolute -bottom-32 -right-24 h-[36rem] w-[36rem] rounded-full bg-cosmic/15 blur-[140px]" />
  </div>
);

export const CosmicBackgroundCanvas: React.FC = () => {
  const location = useLocation();
  const { reducedMotion } = usePortfolio();
  const webglSupported = useMemo(() => isWebGLAvailable(), []);

  if (!webglSupported) {
    return <CssCosmicFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<CssCosmicFallback />}>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <Canvas
          dpr={[1, 1.65]}
          camera={{ position: [0, 0, 15], fov: 50 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <SceneContents routePath={location.pathname} reducedMotion={reducedMotion} />
        </Canvas>
        {/* Subtle atmospheric vignette for readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 35%, transparent 25%, rgba(var(--color-bg-primary), 0.58) 100%)',
          }}
        />
      </div>
    </WebGLErrorBoundary>
  );
};

export default CosmicBackgroundCanvas;
