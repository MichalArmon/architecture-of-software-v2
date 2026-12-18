import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";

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

  const spherePositions = [];
  const sphereTargets = [];
  const sphereSizes = [];

  const bokehPositions = [];
  const bokehSizes = [];
  const bokehPhases = [];

  const nodes = [];

  let seed = 42;

  function random() {
    seed = (seed * 1664525 + 1013904223) >>> 0;

    return seed / 4294967296;
  }

  function gaussian() {
    const u = Math.max(random(), 0.000001);
    const v = random();

    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  const center = new THREE.Vector3().fromArray(preset.camera.target);

  const orientation = new THREE.Quaternion().fromArray(
    preset.camera.quaternion,
  );

  function toWorld(x, y, z) {
    return new THREE.Vector3(x, y, z).applyQuaternion(orientation).add(center);
  }

  // NETWORK PARAMETERS

  const networkWidth = 9.5;
  const networkHeight = 6;
  const networkDepth = 4;

  const backgroundWidth = 12;
  const backgroundHeight = 7;
  const backgroundDepth = 5;

  // Minimum spacing to avoid dense clusters & empty gaps
  const minNodeSpacing = 1.45;
  const placedMainTargets = [];

  function sampleSpreadTarget() {
    let bestCandidate = null;
    let bestMinDist = -1;

    for (let attempt = 0; attempt < 24; attempt++) {
      const angle = random() * Math.PI * 2;
      const radius = Math.sqrt(random());

      const candidate = toWorld(
        Math.cos(angle) * radius * networkWidth,
        Math.sin(angle) * radius * networkHeight,
        (random() - 0.5) * networkDepth,
      );

      let minDist = Infinity;
      for (let j = 0; j < placedMainTargets.length; j++) {
        const d = candidate.distanceTo(placedMainTargets[j]);
        if (d < minDist) minDist = d;
      }

      if (minDist >= minNodeSpacing) {
        return candidate;
      }

      if (minDist > bestMinDist) {
        bestMinDist = minDist;
        bestCandidate = candidate;
      }
    }

    return (
      bestCandidate ??
      toWorld(
        (random() - 0.5) * networkWidth * 1.6,
        (random() - 0.5) * networkHeight * 1.6,
        (random() - 0.5) * networkDepth,
      )
    );
  }

  // Network nodes and background particles

  for (let i = 0; i < nodeSizes.length; i++) {
    const isMainNode = nodeSizes[i] >= 10;

    let target;

    if (isMainNode) {
      target = sampleSpreadTarget();
      placedMainTargets.push(target);
    } else {
      const spread = random() > 0.75 ? 1.5 : 0.65;

      target = toWorld(
        gaussian() * backgroundWidth * spread,
        gaussian() * backgroundHeight * spread,
        (random() - 0.5) * backgroundDepth,
      );
    }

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

  // Select connected nodes

  const selectedNodes = nodes.filter((_, i) => i % 2 === 0).slice(0, 90);

  const connections = new Set();
  const degree = new Map();
  const maxDegree = 5;

  function getDegree(id) {
    return degree.get(id) ?? 0;
  }

  // CREATE CONNECTION

  function connect(a, b, strength = 1, enforceDegree = true) {
    if (!a || !b || a.id === b.id) return false;

    const key = [a.id, b.id].sort((x, y) => x - y).join("-");

    if (connections.has(key)) return false;

    if (
      enforceDegree &&
      (getDegree(a.id) >= maxDegree || getDegree(b.id) >= maxDegree)
    ) {
      return false;
    }

    connections.add(key);
    degree.set(a.id, getDegree(a.id) + 1);
    degree.set(b.id, getDegree(b.id) + 1);

    linePositions.push(...a.source.toArray(), ...b.source.toArray());

    lineTargets.push(...a.target.toArray(), ...b.target.toArray());

    lineStrengths.push(strength, strength);

    particlePositions.push(...a.target.toArray());

    particleTargets.push(...b.target.toArray());

    particlePhases.push(random());

    return true;
  }

  // MINIMUM SPANNING TREE (keeps graph connected without enforcing maxDegree)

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

      connect(closestA, closestB, 1, false);

      connected.push(closestB);
      remaining.splice(closestIndex, 1);
    }
  }

  // SHORT, MEDIUM AND LONG CONNECTIONS (balanced degrees)

  selectedNodes.forEach((a, i) => {
    const neighbors = selectedNodes
      .filter((b) => b.id !== a.id)
      .map((b) => ({
        node: b,
        distance: a.target.distanceTo(b.target),
      }))
      .sort((x, y) => x.distance - y.distance);

    // Short connections
    let addedShort = 0;
    for (const { node } of neighbors) {
      if (addedShort >= 2) break;
      if (connect(a, node, 0.9, true)) addedShort++;
    }

    // Medium connections
    if (i % 2 === 0) {
      const mediumNeighbors = neighbors.slice(3, 10);
      if (mediumNeighbors.length > 0) {
        const medium =
          mediumNeighbors[Math.floor(random() * mediumNeighbors.length)];
        connect(a, medium.node, 0.8, true);
      }
    }

    // Long connections across sparser regions
    if (i % 4 === 0) {
      const longNeighbors = neighbors
        .slice(10, 28)
        .filter((neighbor) => neighbor.distance < 14);
      if (longNeighbors.length > 0) {
        const long = longNeighbors[Math.floor(random() * longNeighbors.length)];
        connect(a, long.node, 0.55, true);
      }
    }
  });

  // GOLDEN SPHERES

  selectedNodes.forEach((node, i) => {
    if (i % 2 === 0) {
      spherePositions.push(...node.source.toArray());
      sphereTargets.push(...node.target.toArray());
      sphereSizes.push(0.08 + random() * 0.14);
    }
  });

  // BOKEH PARTICLES

  for (let i = 0; i < 350; i++) {
    const foreground = random() > 0.6;

    const position = toWorld(
      gaussian() * 15,
      gaussian() * 8,
      foreground ? 3 + random() * 6 : -3 - random() * 8,
    );

    bokehPositions.push(...position.toArray());
    bokehSizes.push(foreground ? 8 + random() * 24 : 2 + random() * 8);
    bokehPhases.push(random() * Math.PI * 2);
  }

  return {
    targets: new Float32Array(targets),

    linePositions: new Float32Array(linePositions),
    lineTargets: new Float32Array(lineTargets),
    lineStrengths: new Float32Array(lineStrengths),

    particlePositions: new Float32Array(particlePositions),
    particleTargets: new Float32Array(particleTargets),
    particlePhases: new Float32Array(particlePhases),

    spherePositions: new Float32Array(spherePositions),
    sphereTargets: new Float32Array(sphereTargets),
    sphereSizes: new Float32Array(sphereSizes),

    bokehPositions: new Float32Array(bokehPositions),
    bokehSizes: new Float32Array(bokehSizes),
    bokehPhases: new Float32Array(bokehPhases),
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
      30.0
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

// BOKEH VERTEX SHADER

const bokehVertexShader = `
  uniform float uTime;

  attribute float aSize;
  attribute float aPhase;

  varying float vTwinkle;

  void main() {
    vec3 p = position;

    p.y += sin(uTime * 0.2 + aPhase) * 0.15;

    vec4 mvPosition =
      modelViewMatrix * vec4(p, 1.0);

    gl_Position =
      projectionMatrix * mvPosition;

    gl_PointSize = clamp(
      aSize * (22.0 / max(1.0, -mvPosition.z)),
      1.0,
      64.0
    );

    vTwinkle =
      0.7 + 0.3 * sin(uTime * 0.7 + aPhase);
  }
`;

// BOKEH FRAGMENT SHADER

const bokehFragmentShader = `
  uniform float uProgress;

  varying float vTwinkle;

  void main() {
    float d = length(
      gl_PointCoord - vec2(0.5)
    );

    float blur =
      pow(
        max(0.0, 1.0 - d * 2.0),
        1.8
      );

    float alpha =
      blur *
      vTwinkle *
      0.55 *
      smoothstep(0.5, 1.0, uProgress);

    if (d > 0.5) discard;

    gl_FragColor = vec4(
      1.0,
      0.76,
      0.38,
      alpha
    );
  }
`;

// ATMOSPHERIC BACKGROUND SHADER

const backgroundVertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;

    gl_Position = vec4(
      position.xy,
      0.9999,
      1.0
    );
  }
`;

const backgroundFragmentShader = `
  uniform float uProgress;

  varying vec2 vUv;

  void main() {
    vec3 darkBlue = vec3(
      0.025,
      0.045,
      0.085
    );

    vec3 teal = vec3(
      0.015,
      0.18,
      0.24
    );

    float glowA = exp(
      -length(
        vUv - vec2(0.2, 0.35)
      ) * 3.8
    );

    float glowB = exp(
      -length(
        vUv - vec2(0.8, 0.65)
      ) * 4.5
    );

    vec3 color =
      darkBlue +
      teal * glowA * 0.7 +
      teal * glowB * 0.35;

    float alpha =
      smoothstep(0.2, 1.0, uProgress);

    gl_FragColor = vec4(color, alpha);
  }
`;

function PavilionNetwork({ data, progress }) {
  const camera = useThree((state) => state.camera);

  const lineMaterial = useRef();
  const particleMaterial = useRef();
  const bokehMaterial = useRef();
  const backgroundMaterial = useRef();

  const spheresRef = useRef();
  const sphereMaterial = useRef();

  const dummy = useMemo(() => new THREE.Object3D(), []);

  const uniforms = useMemo(
    () => ({
      line: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
      },
      particle: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
      },
      bokeh: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
      },
      background: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
      },
    }),
    [],
  );

  // CAMERA POSITIONS

  const cameraStart = useMemo(
    () => new THREE.Vector3().fromArray(preset.camera.position),
    [],
  );

  const cameraTarget = useMemo(
    () => new THREE.Vector3().fromArray(preset.camera.target),
    [],
  );

  const cameraEnd = useMemo(() => {
    return cameraStart.clone().lerp(cameraTarget, 0.0001);
  }, [cameraStart, cameraTarget]);

  // UPDATE ANIMATION

  useFrame(({ clock }) => {
    const p = THREE.MathUtils.clamp(progress.current ?? 0, 0, 1);
    const t = clock.elapsedTime;

    const entries = [
      [lineMaterial.current, uniforms.line],
      [particleMaterial.current, uniforms.particle],
      [bokehMaterial.current, uniforms.bokeh],
      [backgroundMaterial.current, uniforms.background],
    ];

    entries.forEach(([material, u]) => {
      if (!material) return;
      material.uniforms.uProgress.value = p;
      material.uniforms.uTime.value = t;
    });

    // Camera moves into network

    if (p > 0) {
      const zoom = THREE.MathUtils.smoothstep(p, 0.65, 1);
      camera.position.lerpVectors(cameraStart, cameraEnd, zoom);
    }

    // Animate golden spheres

    const sphereProgress = THREE.MathUtils.smoothstep(p, 0.75, 1);

    if (sphereMaterial.current) {
      sphereMaterial.current.opacity = sphereProgress;
    }

    if (spheresRef.current) {
      spheresRef.current.visible = sphereProgress > 0;

      for (let i = 0; i < data.sphereSizes.length; i++) {
        const index = i * 3;

        dummy.position.set(
          THREE.MathUtils.lerp(
            data.spherePositions[index],
            data.sphereTargets[index],
            p,
          ),
          THREE.MathUtils.lerp(
            data.spherePositions[index + 1],
            data.sphereTargets[index + 1],
            p,
          ),
          THREE.MathUtils.lerp(
            data.spherePositions[index + 2],
            data.sphereTargets[index + 2],
            p,
          ),
        );

        dummy.scale.setScalar(data.sphereSizes[i] * sphereProgress);
        dummy.updateMatrix();
        spheresRef.current.setMatrixAt(i, dummy.matrix);
      }

      spheresRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* ATMOSPHERIC BACKGROUND */}

      <mesh frustumCulled={false} renderOrder={-100}>
        <planeGeometry args={[2, 2]} />

        <shaderMaterial
          ref={backgroundMaterial}
          uniforms={uniforms.background}
          vertexShader={backgroundVertexShader}
          fragmentShader={backgroundFragmentShader}
          transparent
          depthTest={false}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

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
          uniforms={uniforms.line}
          vertexShader={lineVertexShader}
          fragmentShader={lineFragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </lineSegments>

      {/* GOLDEN SPHERES */}

      <instancedMesh
        ref={spheresRef}
        args={[undefined, undefined, data.sphereSizes.length]}
        frustumCulled={false}
        renderOrder={1}
        visible={false}
      >
        <sphereGeometry args={[1, 20, 20]} />

        <meshPhongMaterial
          ref={sphereMaterial}
          color="#E8B64F"
          emissive="#A85D10"
          emissiveIntensity={0.35}
          shininess={90}
          specular="#FFF1CC"
          transparent
          opacity={0}
          depthWrite={false}
        />
      </instancedMesh>

      {/* BOKEH PARTICLES */}

      <points frustumCulled={false} renderOrder={1}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[data.bokehPositions, 3]}
          />
          <bufferAttribute
            attach="attributes-aSize"
            args={[data.bokehSizes, 1]}
          />
          <bufferAttribute
            attach="attributes-aPhase"
            args={[data.bokehPhases, 1]}
          />
        </bufferGeometry>

        <shaderMaterial
          ref={bokehMaterial}
          uniforms={uniforms.bokeh}
          vertexShader={bokehVertexShader}
          fragmentShader={bokehFragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>

      {/* MOVING DATA PARTICLES */}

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
          uniforms={uniforms.particle}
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
