import * as THREE from "three";

// סרט זהוב שמתקפל באמצע, בשטח ציור של 1000 על 520.
// שלושה קווי מתאר נקבעים לפי נקודות, והקווים הדקים נמתחים ביניהם

const width = 1000;
const height = 520;

// הקצה העליון, קו הקיפול, והקצה התחתון: [x, y]

const top = [[-20, 85], [110, 125], [230, 270], [330, 385], [470, 440], [640, 445], [800, 462], [1000, 495]];
const fold = [[-20, 405], [100, 335], [205, 305], [290, 350], [390, 415], [520, 447], [700, 460], [1000, 497]];
const bottom = [[-20, 430], [100, 450], [230, 492], [360, 515], [520, 512], [700, 495], [1000, 500]];

const toCurve = (points) =>
  new THREE.SplineCurve(points.map(([x, y]) => new THREE.Vector2(x, y)));

const format = ({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`;

const toOutline = (curve) => `M${curve.getPoints(120).map(format).join("L")}`;

// קווים דקים בין שני קווי מתאר. shift: כמה כל קו נוטה הצידה, bend: כמה הוא מתקמר

function createThreads(from, to, count, shift, bend) {
  return Array.from({ length: count }, (_, index) => {
    const t = index / (count - 1);

    const start = from.getPoint(t);
    const end = to.getPoint(THREE.MathUtils.clamp(t + shift, 0, 1));

    const middle = start.clone().lerp(end, 0.5);

    middle.x += (end.y - start.y) * bend;
    middle.y -= (end.x - start.x) * bend;

    return `M${format(start)}Q${format(middle)} ${format(end)}`;
  });
}

function createGoldWave() {
  const [topCurve, foldCurve, bottomCurve] = [top, fold, bottom].map(toCurve);

  return {
    viewBox: `0 0 ${width} ${height}`,
    outlines: [topCurve, foldCurve, bottomCurve].map(toOutline),
    threads: [
      ...createThreads(topCurve, foldCurve, 60, -0.2, 0.18),
      ...createThreads(topCurve, foldCurve, 44, 0.06, 0.12),
      ...createThreads(foldCurve, bottomCurve, 64, 0.08, 0.14),
    ],
  };
}

export { createGoldWave };
