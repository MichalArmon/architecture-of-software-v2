import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

import preset from "../presets/pavilion-view.json";

// GENERATE NETWORK GEOMETRY

export function createNetworkData(nodeTargets, nodeSizes) {
  const targets = [];

  const linePositions = [];
  const lineTargets = [];
  const lineStrengths = [];

  const particlePositions = [];
  const particleTargets = [];
  const particlePhases = [];

  const nodes = [];

  let seed = 42;

  function random() {
    seed = (seed * 1664525 + 1013904223) >>> 0;

    return seed / 4294967296;
  }

  // Gaussian random distribution

  function gaussian() {
    const u = Math.max(random(), 0.000001);
    const v = random();

    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  const center = new THREE.Vector3().fromArray(preset.camera.target);

  const orientation = new THREE.Quaternion().fromArray(
    preset.camera.quaternion,
  );

  // NETWORK AND BACKGROUND PARAMETERS

  const networkWidth = 9.5;
  const networkHeight = 6;
  const networkDepth = 4;

  const backgroundWidth = 12;
  const backgroundHeight = 7;
  const backgroundDepth = 5;

  // New position for every galaxy node

  for (let i = 0; i < nodeSizes.length; i++) {
    const isMainNode = nodeSizes[i] >= 10;

    let target;

    if (isMainNode) {
      // Organic elliptical distribution

      const angle = random() * Math.PI * 2;

      const radius = Math.sqrt(random());

      target = new THREE.Vector3(
        Math.cos(angle) * radius * networkWidth,

        Math.sin(angle) * radius * networkHeight,

        (random() - 0.5) * networkDepth,
      );
    } else {
      // Background particles without rectangular edges

      const spread = random() > 0.75 ? 1.5 : 0.65;

      target = new THREE.Vector3(
        gaussian() * backgroundWidth * spread,

        gaussian() * backgroundHeight * spread,

        (random() - 0.5) * backgroundDepth,
      );
    }

    target.applyQuaternion(orientation);
    target.add(center);

    targets.push(target.x, target.y, target.z);

    if (isMainNode) {
      nodes.push({
        id: i,

        source: new THREE.Vector3(
          nodeTargets[i * 3],
          nodeTargets[i * 3 + 1],
          nodeTargets[i * 3 + 2],
        ),

        target,
      });
    }
  }

  // Select central connected nodes

  const selectedNodes = nodes.filter((_, i) => i % 2 === 0).slice(0, 90);

  const connections = new Set();

  // CREATE CONNECTION

  function connect(a, b, strength = 1) {
    if (!a || !b || a.id === b.id) return;

    const key = [a.id, b.id].sort((x, y) => x - y).join("-");

    if (connections.has(key)) return;

    connections.add(key);

    // Original galaxy positions

    linePositions.push(...a.source.toArray(), ...b.source.toArray());

    // Final network positions

    lineTargets.push(...a.target.toArray(), ...b.target.toArray());

    // Individual connection brightness

    lineStrengths.push(strength, strength);

    // Moving particles

    particlePositions.push(...a.target.toArray());

    particleTargets.push(...b.target.toArray());

    particlePhases.push(random());
  }

  // 1. MINIMUM SPANNING TREE
  // Connect all selected nodes into one network

  if (selectedNodes.length > 0) {
    const connected = [selectedNodes[0]];

    const remaining = selectedNodes.slice(1);

    while (remaining.length > 0) {
      let closestA = null;
      let closestB = null;

      let shortestDistance = Infinity;
      let closestIndex = -1;

      connected.forEach((a) => {
        remaining.forEach((b, index) => {
          const distance = a.target.distanceTo(b.target);

          if (distance < shortestDistance) {
            shortestDistance = distance;

            closestA = a;
            closestB = b;

            closestIndex = index;
          }
        });
      });

      connect(closestA, closestB, 1);

      connected.push(closestB);

      remaining.splice(closestIndex, 1);
    }
  }

  // 2. SHORT, MEDIUM AND LONG CONNECTIONS

  selectedNodes.forEach((a, i) => {
    const neighbors = selectedNodes
      .filter((b) => b.id !== a.id)

      .map((b) => ({
        node: b,

        distance: a.target.distanceTo(b.target),
      }))

      .sort((a, b) => a.distance - b.distance);

    // Short connections

    neighbors.slice(0, 2).forEach(({ node }) => {
      connect(a, node, 0.9);
    });

    // Medium-distance connections

    if (i % 2 === 0) {
      const mediumNeighbors = neighbors.slice(3, 8);

      if (mediumNeighbors.length > 0) {
        const medium =
          mediumNeighbors[Math.floor(random() * mediumNeighbors.length)];

        connect(a, medium.node, 0.8);
      }
    }

    // Long-distance connections

    if (i % 5 === 0) {
      const longNeighbors = neighbors
        .slice(9, 20)
        .filter((neighbor) => neighbor.distance < 12);

      if (longNeighbors.length > 0) {
        const long = longNeighbors[Math.floor(random() * longNeighbors.length)];

        connect(a, long.node, 0.55);
      }
    }
  });

  return {
    targets: new Float32Array(targets),

    linePositions: new Float32Array(linePositions),

    lineTargets: new Float32Array(lineTargets),

    lineStrengths: new Float32Array(lineStrengths),

    particlePositions: new Float32Array(particlePositions),

    particleTargets: new Float32Array(particleTargets),

    particlePhases: new Float32Array(particlePhases),
  };
}

// NETWORK LINE VERTEX SHADER

const lineVertexShader = `
  uniform float uProgress;

  attribute vec3 aTarget;
  attribute float aStrength;

  varying float vStrength;

  void main() {
    vec3 p = mix(position, aTarget, uProgress);

    vStrength = aStrength;

    gl_Position =
      projectionMatrix *
      modelViewMatrix *
      vec4(p, 1.0);
  }
`;

// NETWORK LINE FRAGMENT SHADER

const lineFragmentShader = `
  uniform float uProgress;

  varying float vStrength;

  void main() {
    float alpha =
      smoothstep(0.0, 0.8, uProgress) *
      0.65 *
      vStrength;

    gl_FragColor = vec4(
      1.0,
      0.72,
      0.35,
      alpha
    );
  }
`;

// MOVING PARTICLE VERTEX SHADER

const particleVertexShader = `
  uniform float uTime;

  attribute vec3 aTarget;
  attribute float aPhase;

  void main() {
    float t = fract(
      uTime * 0.25 + aPhase
    );

    vec3 p = mix(position, aTarget, t);

    vec4 mvPosition =
      modelViewMatrix * vec4(p, 1.0);

    gl_Position =
      projectionMatrix * mvPosition;

    gl_PointSize = clamp(
      12.0 * (24.0 / max(1.0, -mvPosition.z)),
      2.0,
      25.0
    );
  }
`;

// MOVING PARTICLE FRAGMENT SHADER

const particleFragmentShader = `
  uniform float uProgress;

  void main() {
    float d = length(
      gl_PointCoord - vec2(0.5)
    );

    float glow =
      1.0 - smoothstep(0.0, 0.5, d);

    float core =
      1.0 - smoothstep(0.05, 0.2, d);

    float alpha =
      (glow * 0.5 + core * 0.8) *
      smoothstep(0.95, 1.0, uProgress);

    if (d > 0.5) discard;

    gl_FragColor = vec4(
      1.0,
      0.9,
      0.6,
      alpha
    );
  }
`;

function PavilionNetwork({ data, progress }) {
  const lineMaterial = useRef();
  const particleMaterial = useRef();

  const uniforms = useMemo(
    () => ({
      uProgress: { value: 0 },
      uTime: { value: 0 },
    }),
    [],
  );

  useFrame(({ clock }) => {
    const materials = [lineMaterial.current, particleMaterial.current];

    materials.forEach((material) => {
      if (!material) return;

      material.uniforms.uProgress.value = progress.current;

      material.uniforms.uTime.value = clock.elapsedTime;
    });
  });

  return (
    <group>
      {/* NETWORK CONNECTIONS */}

      <lineSegments frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[data.linePositions, 3]}
          />

          <bufferAttribute
            attach="attributes-aTarget"
            args={[data.lineTargets, 3]}
          />

          <bufferAttribute
            attach="attributes-aStrength"
            args={[data.lineStrengths, 1]}
          />
        </bufferGeometry>

        <shaderMaterial
          ref={lineMaterial}
          uniforms={uniforms}
          vertexShader={lineVertexShader}
          fragmentShader={lineFragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </lineSegments>

      {/* MOVING PARTICLES */}

      <points frustumCulled={false} renderOrder={3}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[data.particlePositions, 3]}
          />

          <bufferAttribute
            attach="attributes-aTarget"
            args={[data.particleTargets, 3]}
          />

          <bufferAttribute
            attach="attributes-aPhase"
            args={[data.particlePhases, 1]}
          />
        </bufferGeometry>

        <shaderMaterial
          ref={particleMaterial}
          uniforms={uniforms}
          vertexShader={particleVertexShader}
          fragmentShader={particleFragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>
    </group>
  );
}

export default PavilionNetwork;
