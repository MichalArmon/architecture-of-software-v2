import * as THREE from "three";
import { useMemo, useEffect } from "react";

function PavilionSurface({ ribs, color, opacity }) {
  const geometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();

    const vertices = [];
    const indices = [];

    const rows = ribs.length;
    const columns = ribs[0].points.length;

    // Create vertices

    ribs.forEach((rib) => {
      rib.points.forEach((point) => {
        vertices.push(point.x, point.y, point.z);
      });
    });

    // Create triangular faces

    for (let i = 0; i < rows - 1; i++) {
      for (let j = 0; j < columns - 1; j++) {
        const a = i * columns + j;
        const b = a + 1;
        const c = a + columns;
        const d = c + 1;

        indices.push(a, c, b);
        indices.push(b, c, d);
      }
    }

    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(vertices, 3),
    );

    geometry.setIndex(indices);
    geometry.computeVertexNormals();

    return geometry;
  }, [ribs]);

  // Release old geometry from memory

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  if (opacity <= 0) return null;

  return (
    <mesh geometry={geometry} castShadow={opacity >= 0.5} receiveShadow>
      <meshStandardMaterial
        color={color}
        side={THREE.DoubleSide}
        roughness={0.6}
        metalness={0}
        transparent={opacity < 1}
        opacity={opacity}
        depthWrite={opacity === 1}
      />
    </mesh>
  );
}

export default PavilionSurface;
