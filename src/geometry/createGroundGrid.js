import * as THREE from "three";

// מחשב איפה עוברים קווי הגריד, לפי נקודות הבסיס של הצלעות.
// origin = נקודת ההתחלה, pitch = המרווח בין הקווים בכל כיוון

function createGroundGrid(ribs, crossSpacing) {
  const starts = ribs.map((rib) => rib.points[0]);

  const ends = ribs.map((rib) => rib.points[rib.points.length - 1]);

  const zValues = starts.map((point) => point.z).sort((a, b) => a - b);

  // המרווח האמיתי בין הצלעות

  const spacingZ =
    zValues.length > 1
      ? (zValues[zValues.length - 1] - zValues[0]) / (zValues.length - 1)
      : 1;

  const minX = Math.min(...starts.map((p) => p.x), ...ends.map((p) => p.x));

  const maxX = Math.max(...starts.map((p) => p.x), ...ends.map((p) => p.x));

  // חלוקה שמתאימה לאורך הפביליון

  const divisions = Math.max(
    1,
    Math.round((maxX - minX) / crossSpacing),
  );

  const spacingX = (maxX - minX) / divisions;

  // קצות הצלעות בצד השני נופלים קצת ליד קווי הגריד.
  // shift = כמה הגריד צריך לזוז שם כדי לפגוש אותם בדיוק

  const gap = (ends[0].z - starts[0].z) / spacingZ;
  const shift = (gap - Math.round(gap)) * spacingZ;

  return {
    range: new THREE.Vector2(minX, maxX),
    shift,
    origin: new THREE.Vector2(minX, zValues[0]),
    pitch: new THREE.Vector2(
      Math.max(spacingX, 0.001),
      Math.max(spacingZ, 0.001),
    ),
  };
}

export { createGroundGrid };
