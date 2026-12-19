import * as THREE from "three";

// ===== createPavilionRibs =====
function createPavilionRibs(preset) {
  const { ribCount, spacing, twist, ribWidth, ribDepth } =
    preset.pavilion;

  const { p0, p1, p2, p3, p4 } = preset.controlPoints;
  const points = [p0, p1, p2, p3, p4].map(
    (p) => new THREE.Vector3(p.x, p.y, p.z),
  );

  const curve = new THREE.CatmullRomCurve3(points);
  const curvePoints = curve.getPoints(100);

  // Rectangular section

  const shape = new THREE.Shape();

  shape.moveTo(-ribWidth / 2, -ribDepth / 2);
  shape.lineTo(ribWidth / 2, -ribDepth / 2);
  shape.lineTo(ribWidth / 2, ribDepth / 2);
  shape.lineTo(-ribWidth / 2, ribDepth / 2);
  shape.closePath();

  // Generate ribs

  return Array.from({ length: ribCount }, (_, i) => {
    const offset = (i - (ribCount - 1) / 2) * spacing;

    const ribPoints = curvePoints.map((point, j) => {
      const t = j / (curvePoints.length - 1);

      const angle =
        Math.sin(t * Math.PI * 2) * THREE.MathUtils.degToRad(twist);

      return new THREE.Vector3(
        point.x,
        point.y + offset * Math.sin(angle),
        point.z + offset * Math.cos(angle),
      );
    });

    const ribCurve = new THREE.CatmullRomCurve3(ribPoints);

    return {
      id: i,
      points: ribPoints,
      geometryArgs: [
        shape,
        {
          steps: 100,
          bevelEnabled: false,
          extrudePath: ribCurve,
        },
      ],
    };
  });
}

export { createPavilionRibs };
