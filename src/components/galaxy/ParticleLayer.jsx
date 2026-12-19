import * as THREE from "three";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

function ParticleLayer({
  positions,
  color,
  size,
  texture,
  introRef,
  fadeRef
}) {
  const materialRef = useRef();
  useFrame(() => {
    if (materialRef.current) materialRef.current.opacity = 0.8 * introRef.current.particles * (1 - fadeRef.current);
  }, -2);
  return <points frustumCulled={false}>
    <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
    <pointsMaterial
      ref={materialRef}
      color={color}
      size={size}
      map={texture}
      sizeAttenuation
      transparent
      opacity={0}
      depthWrite={false}
      toneMapped={false}
      blending={THREE.AdditiveBlending}
    />
  </points>;
}

// The initial galaxy now owns its mesh, lines, connections and particles.

export { ParticleLayer };
