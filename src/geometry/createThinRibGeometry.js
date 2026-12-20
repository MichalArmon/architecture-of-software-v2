import * as THREE from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";

// ===== Architecture: the original extruded ribs, narrowing toward their axes =====
// The exact original geometry is retained at morph = 0. Mesh cross-sections
// shrink toward their sampled centerline; no new longitudinal line geometry
// is made for the transition.
function createThinRibGeometry(rib, segments) {
  const [shape, options] = rib.geometryArgs;

  // אותו קו בדיוק, מחולק ליותר קטעים

  const path = options.extrudePath;
  path.arcLengthDivisions = segments * 4;
  path.updateArcLengths();

  const extruded = new THREE.ExtrudeGeometry(shape, {
    ...options,
    steps: segments,
  });

  // הצללה רציפה לאורך הצלע. פינות חדות מ-40 מעלות נשארות חדות

  const g = toCreasedNormals(extruded, THREE.MathUtils.degToRad(40));

  const centerline = path.getSpacedPoints(segments);
  const p = g.attributes.position;
  const target = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    let distance = Infinity,
      center = centerline[0];
    for (const c of centerline) {
      const d = (c.x - x) ** 2 + (c.y - y) ** 2 + (c.z - z) ** 2;
      if (d < distance) {
        distance = d;
        center = c;
      }
    }
    // Keep a tiny thickness at the end, avoiding zero-area triangles.
    target[i * 3] = center.x + (x - center.x) * 0.04;
    target[i * 3 + 1] = center.y + (y - center.y) * 0.04;
    target[i * 3 + 2] = center.z + (z - center.z) * 0.04;
  }
  g.morphAttributes.position = [new THREE.BufferAttribute(target, 3)];
  return g;
}

export { createThinRibGeometry };
