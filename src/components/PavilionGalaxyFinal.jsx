import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

import preset from "../presets/pavilion-view.json";

import PavilionNetwork, { createNetworkData } from "./PavilionNetwork";

// NODE VERTEX SHADER

const nodeVertexShader = `
  uniform float uTime;
  uniform float uMorph;
  uniform float uOpacity;
  uniform float uNetwork;

  attribute vec3 aTarget;
  attribute vec3 aNetworkTarget;
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aPhase;

  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec3 p = mix(position, aTarget, uMorph);

    p = mix(p, aNetworkTarget, uNetwork);

    p.y += sin(uMorph * 3.14159) * 1.5;

    vColor = aColor;

    vTwinkle =
      0.7 + 0.3 * sin(uTime * 1.8 + aPhase);

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);

    gl_Position = projectionMatrix * mvPosition;

    gl_PointSize = clamp(
      aSize * (24.0 / max(1.0, -mvPosition.z)),
      1.0,
      48.0
    );
  }
`;

// NODE FRAGMENT SHADER

const nodeFragmentShader = `
  uniform float uOpacity;

  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));

    float glow = 1.0 - smoothstep(0.0, 0.5, d);
    float core = 1.0 - smoothstep(0.08, 0.2, d);

    float alpha =
      (glow * 0.45 + core * 0.85) * vTwinkle;

    vec3 color = mix(
      vColor,
      vec3(1.0, 0.94, 0.8),
      core * 0.6
    );

    if (d > 0.5) discard;

    gl_FragColor = vec4(
      color,
      alpha * uOpacity
    );
  }
`;

// GALAXY LINE VERTEX SHADER

const lineVertexShader = `
  uniform float uMorph;

  attribute vec3 aTarget;
  attribute vec3 aColor;

  varying vec3 vColor;

  void main() {
    vec3 p = mix(position, aTarget, uMorph);

    p.y += sin(uMorph * 3.14159) * 1.5;

    vColor = aColor;

    gl_Position =
      projectionMatrix *
      modelViewMatrix *
      vec4(p, 1.0);
  }
`;

// GALAXY LINE FRAGMENT SHADER

const lineFragmentShader = `
  uniform float uOpacity;
  uniform float uNetwork;

  varying vec3 vColor;

  void main() {
    float alpha =
      0.22 * uOpacity * (1.0 - uNetwork);

    gl_FragColor = vec4(vColor, alpha);
  }
`;

function PavilionGalaxyFinal({ ribs, animation, networkProgress }) {
  const elapsed = useRef(0);

  const nodeMaterialRef = useRef();
  const lineMaterialRef = useRef();

  // Shared uniforms

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uOpacity: { value: 0 },
      uNetwork: { value: 0 },
    }),
    [],
  );

  // GENERATE GALAXY DATA

  const data = useMemo(() => {
    const nodePositions = [];
    const nodeTargets = [];
    const nodeColors = [];
    const nodeSizes = [];
    const nodePhases = [];

    const linePositions = [];
    const lineTargets = [];
    const lineColors = [];

    const random = THREE.MathUtils.seededRandom;

    random(42);

    const gold = [1, 0.68, 0.28];
    const blue = [0.3, 0.58, 0.9];
    const white = [1, 0.94, 0.78];

    // Galaxy center based on saved camera

    const center = new THREE.Vector3().fromArray(preset.camera.target);

    const orientation = new THREE.Quaternion().fromArray(
      preset.camera.quaternion,
    );

    function toWorld(x, y, z) {
      return new THREE.Vector3(x, y, z)
        .applyQuaternion(orientation)
        .add(center);
    }

    // Galaxy composition

    function galaxyPoint(u, v) {
      const angle = u * Math.PI * 2 * 0.96 + v * 0.6;

      const radius = 5.2 + v * 1.7 + Math.sin(angle * 2 + v * 2) * 0.55;

      const x = Math.cos(angle) * radius;

      const y = Math.sin(angle) * radius * 0.8 + Math.sin(angle * 2) * 0.5;

      const z = v * 1.7 + Math.sin(angle) * 1.2;

      const tilt = 0.55;

      return toWorld(
        x * Math.cos(tilt) - y * Math.sin(tilt),
        x * Math.sin(tilt) + y * Math.cos(tilt),
        z,
      );
    }

    function addNode(source, target, color, size) {
      nodePositions.push(source.x, source.y, source.z);

      nodeTargets.push(target.x, target.y, target.z);

      nodeColors.push(...color);
      nodeSizes.push(size);
      nodePhases.push(random() * Math.PI * 2);
    }

    function addLine(a, b, targetA, targetB, color) {
      linePositions.push(a.x, a.y, a.z, b.x, b.y, b.z);

      lineTargets.push(
        targetA.x,
        targetA.y,
        targetA.z,
        targetB.x,
        targetB.y,
        targetB.z,
      );

      lineColors.push(...color, ...color);
    }

    // NODES BASED ON ORIGINAL PAVILION

    ribs.forEach((rib, i) => {
      const v = (i / (ribs.length - 1)) * 2 - 1;

      rib.points.forEach((point, j) => {
        const u = j / (rib.points.length - 1);

        const target = galaxyPoint(u, v);

        const color = random() > 0.3 ? gold : blue;

        // Small stars

        addNode(point, target, color, 1.5 + random() * 3);

        // Large glowing nodes

        if (j % 13 === 0 && i % 2 === 0) {
          addNode(
            point,
            target,
            random() > 0.3 ? gold : white,
            10 + random() * 18,
          );
        }

        // Longitudinal curves

        if (i % 4 === 0 && rib.points[j + 1]) {
          const nextU = (j + 1) / (rib.points.length - 1);

          addLine(
            point,
            rib.points[j + 1],
            target,
            galaxyPoint(nextU, v),
            color,
          );
        }

        // Cross connections

        if (j % 12 === 0 && ribs[i + 1]) {
          const nextV = ((i + 1) / (ribs.length - 1)) * 2 - 1;

          addLine(
            point,
            ribs[i + 1].points[j],
            target,
            galaxyPoint(u, nextV),
            blue,
          );
        }
      });
    });

    // FLOATING GALAXY PARTICLES

    for (let i = 0; i < 1400; i++) {
      const row = Math.floor(random() * ribs.length);

      const column = Math.floor(random() * ribs[row].points.length);

      const source = ribs[row].points[column].clone();

      source.add(
        new THREE.Vector3(
          (random() - 0.5) * 3,
          (random() - 0.5) * 3,
          (random() - 0.5) * 3,
        ),
      );

      const target = galaxyPoint(random(), random() * 2 - 1);

      target.add(
        new THREE.Vector3(
          (random() - 0.5) * 2,
          (random() - 0.5) * 2,
          (random() - 0.5) * 2,
        ),
      );

      addNode(
        source,
        target,
        random() > 0.5 ? gold : blue,

        random() > 0.96 ? 8 + random() * 14 : 1 + random() * 2,
      );
    }

    // DECORATIVE ORBITAL CURVES

    for (let i = 0; i < 5; i++) {
      const rib = ribs[Math.floor(random() * ribs.length)];

      const radius = 6.5 + i * 0.25;

      function orbit(t) {
        const angle = t * Math.PI * 1.65 + i * 1.2;

        return toWorld(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius * 0.8,
          Math.sin(angle + i) * 2,
        );
      }

      for (let j = 0; j < 100; j++) {
        addLine(
          rib.points[j],
          rib.points[j + 1],
          orbit(j / 100),
          orbit((j + 1) / 100),
          i % 2 === 0 ? gold : blue,
        );
      }
    }

    return {
      nodePositions: new Float32Array(nodePositions),
      nodeTargets: new Float32Array(nodeTargets),
      nodeColors: new Float32Array(nodeColors),
      nodeSizes: new Float32Array(nodeSizes),
      nodePhases: new Float32Array(nodePhases),

      linePositions: new Float32Array(linePositions),
      lineTargets: new Float32Array(lineTargets),
      lineColors: new Float32Array(lineColors),
    };
  }, [ribs]);

  // GENERATE STAGE 3 NETWORK

  const networkData = useMemo(() => {
    return createNetworkData(data.nodeTargets, data.nodeSizes);
  }, [data]);

  // UPDATE ANIMATION UNIFORMS

  useFrame((_, delta) => {
    elapsed.current += delta;

    const time = elapsed.current;

    const morph = animation.current.morph;
    const opacity = animation.current.opacity;

    const network = networkProgress.current;

    const materials = [nodeMaterialRef.current, lineMaterialRef.current];

    materials.forEach((material) => {
      if (!material) return;

      material.uniforms.uTime.value = time;

      material.uniforms.uMorph.value = morph;

      material.uniforms.uOpacity.value = opacity;

      material.uniforms.uNetwork.value = network;
    });
  }, -1);

  return (
    <group>
      {/* STAGE 2 - GALAXY CURVES */}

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
            attach="attributes-aColor"
            args={[data.lineColors, 3]}
          />
        </bufferGeometry>

        <shaderMaterial
          ref={lineMaterialRef}
          uniforms={uniforms}
          vertexShader={lineVertexShader}
          fragmentShader={lineFragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </lineSegments>

      {/* GLOWING NODES - SHARED BETWEEN STAGES */}

      <points frustumCulled={false} renderOrder={2}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[data.nodePositions, 3]}
          />

          <bufferAttribute
            attach="attributes-aTarget"
            args={[data.nodeTargets, 3]}
          />

          <bufferAttribute
            attach="attributes-aNetworkTarget"
            args={[networkData.targets, 3]}
          />

          <bufferAttribute
            attach="attributes-aColor"
            args={[data.nodeColors, 3]}
          />

          <bufferAttribute
            attach="attributes-aSize"
            args={[data.nodeSizes, 1]}
          />

          <bufferAttribute
            attach="attributes-aPhase"
            args={[data.nodePhases, 1]}
          />
        </bufferGeometry>

        <shaderMaterial
          ref={nodeMaterialRef}
          uniforms={uniforms}
          vertexShader={nodeVertexShader}
          fragmentShader={nodeFragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>

      {/* STAGE 3 - DATA NETWORK */}

      <PavilionNetwork data={networkData} progress={networkProgress} />
    </group>
  );
}

export default PavilionGalaxyFinal;
