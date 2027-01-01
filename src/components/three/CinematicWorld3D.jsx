import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';

const CYAN = '#22d3ee';
const AMBER = '#f59e0b';
const GOLD = '#fbbf24';

const CAMERA_TARGETS = {
  boot: { pos: [0, 0.2, 13], look: [0, 0, 0] },
  identity: { pos: [0, 0.6, 8.8], look: [0, 0.2, 0] },
  gatekeeper: { pos: [0, 1.8, 9.8], look: [0, 0.3, -1] },
  crimenexus: { pos: [3.2, 3.6, 8.5], look: [0, 0, 0] },
  schemesetu: { pos: [0, 2.2, 10.5], look: [0, 0.4, -4] },
  archive: { pos: [0, 0.8, 9.6], look: [0, 0, 0] },
};

/* Custom GLSL Cosmic Nebula Dome Shader (Ramayana gold + cyber cyan deep void) */
function NebulaBackdrop() {
  const matRef = useRef(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uCyan: { value: new THREE.Color('#0b3b4c') },
      uAmber: { value: new THREE.Color('#4a2a07') },
      uVoid: { value: new THREE.Color('#04060a') },
    }),
    []
  );

  useFrame((_, delta) => {
    if (matRef.current) matRef.current.uniforms.uTime.value += delta * 0.25;
  });

  return (
    <mesh scale={48}>
      <sphereGeometry args={[1, 32, 24]} />
      <shaderMaterial
        ref={matRef}
        side={THREE.BackSide}
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`
          varying vec3 vPos;
          void main() {
            vPos = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform vec3 uCyan;
          uniform vec3 uAmber;
          uniform vec3 uVoid;
          varying vec3 vPos;
          void main() {
            vec3 p = normalize(vPos);
            float wave1 = sin(p.x * 4.0 + uTime) * cos(p.y * 3.0 - uTime * 0.7);
            float wave2 = sin(p.z * 5.0 - uTime * 0.6) * cos(p.x * 2.5 + uTime * 0.4);
            float band = smoothstep(-0.3, 0.85, wave1 * 0.55 + wave2 * 0.45);
            vec3 col = mix(uVoid, uCyan, band * 0.42);
            float goldBand = smoothstep(0.25, 0.95, sin(p.y * 6.0 + p.z * 3.0 + uTime * 0.5));
            col = mix(col, uAmber, goldBand * 0.28 * (1.0 - abs(p.y)));
            gl_FragColor = vec4(col, 1.0);
          }
        `}
      />
    </mesh>
  );
}

/* Instanced Particle Storm (thousands of drifting embers, 1 draw call) */
function ParticleStorm({ count = 1800 }) {
  const meshRef = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const a = i * 2.39996;
      const r = 4 + ((i * 7.13) % 20);
      const y = (((i * 3.7) % 24) - 12);
      return { a, r, y, speed: 0.04 + (i % 7) * 0.015, scale: 0.018 + (i % 4) * 0.008 };
    });
  }, [count]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    for (let i = 0; i < count; i += 1) {
      const s = seeds[i];
      const ang = s.a + t * s.speed * 0.15;
      dummy.position.set(
        Math.cos(ang) * s.r,
        ((s.y + t * s.speed * 2 + 12) % 24) - 12,
        Math.sin(ang) * s.r - 4
      );
      dummy.scale.setScalar(s.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color={CYAN} toneMapped={false} transparent opacity={0.65} />
    </instancedMesh>
  );
}

/* Shockwave Ring Burst */
function ShockwaveBurst({ trigger }) {
  const ringRef = useRef(null);
  const stateRef = useRef({ scale: 0.2, opacity: 0, active: false });

  useEffect(() => {
    if (!trigger) return;
    stateRef.current = { scale: 0.3, opacity: 0.95, active: true };
  }, [trigger]);

  useFrame((_, delta) => {
    if (!ringRef.current || !stateRef.current.active) return;
    stateRef.current.scale += delta * 11;
    stateRef.current.opacity -= delta * 1.4;
    if (stateRef.current.opacity <= 0) {
      stateRef.current.active = false;
      stateRef.current.opacity = 0;
    }
    ringRef.current.scale.setScalar(stateRef.current.scale);
    ringRef.current.material.opacity = stateRef.current.opacity;
  });

  return (
    <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <ringGeometry args={[0.82, 1.0, 48]} />
      <meshBasicMaterial
        color={AMBER}
        side={THREE.DoubleSide}
        transparent
        opacity={0}
        toneMapped={false}
      />
    </mesh>
  );
}

/* Sector 01 — Ramayana Cosmic Astrolabe & Floating Monoliths */
function IdentitySanctum() {
  const groupRef = useRef(null);
  const r1 = useRef(null);
  const r2 = useRef(null);
  const r3 = useRef(null);
  const coreRef = useRef(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (r1.current) { r1.current.rotation.z = t * 0.25; r1.current.rotation.x = Math.sin(t * 0.3) * 0.2; }
    if (r2.current) { r2.current.rotation.y = -t * 0.35; r2.current.rotation.x = 0.7; }
    if (r3.current) { r3.current.rotation.x = t * 0.2; r3.current.rotation.z = -t * 0.18; }
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.6;
      coreRef.current.rotation.x = t * 0.35;
      const pulse = 1 + Math.sin(t * 2.4) * 0.12;
      coreRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={groupRef} position={[2.2, 0.2, -2.5]}>
      {/* Giant golden-cyan celestial astrolabe rings */}
      <mesh ref={r1}>
        <torusGeometry args={[3.2, 0.04, 12, 96]} />
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={1.6} toneMapped={false} />
      </mesh>
      <mesh ref={r2}>
        <torusGeometry args={[2.55, 0.055, 12, 80]} />
        <meshStandardMaterial color={GOLD} emissive={AMBER} emissiveIntensity={1.8} toneMapped={false} />
      </mesh>
      <mesh ref={r3}>
        <torusGeometry args={[3.85, 0.025, 8, 96]} />
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={1.1} toneMapped={false} />
      </mesh>

      {/* Ignited wireframe core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={1.5} wireframe toneMapped={false} />
      </mesh>
      <mesh>
        <octahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial color={GOLD} emissive={AMBER} emissiveIntensity={2.6} toneMapped={false} />
      </mesh>

      {/* Floating sacred monolith pillars */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <Float key={i} speed={1.2 + i * 0.2} rotationIntensity={0.2} floatIntensity={0.55}>
            <mesh position={[Math.cos(a) * 4.5, -1.2 + (i % 2) * 0.8, Math.sin(a) * 4.5 - 1]}>
              <boxGeometry args={[0.32, 2.2, 0.32]} />
              <meshStandardMaterial
                color="#0f172a"
                metalness={0.85}
                roughness={0.25}
                emissive={i % 2 === 0 ? CYAN : AMBER}
                emissiveIntensity={0.45}
              />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}

/* Sector 02 — Rajasaab Armored Cyber-Fortress & Energy Gate */
function GatekeeperFortress({ fxEvent }) {
  const gateRef = useRef(null);
  const shieldRef = useRef(null);
  const beamRef = useRef(null);
  const fxRef = useRef({ shield: 0, beam: 0 });

  useEffect(() => {
    if (!fxEvent) return;
    if (fxEvent.type === 'allow') fxRef.current.shield = 1;
    if (fxEvent.type === 'block') fxRef.current.beam = 1;
  }, [fxEvent]);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    if (gateRef.current) gateRef.current.rotation.z = t * 0.14;
    if (shieldRef.current) {
      fxRef.current.shield = Math.max(0, fxRef.current.shield - delta * 1.1);
      shieldRef.current.material.opacity = 0.08 + fxRef.current.shield * 0.45;
      shieldRef.current.scale.setScalar(1 + fxRef.current.shield * 0.15);
    }
    if (beamRef.current) {
      fxRef.current.beam = Math.max(0, fxRef.current.beam - delta * 2.2);
      beamRef.current.visible = fxRef.current.beam > 0.02;
      beamRef.current.material.opacity = fxRef.current.beam;
    }
  });

  return (
    <group position={[0, 0.2, -3.5]}>
      {/* Massive hexagonal fortress gate */}
      <mesh ref={gateRef}>
        <torusGeometry args={[3.4, 0.24, 6, 6]} />
        <meshStandardMaterial color="#111827" metalness={0.9} roughness={0.2} emissive={CYAN} emissiveIntensity={0.6} />
      </mesh>
      <mesh>
        <torusGeometry args={[2.5, 0.07, 12, 64]} />
        <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={1.9} toneMapped={false} />
      </mesh>

      {/* Energy shield dome */}
      <mesh ref={shieldRef}>
        <sphereGeometry args={[2.3, 24, 24]} />
        <meshBasicMaterial color={CYAN} wireframe transparent opacity={0.08} toneMapped={false} />
      </mesh>

      {/* Twin turret pylons */}
      {[-3.8, 3.8].map((x) => (
        <group key={x} position={[x, -0.5, 1.2]}>
          <mesh>
            <cylinderGeometry args={[0.25, 0.55, 4.2, 6]} />
            <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.3} />
          </mesh>
          <mesh position={[0, 2.2, 0]}>
            <octahedronGeometry args={[0.35, 0]} />
            <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={2.2} toneMapped={false} />
          </mesh>
        </group>
      ))}

      {/* Interceptor Plasma Beam */}
      <mesh ref={beamRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 3.5]} visible={false}>
        <cylinderGeometry args={[0.09, 0.22, 8, 12]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0} toneMapped={false} />
      </mesh>
    </group>
  );
}

/* Sector 03 — Jumanji Living Terrain + Totem Pillars + 3D Syndicate Ring */
function CrimeNexusTerrain() {
  const ringRef = useRef(null);
  useFrame(({ clock }) => {
    if (ringRef.current) ringRef.current.rotation.y = clock.getElapsedTime() * 0.22;
  });

  return (
    <group position={[0, -0.8, -2]}>
      {/* Displaced terrain grid plate */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]}>
        <planeGeometry args={[18, 18, 28, 28]} />
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.4} wireframe transparent opacity={0.35} />
      </mesh>

      {/* Ancient-tech totem pillars */}
      {[[-3.5, -2.5], [3.5, -2.5], [-3.8, 2.2], [3.8, 2.2]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.3, z]}>
          <boxGeometry args={[0.5, 3.2, 0.5]} />
          <meshStandardMaterial color="#111827" metalness={0.8} roughness={0.3} emissive={i % 2 === 0 ? AMBER : CYAN} emissiveIntensity={0.6} />
        </mesh>
      ))}

      {/* Orbiting amber hazard ring */}
      <group ref={ringRef} position={[0, 1.2, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.8, 0.05, 10, 64]} />
          <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={1.9} toneMapped={false} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i / 5) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 2.8, 0, Math.sin(a) * 2.8]}>
              <icosahedronGeometry args={[0.25, 0]} />
              <meshStandardMaterial color={i === 0 ? AMBER : CYAN} emissive={i === 0 ? AMBER : CYAN} emissiveIntensity={2.1} toneMapped={false} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/* Sector 04 — Ramayana Setu Cosmic Stepping-Stone Bridge + Portal Vortex */
function SchemeSetuBridge() {
  const portalRef = useRef(null);
  useFrame(({ clock }) => {
    if (portalRef.current) portalRef.current.rotation.z = clock.getElapsedTime() * 0.6;
  });

  return (
    <group position={[0, -0.4, -1]}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Float key={i} speed={1.5} floatIntensity={0.25} rotationIntensity={0.05}>
          <mesh position={[(i % 2 === 0 ? -0.45 : 0.45), -1.1 + i * 0.14, 1.8 - i * 1.6]}>
            <boxGeometry args={[1.6, 0.28, 1.1]} />
            <meshStandardMaterial
              color="#0f172a"
              metalness={0.8}
              roughness={0.25}
              emissive={i >= 4 ? GOLD : CYAN}
              emissiveIntensity={0.75}
            />
          </mesh>
        </Float>
      ))}
      {/* Destination portal vortex */}
      <group position={[0, 1.2, -8.4]} ref={portalRef}>
        <mesh>
          <torusGeometry args={[2.6, 0.16, 12, 64]} />
          <meshStandardMaterial color={GOLD} emissive={AMBER} emissiveIntensity={2.2} toneMapped={false} />
        </mesh>
        <mesh>
          <torusGeometry args={[1.9, 0.08, 10, 48]} />
          <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={2.0} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

/* Sector 05 — Doctor Strange Gyroscopic Relic Armory */
function ArchiveArmory() {
  const ringRef = useRef(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ringRef.current) ringRef.current.rotation.y = t * 0.18;
  });

  return (
    <group position={[0, 0.3, -2.5]} ref={ringRef}>
      {[2.2, 3.0, 3.8].map((r, i) => (
        <mesh key={r} rotation={[i * 0.7, i * 0.5, 0]}>
          <torusGeometry args={[r, 0.035, 10, 80]} />
          <meshStandardMaterial
            color={i === 1 ? GOLD : CYAN}
            emissive={i === 1 ? AMBER : CYAN}
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <Float key={i} speed={1.2} floatIntensity={0.45}>
            <mesh position={[Math.cos(a) * 3.4, Math.sin(a * 2) * 0.6, Math.sin(a) * 3.4]} rotation={[0, -a, 0]}>
              <boxGeometry args={[0.9, 1.3, 0.08]} />
              <meshStandardMaterial
                color="#0f172a"
                metalness={0.85}
                roughness={0.2}
                emissive={i % 2 === 0 ? CYAN : AMBER}
                emissiveIntensity={0.65}
              />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}

/* Floating 3D Animated Cartoon Robot Companion (NOVA-7 3D Drone) */
function NovaDrone3D() {
  const ref = useRef(null);
  const haloRef = useRef(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ref.current) {
      ref.current.position.x = -3.4 + Math.sin(t * 0.55) * 0.6;
      ref.current.position.y = 1.6 + Math.sin(t * 1.6) * 0.35;
      ref.current.rotation.y = Math.sin(t * 0.8) * 0.45;
    }
    if (haloRef.current) {
      haloRef.current.rotation.z = t * 1.8;
    }
  });

  return (
    <group ref={ref} position={[-3.4, 1.6, 1.2]} scale={0.72}>
      {/* Head capsule */}
      <mesh>
        <boxGeometry args={[1.1, 0.85, 0.85]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} emissive={CYAN} emissiveIntensity={0.25} />
      </mesh>
      {/* Glowing cartoon visor eyes */}
      <mesh position={[-0.24, 0.08, 0.44]}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshBasicMaterial color={CYAN} toneMapped={false} />
      </mesh>
      <mesh position={[0.24, 0.08, 0.44]}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshBasicMaterial color={CYAN} toneMapped={false} />
      </mesh>
      {/* Orbiting golden antenna halo */}
      <mesh ref={haloRef} position={[0, 0.68, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.42, 0.035, 8, 32]} />
        <meshBasicMaterial color={GOLD} toneMapped={false} />
      </mesh>
      {/* Floating body pod */}
      <mesh position={[0, -0.72, 0]}>
        <octahedronGeometry args={[0.38, 1]} />
        <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={1.6} toneMapped={false} />
      </mesh>
    </group>
  );
}

/* Boot Tunnel of Golden-Cyan Rune Rings */
function BootTunnel() {
  const ref = useRef(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.z = clock.getElapsedTime() * 0.5;
  });
  return (
    <group ref={ref}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh key={i} position={[0, 0, 8 - i * 3.2]}>
          <torusGeometry args={[3.2 - i * 0.12, 0.06, 8, 6]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? GOLD : CYAN}
            emissive={i % 2 === 0 ? AMBER : CYAN}
            emissiveIntensity={2.0}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/* Smooth Damped Camera Rig + Impact Camera Shake + FPS Watchdog */
function CameraRig({ sector, fxEvent, onLowFps }) {
  const { camera, pointer } = useThree();
  const targetVec = useMemo(() => new THREE.Vector3(), []);
  const lookVec = useMemo(() => new THREE.Vector3(), []);
  const shakeRef = useRef(0);
  const fpsRef = useRef({ frames: 0, elapsed: 0, downgraded: false });

  useEffect(() => {
    if (fxEvent?.type === 'block') {
      shakeRef.current = 0.28;
    }
  }, [fxEvent]);

  useFrame((_, delta) => {
    // Lightweight FPS watchdog (auto-downgrades ULTRA -> HIGH if sustained < 32fps)
    if (onLowFps && !fpsRef.current.downgraded) {
      fpsRef.current.frames += 1;
      fpsRef.current.elapsed += delta;
      if (fpsRef.current.elapsed >= 2.5) {
        const avgFps = fpsRef.current.frames / fpsRef.current.elapsed;
        if (avgFps < 32) {
          fpsRef.current.downgraded = true;
          onLowFps();
        }
        fpsRef.current.frames = 0;
        fpsRef.current.elapsed = 0;
      }
    }

    const preset = CAMERA_TARGETS[sector] || CAMERA_TARGETS.identity;
    shakeRef.current *= 0.88;
    const sx = (Math.random() - 0.5) * shakeRef.current;
    const sy = (Math.random() - 0.5) * shakeRef.current;
    targetVec.set(
      preset.pos[0] + pointer.x * 1.15 + sx,
      preset.pos[1] + pointer.y * 0.65 + sy,
      preset.pos[2]
    );
    camera.position.lerp(targetVec, 0.045);
    lookVec.set(preset.look[0], preset.look[1], preset.look[2]);
    camera.lookAt(lookVec);
  });

  return null;
}

export default function CinematicWorld3D({
  sector = 'identity',
  tier = 'ULTRA',
  fxEvent = null,
}) {
  const [clickPulse, setClickPulse] = useState(0);
  const [paused, setPaused] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [effectiveTier, setEffectiveTier] = useState(tier);
  const chromaOffset = useMemo(() => new THREE.Vector2(0.0008, 0.0008), []);

  useEffect(() => {
    setEffectiveTier(tier);
  }, [tier]);

  useEffect(() => {
    const onVis = () => setPaused(document.visibilityState !== 'visible');
    const onDown = () => setClickPulse((n) => n + 1);
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('pointerdown', onDown, { passive: true });
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointerdown', onDown);
    };
  }, []);

  if (effectiveTier === 'LITE' || contextLost) return null;

  const particleCount = effectiveTier === 'ULTRA' ? 1800 : 750;
  const dpr = effectiveTier === 'ULTRA' ? [1, 1.8] : [1, 1.35];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0.6, 9], fov: 50, near: 0.1, far: 120 }}
        dpr={dpr}
        frameloop={paused ? 'never' : 'always'}
        gl={{ antialias: tier === 'ULTRA', powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        <color attach="background" args={['#04060a']} />
        <fog attach="fog" args={['#04060a', 10, 34]} />

        <ambientLight intensity={0.45} />
        <pointLight position={[6, 6, 8]} intensity={2.2} color={CYAN} />
        <pointLight position={[-6, -4, 4]} intensity={2.0} color={AMBER} />

        <NebulaBackdrop />
        <ParticleStorm count={particleCount} />
        <Sparkles count={tier === 'ULTRA' ? 120 : 50} scale={18} size={2.2} speed={0.4} color={GOLD} />
        <ShockwaveBurst trigger={clickPulse || fxEvent?.ts} />
        <NovaDrone3D />

        {sector === 'boot' && <BootTunnel />}
        {sector === 'identity' && <IdentitySanctum />}
        {sector === 'gatekeeper' && <GatekeeperFortress fxEvent={fxEvent} />}
        {sector === 'crimenexus' && <CrimeNexusTerrain />}
        {sector === 'schemesetu' && <SchemeSetuBridge />}
        {sector === 'archive' && <ArchiveArmory />}

        <CameraRig
          sector={sector}
          fxEvent={fxEvent}
          onLowFps={effectiveTier === 'ULTRA' ? () => setEffectiveTier('HIGH') : undefined}
        />

        <EffectComposer multisampling={0}>
          <Bloom
            mipmapBlur
            luminanceThreshold={0.85}
            intensity={effectiveTier === 'ULTRA' ? 0.65 : 0.42}
          />
          <Vignette eskil={false} offset={0.28} darkness={0.55} />
          {effectiveTier === 'ULTRA' && (
            <ChromaticAberration
              blendFunction={BlendFunction.NORMAL}
              offset={chromaOffset}
            />
          )}
        </EffectComposer>
      </Canvas>
    </div>
  );
}
