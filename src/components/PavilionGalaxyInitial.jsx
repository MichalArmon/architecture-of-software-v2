import * as THREE from "three";
import { useMemo } from "react";

function PavilionGalaxy({ ribs }) {
  const { lines, colors, particles } = useMemo(() => {
    const lines = [];
    const colors = [];
    const particles = [];

    const gold = new THREE.Color("#FFC875");
    const blue = new THREE.Color("#547CB8");

    // Seeded random

    const random = THREE.MathUtils.seededRandom;

    random(42);

    // Create connections

    function addLine(a, b, color) {
      lines.push(a.x, a.y, a.z);
      lines.push(b.x, b.y, b.z);

      colors.push(color.r, color.g, color.b);
      colors.push(color.r, color.g, color.b);
    }

    // Original ribs and network connections

    ribs.forEach((rib, i) => {
      rib.points.forEach((point, j) => {
        const nextPoint = rib.points[j + 1];
        const nextRib = ribs[i + 1];

        // Longitudinal lines

        if (nextPoint) {
          addLine(point, nextPoint, i % 3 === 0 ? blue : gold);
        }

        // Transverse lines

        if (nextRib && j % 5 === 0) {
          addLine(point, nextRib.points[j], blue);
        }

        // Diagonal connections

        if (nextRib && j % 8 === 0 && nextRib.points[j + 4]) {
          addLine(point, nextRib.points[j + 4], gold);
        }

        // Points on the geometry

        if (j % 5 === 0) {
          particles.push(point.x, point.y, point.z);
        }
      });
    });

    // Floating particles

    for (let i = 0; i < 800; i++) {
      const rib = ribs[Math.floor(random() * ribs.length)];

      const point = rib.points[Math.floor(random() * rib.points.length)];

      particles.push(
        point.x + (random() - 0.5) * 6,
        point.y + (random() - 0.5) * 6,
        point.z + (random() - 0.5) * 6,
      );
    }

    return {
      lines: new Float32Array(lines),
      colors: new Float32Array(colors),
      particles: new Float32Array(particles),
    };
  }, [ribs]);

  return (
    <group>
      {/* Network lines */}

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />

          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>

        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.55}
          depthWrite={false}
          toneMapped={false}
        />
      </lineSegments>

      {/* Particles */}

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>

        <pointsMaterial
          color="#FFC875"
          size={0.055}
          sizeAttenuation
          transparent
          opacity={0.8}
          depthWrite={false}
          toneMapped={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

export default PavilionGalaxy;
