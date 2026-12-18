import * as THREE from "three";
import { useMemo, useEffect } from "react";
import { Line } from "@react-three/drei";

import preset from "../presets/pavilion-view.json";

// PARTICLE LAYER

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

// LINE LAYER WITH TAPER AND FADE

function LineLayer({ layer, color, width }) {
  const groups = useMemo(() => {
    const result = [
      {
        points: [],
        colors: [],
        width: width * 0.35,
      },
      {
        points: [],
        colors: [],
        width: width * 0.7,
      },
      {
        points: [],
        colors: [],
        width,
      },
    ];

    const baseColor = new THREE.Color(color);

    for (let i = 0; i < layer.points.length; i += 2) {
      const fadeA = layer.fades[i];
      const fadeB = layer.fades[i + 1];

      const averageFade = (fadeA + fadeB) / 2;

      const groupIndex = averageFade < 0.3 ? 0 : averageFade < 0.7 ? 1 : 2;

      const group = result[groupIndex];

      group.points.push(layer.points[i], layer.points[i + 1]);

      const colorA = baseColor.clone().multiplyScalar(fadeA);

      const colorB = baseColor.clone().multiplyScalar(fadeB);

      group.colors.push(colorA.toArray(), colorB.toArray());
    }

    return result;
  }, [layer, color, width]);

  return (
    <group>
      {groups.map((group, i) =>
        group.points.length > 0 ? (
          <Line
            key={i}
            points={group.points}
            vertexColors={group.colors}
            segments
            color="#FFFFFF"
            lineWidth={group.width}
            transparent
            opacity={0.55}
            depthWrite={false}
            toneMapped={false}
            blending={THREE.AdditiveBlending}
          />
        ) : null,
      )}
    </group>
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
    function createLayer() {
      return {
        points: [],
        fades: [],
      };
    }

    const primaryLines = createLayer();
    const accentLines = createLayer();
    const blueLines = createLayer();
    const diagonalLines = createLayer();

    const geometryParticles = [];
    const highlightParticles = [];

    const goldDust = [];
    const blueDust = [];

    const endDust = [];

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

    // LINE END FADE PARAMETERS

    const fadeLength = 0.16;

    function getFade(t) {
      const start = THREE.MathUtils.smoothstep(t, 0, fadeLength);

      const end = 1 - THREE.MathUtils.smoothstep(t, 1 - fadeLength, 1);

      return start * end;
    }

    // ADD LINE SEGMENT

    function addLine(layer, a, b, tA, tB) {
      layer.points.push([a.x, a.y, a.z], [b.x, b.y, b.z]);

      layer.fades.push(getFade(tA), getFade(tB));
    }

    // ORIGINAL RIBS AND CONNECTIONS

    ribs.forEach((rib, i) => {
      const lastIndex = rib.points.length - 1;

      rib.points.forEach((point, j) => {
        const nextPoint = rib.points[j + 1];
        const nextRib = ribs[i + 1];

        const t = j / lastIndex;

        const nextT = Math.min(j + 1, lastIndex) / lastIndex;

        // Longitudinal lines

        if (nextPoint) {
          if (i % 5 === 0) {
            addLine(accentLines, point, nextPoint, t, nextT);
          } else if (i % 3 === 0) {
            addLine(blueLines, point, nextPoint, t, nextT);
          } else {
            addLine(primaryLines, point, nextPoint, t, nextT);
          }
        }

        // Transverse lines

        if (nextRib && j % 5 === 0) {
          addLine(blueLines, point, nextRib.points[j], t, t);
        }

        // Diagonal connections

        if (nextRib && j % 8 === 0 && nextRib.points[j + 4]) {
          addLine(
            diagonalLines,
            point,
            nextRib.points[j + 4],
            t,
            (j + 4) / lastIndex,
          );
        }

        // Small geometry nodes

        if (j % 5 === 0 && getFade(t) > 0.2) {
          geometryParticles.push(point.x, point.y, point.z);
        }

        // Selected glowing nodes

        if (j % 15 === 0 && i % 3 === 0 && getFade(t) > 0.45) {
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

    // PARTICLES AT LINE ENDS

    ribs.forEach((rib, i) => {
      if (i % 2 !== 0) return;

      const first = rib.points[0];
      const second = rib.points[1];

      const last = rib.points[rib.points.length - 1];

      const beforeLast = rib.points[rib.points.length - 2];

      const endpoints = [
        {
          point: first,

          direction: first.clone().sub(second).normalize(),
        },
        {
          point: last,

          direction: last.clone().sub(beforeLast).normalize(),
        },
      ];

      endpoints.forEach(({ point, direction }) => {
        for (let j = 0; j < 8; j++) {
          const distance = random() * 1.8;

          const particle = point.clone().addScaledVector(direction, distance);

          particle.add(
            new THREE.Vector3(
              (random() - 0.5) * 0.65,
              (random() - 0.5) * 0.65,
              (random() - 0.5) * 0.65,
            ),
          );

          endDust.push(particle.x, particle.y, particle.z);
        }
      });
    });

    return {
      primaryLines,
      accentLines,
      blueLines,
      diagonalLines,

      geometryParticles: new Float32Array(geometryParticles),

      highlightParticles: new Float32Array(highlightParticles),

      goldDust: new Float32Array(goldDust),

      blueDust: new Float32Array(blueDust),

      endDust: new Float32Array(endDust),
    };
  }, [ribs]);

  return (
    <group>
      {/* GLOW HALO */}

      <LineLayer layer={data.accentLines} color="#52351A" width={3.5} />

      {/* GOLDEN LINES */}

      <LineLayer layer={data.primaryLines} color="#FFC875" width={1.1} />

      {/* THICKER ACCENT LINES */}

      <LineLayer layer={data.accentLines} color="#FFE0A0" width={1.65} />

      {/* BLUE SECONDARY LINES */}

      <LineLayer layer={data.blueLines} color="#547CB8" width={0.65} />

      {/* DIAGONAL CONNECTIONS */}

      <LineLayer layer={data.diagonalLines} color="#B48A50" width={0.6} />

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

      {/* GOLDEN BACKGROUND */}

      <ParticleLayer
        positions={data.goldDust}
        color="#B98C4E"
        size={0.055}
        texture={glowTexture}
      />

      {/* BLUE BACKGROUND */}

      <ParticleLayer
        positions={data.blueDust}
        color="#547CB8"
        size={0.065}
        texture={glowTexture}
      />

      {/* DISSOLVING LINE ENDS */}

      <ParticleLayer
        positions={data.endDust}
        color="#DDB36F"
        size={0.085}
        texture={glowTexture}
      />
    </group>
  );
}

export default PavilionGalaxyInitial;
