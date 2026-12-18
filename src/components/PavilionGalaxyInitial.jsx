import * as THREE from "three";
import { useMemo, useEffect } from "react";
import { Line } from "@react-three/drei";

import preset from "../presets/pavilion-view.json";

// Particle layer

function ParticleLayer({ positions, color, size, texture }) {
  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>

      <pointsMaterial
        color={color}
        size={size}
        map={texture}
        sizeAttenuation
        transparent
        opacity={0.8}
        depthWrite={false}
        toneMapped={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Line layer

function LineLayer({ points, color, width }) {
  if (points.length === 0) return null;

  return (
    <Line
      points={points}
      segments
      color={color}
      lineWidth={width}
      transparent
      opacity={0.55}
      depthWrite={false}
      toneMapped={false}
      blending={THREE.AdditiveBlending}
    />
  );
}

function PavilionGalaxyInitial({ ribs }) {
  // CREATE GLOW TEXTURE

  const glowTexture = useMemo(() => {
    const size = 64;

    const pixels = new Uint8Array(size * size * 4);

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dx = (x - (size - 1) / 2) / (size / 2);

        const dy = (y - (size - 1) / 2) / (size / 2);

        const distance = Math.sqrt(dx * dx + dy * dy);

        const glow = Math.exp(-distance * distance * 6) * 0.4;

        const core = Math.exp(-distance * distance * 30) * 0.8;

        const alpha = distance < 1 ? Math.min(1, glow + core) : 0;

        const index = (y * size + x) * 4;

        pixels[index] = 255;
        pixels[index + 1] = 255;
        pixels[index + 2] = 255;
        pixels[index + 3] = alpha * 255;
      }
    }

    const texture = new THREE.DataTexture(pixels, size, size, THREE.RGBAFormat);

    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.needsUpdate = true;

    return texture;
  }, []);

  useEffect(() => {
    return () => glowTexture.dispose();
  }, [glowTexture]);

  // GENERATE GEOMETRY

  const data = useMemo(() => {
    const primaryLines = [];
    const accentLines = [];
    const blueLines = [];
    const diagonalLines = [];

    const geometryParticles = [];
    const highlightParticles = [];

    const goldDust = [];
    const blueDust = [];

    // Seeded random

    const random = THREE.MathUtils.seededRandom;

    random(42);

    // Gaussian distribution

    function gaussian() {
      const u = Math.max(random(), 0.000001);
      const v = random();

      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    }

    // Camera center and orientation

    const center = new THREE.Vector3().fromArray(preset.camera.target);

    const orientation = new THREE.Quaternion().fromArray(
      preset.camera.quaternion,
    );

    // Add a line segment

    function addLine(collection, a, b) {
      collection.push([a.x, a.y, a.z], [b.x, b.y, b.z]);
    }

    // ORIGINAL RIBS AND CONNECTIONS

    ribs.forEach((rib, i) => {
      rib.points.forEach((point, j) => {
        const nextPoint = rib.points[j + 1];
        const nextRib = ribs[i + 1];

        // Longitudinal lines

        if (nextPoint) {
          if (i % 5 === 0) {
            addLine(accentLines, point, nextPoint);
          } else if (i % 3 === 0) {
            addLine(blueLines, point, nextPoint);
          } else {
            addLine(primaryLines, point, nextPoint);
          }
        }

        // Transverse lines

        if (nextRib && j % 5 === 0) {
          addLine(blueLines, point, nextRib.points[j]);
        }

        // Diagonal connections

        if (nextRib && j % 8 === 0 && nextRib.points[j + 4]) {
          addLine(diagonalLines, point, nextRib.points[j + 4]);
        }

        // Small nodes on geometry

        if (j % 5 === 0) {
          geometryParticles.push(point.x, point.y, point.z);
        }

        // Selected glowing nodes

        if (j % 15 === 0 && i % 3 === 0) {
          highlightParticles.push(point.x, point.y, point.z);
        }
      });
    });

    // ORGANIC BACKGROUND PARTICLES

    for (let i = 0; i < 1800; i++) {
      const spread = random() > 0.75 ? 1.4 : 0.7;

      const point = new THREE.Vector3(
        gaussian() * 12 * spread,

        gaussian() * 7 * spread,

        (random() - 0.5) * 8,
      );

      point.applyQuaternion(orientation);
      point.add(center);

      if (random() > 0.3) {
        goldDust.push(point.x, point.y, point.z);
      } else {
        blueDust.push(point.x, point.y, point.z);
      }
    }

    return {
      primaryLines,
      accentLines,
      blueLines,
      diagonalLines,

      geometryParticles: new Float32Array(geometryParticles),

      highlightParticles: new Float32Array(highlightParticles),

      goldDust: new Float32Array(goldDust),

      blueDust: new Float32Array(blueDust),
    };
  }, [ribs]);

  return (
    <group>
      {/* GLOW HALO ON SELECTED CURVES */}

      <LineLayer points={data.accentLines} color="#52351A" width={3.5} />

      {/* MAIN GOLDEN LINES */}

      <LineLayer points={data.primaryLines} color="#FFC875" width={1.1} />

      {/* THICKER SELECTED LINES */}

      <LineLayer points={data.accentLines} color="#FFE0A0" width={1.65} />

      {/* BLUE SECONDARY LINES */}

      <LineLayer points={data.blueLines} color="#547CB8" width={0.65} />

      {/* THIN DIAGONAL CONNECTIONS */}

      <LineLayer points={data.diagonalLines} color="#B48A50" width={0.6} />

      {/* SMALL GEOMETRY NODES */}

      <ParticleLayer
        positions={data.geometryParticles}
        color="#FFC875"
        size={0.075}
        texture={glowTexture}
      />

      {/* LARGER GLOWING NODES */}

      <ParticleLayer
        positions={data.highlightParticles}
        color="#FFE8B5"
        size={0.18}
        texture={glowTexture}
      />

      {/* GOLDEN BACKGROUND PARTICLES */}

      <ParticleLayer
        positions={data.goldDust}
        color="#B98C4E"
        size={0.055}
        texture={glowTexture}
      />

      {/* BLUE BACKGROUND PARTICLES */}

      <ParticleLayer
        positions={data.blueDust}
        color="#547CB8"
        size={0.065}
        texture={glowTexture}
      />
    </group>
  );
}

export default PavilionGalaxyInitial;
