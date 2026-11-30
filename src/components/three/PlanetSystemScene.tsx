import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { PLANET_NAV_ITEMS, type PlanetNavSpec } from './planetData';
import { usePortfolio } from '../../context/PortfolioContext';
import { THEMES } from '../../utils/themes';
import { isWebGLAvailable, WebGLErrorBoundary } from './WebGLErrorBoundary';

function createPlanetSurfaceTexture(c1: string, c2: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, c2);
  grad.addColorStop(0.28, c1);
  grad.addColorStop(0.52, c2);
  grad.addColorStop(0.76, c1);
  grad.addColorStop(1, c2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 128);

  // Subtle atmospheric storm bands
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  for (let i = 0; i < 8; i++) {
    ctx.fillRect(0, 12 + i * 14, 256, 3 + (i % 3));
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

interface OrbitingPlanetProps {
  planet: PlanetNavSpec;
  isHovered: boolean;
  onHover: (planet: PlanetNavSpec | null) => void;
  onSelect: (route: string) => void;
  reducedMotion: boolean;
}

const OrbitingPlanet: React.FC<OrbitingPlanetProps> = ({
  planet,
  isHovered,
  onHover,
  onSelect,
  reducedMotion,
}) => {
  const orbitGroupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const moonRef = useRef<THREE.Group>(null);
  const angleRef = useRef<number>(planet.initialAngle);

  const surfaceTex = useMemo(
    () => createPlanetSurfaceTexture(planet.colorPrimary, planet.colorSecondary),
    [planet.colorPrimary, planet.colorSecondary]
  );

  useFrame((_, delta) => {
    if (!reducedMotion) {
      const speedFactor = isHovered ? 0.08 : 1;
      angleRef.current += delta * planet.speed * speedFactor;
    }

    const x = Math.cos(angleRef.current) * planet.orbitRadius;
    const z = Math.sin(angleRef.current) * planet.orbitRadius;

    if (orbitGroupRef.current) {
      orbitGroupRef.current.position.set(x, 0, z);
    }

    if (meshRef.current) {
      if (!reducedMotion) {
        meshRef.current.rotation.y += delta * (isHovered ? 1.4 : 0.45);
      }
      const targetScale = isHovered ? 1.28 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 8);
    }

    if (glowRef.current) {
      const glowScale = isHovered ? 1.55 : 1.22;
      glowRef.current.scale.lerp(new THREE.Vector3(glowScale, glowScale, glowScale), delta * 8);
    }

    if (moonRef.current && !reducedMotion) {
      moonRef.current.rotation.y += delta * 1.3;
    }
  });

  return (
    <>
      {/* Orbital Track Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[planet.orbitRadius - 0.018, planet.orbitRadius + 0.018, 96]} />
        <meshBasicMaterial
          color={isHovered ? planet.colorPrimary : '#A78BFA'}
          transparent
          opacity={isHovered ? 0.55 : 0.16}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Planet Assembly */}
      <group ref={orbitGroupRef}>
        <mesh
          ref={meshRef}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'pointer';
            onHover(planet);
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'auto';
            onHover(null);
          }}
          onClick={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'auto';
            onSelect(planet.route);
          }}
        >
          <sphereGeometry args={[planet.size, 36, 36]} />
          <meshStandardMaterial
            map={surfaceTex}
            emissive={planet.colorPrimary}
            emissiveIntensity={isHovered ? 0.55 : 0.18}
            roughness={0.42}
            metalness={0.18}
          />
        </mesh>

        {/* Atmospheric Halo Sphere */}
        <mesh ref={glowRef}>
          <sphereGeometry args={[planet.size, 24, 24]} />
          <meshBasicMaterial
            color={planet.colorPrimary}
            transparent
            opacity={isHovered ? 0.28 : 0.1}
            depthWrite={false}
          />
        </mesh>

        {/* Optional Planetary Ring */}
        {planet.ringColor && (
          <mesh rotation={[Math.PI / 2.6, 0.3, 0]}>
            <ringGeometry args={[planet.size * 1.38, planet.size * 1.92, 48]} />
            <meshBasicMaterial
              color={planet.ringColor}
              transparent
              opacity={isHovered ? 0.72 : 0.38}
              side={THREE.DoubleSide}
            />
          </mesh>
        )}

        {/* Optional Orbiting Moon */}
        {planet.hasMoon && (
          <group ref={moonRef}>
            <mesh position={[planet.size * 2.1, 0.18, 0]}>
              <sphereGeometry args={[planet.size * 0.2, 16, 16]} />
              <meshStandardMaterial color="#E7E4F4" emissive="#60A5FA" emissiveIntensity={0.3} />
            </mesh>
          </group>
        )}

        {/* Persistent Mini Callsign + Expanded Hover HUD */}
        <Html
          position={[0, planet.size + 0.55, 0]}
          center
          distanceFactor={14}
          style={{ pointerEvents: 'none' }}
        >
          {isHovered ? (
            <div className="w-60 rounded-2xl border border-lavender/60 bg-space/95 px-3.5 py-2.5 text-left shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-lavender">
                <span>{planet.telemetryCode}</span>
                <span>CLICK TO ENTER →</span>
              </div>
              <div className="mt-0.5 font-display text-sm font-semibold text-stardust">{planet.name}</div>
              <div className="mt-0.5 text-xs leading-snug text-muted">{planet.shortDescription}</div>
            </div>
          ) : (
            <div className="whitespace-nowrap rounded-full border border-borderglow/30 bg-space/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-stardust/90 backdrop-blur-md">
              {planet.name}
            </div>
          )}
        </Html>
      </group>
    </>
  );
};

const CentralStar: React.FC<{ coreColor: string; haloColor: string; reducedMotion: boolean }> = ({
  coreColor,
  haloColor,
  reducedMotion,
}) => {
  const starRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (starRef.current) starRef.current.rotation.y += delta * 0.3;
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.4;
    if (ring2Ref.current) ring2Ref.current.rotation.x -= delta * 0.35;
  });

  return (
    <group>
      <pointLight position={[0, 0, 0]} intensity={3.2} distance={28} color={coreColor} />
      <mesh ref={starRef}>
        <sphereGeometry args={[1.15, 40, 40]} />
        <meshStandardMaterial color={coreColor} emissive={haloColor} emissiveIntensity={1.25} roughness={0.2} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.55, 32, 32]} />
        <meshBasicMaterial color={haloColor} transparent opacity={0.2} depthWrite={false} />
      </mesh>
      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[1.82, 0.025, 12, 64]} />
        <meshBasicMaterial color={coreColor} transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.5, 0]}>
        <torusGeometry args={[2.08, 0.02, 12, 64]} />
        <meshBasicMaterial color="#60A5FA" transparent opacity={0.4} />
      </mesh>
    </group>
  );
};

interface PlanetSystemSceneProps {
  onNavigate: (route: string) => void;
  activePlanet: PlanetNavSpec | null;
  setActivePlanet: (p: PlanetNavSpec | null) => void;
}

export const PlanetSystemScene: React.FC<PlanetSystemSceneProps> = ({
  onNavigate,
  activePlanet,
  setActivePlanet,
}) => {
  const { theme, reducedMotion } = usePortfolio();
  const palette = THEMES[theme].three;
  const [webglReady] = useState(() => isWebGLAvailable());

  const fallback2D = (
    <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-3xl border border-borderglow/25 bg-surface/50 p-6 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-lavender">2D Orbital Fallback Active</p>
      <h3 className="mt-2 font-display text-xl font-semibold text-stardust">NEBULA Sector Navigation</h3>
      <p className="mt-1 max-w-md text-sm text-muted">
        Select any orbital destination below to travel directly to its dedicated sector.
      </p>
      <div className="mt-6 grid w-full max-w-xl grid-cols-2 gap-3 sm:grid-cols-3">
        {PLANET_NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.route)}
            className="holo-panel holo-panel-interactive rounded-xl p-3 text-left"
          >
            <span className="font-mono text-[10px] text-lavender">{item.telemetryCode}</span>
            <div className="mt-1 font-display text-sm font-semibold text-stardust">{item.name}</div>
          </button>
        ))}
      </div>
    </div>
  );

  if (!webglReady) {
    return fallback2D;
  }

  return (
    <WebGLErrorBoundary fallback={fallback2D}>
      <div className="relative h-[440px] w-full sm:h-[520px] lg:h-[560px]">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 8.8, 13.8], fov: 44 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.65} />
          <directionalLight position={[12, 16, 10]} intensity={1.1} color="#E7E4F4" />

          <CentralStar
            coreColor={palette.coreStar}
            haloColor={palette.coreHalo}
            reducedMotion={reducedMotion}
          />

          {PLANET_NAV_ITEMS.map((planet) => (
            <OrbitingPlanet
              key={planet.id}
              planet={planet}
              isHovered={activePlanet?.id === planet.id}
              onHover={setActivePlanet}
              onSelect={onNavigate}
              reducedMotion={reducedMotion}
            />
          ))}

          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={8}
            maxDistance={20}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 2.25}
            autoRotate={!reducedMotion && !activePlanet}
            autoRotateSpeed={0.25}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};
