import * as THREE from "three";
import { settings } from "../animation/portfolioTimeline.js";
import { createGalaxyProjection } from "./createGalaxyProjection.js";

// קו אחד לכל צלע, שמלווה את כל הסיפור. לכל נקודה שלושה מיקומים:
// line = על הרצפה ובצלע, galaxy = בגלקסיה, network = על חיבור בין נודים

const { floorLength, floorSegments, colors } = settings.storyLines;

// קטע הרצפה: מתחיל בבסיס הצלע ומתרחק לאורך הגריד

function createFloorPoints(base, direction) {
  return Array.from({ length: floorSegments }, (_, i) => {
    // המקטעים קצרים ליד הצלע ומתארכים ככל שמתרחקים

    const t = ((i + 1) / floorSegments) ** 2;

    return {
      point: new THREE.Vector3(base.x + direction * t * floorLength, 0, base.z),
      fade: (1 - t) ** 2,
    };
  });
}

// פריסת נקודות הצלע על מסלול של נודים, כך שכל פינה נופלת בדיוק על נוד

function getTrailPoint(trail, index, lastIndex) {
  const steps = trail.length - 1;
  const step = Math.min(Math.floor((index / lastIndex) * steps), steps - 1);

  const from = Math.round((step * lastIndex) / steps);
  const to = Math.round(((step + 1) * lastIndex) / steps);

  const t = THREE.MathUtils.clamp((index - from) / (to - from), 0, 1);

  return trail[step].clone().lerp(trail[step + 1], t);
}

function createStoryLines(ribs, trails) {
  const { galaxyPoint } = createGalaxyProjection();

  const data = {
    lineStart: [], lineEnd: [],
    galaxyStart: [], galaxyEnd: [],
    networkStart: [], networkEnd: [],
    color: [], fade: [], order: [],
  };

  ribs.forEach((rib, i) => {
    const v = (i / (ribs.length - 1)) * 2 - 1;
    const last = rib.points.length - 1;

    const middle = rib.points.map((point, j) => ({
      point,
      fade: 1,
      galaxy: galaxyPoint(j / last, v),
      network: getTrailPoint(trails[i], j, last),
    }));

    // קטעי הרצפה נאספים אל קצה הצלע כשהיא מתחילה לנוע

    const attach = (points, end) =>
      points.map((p) => ({ ...p, galaxy: end.galaxy, network: end.network }));

    const before = attach(createFloorPoints(rib.points[0], -1), middle[0]);
    const after = attach(createFloorPoints(rib.points[last], 1), middle[last]);

    const path = [...before.reverse(), ...middle, ...after];

    const color = new THREE.Color(
      i % 5 === 0 ? colors.accent : i % 3 === 0 ? colors.blue : colors.main,
    ).convertLinearToSRGB();

    for (let j = 0; j < path.length - 1; j++) {
      const a = path[j];
      const b = path[j + 1];

      data.lineStart.push(...a.point);
      data.lineEnd.push(...b.point);
      data.galaxyStart.push(...a.galaxy);
      data.galaxyEnd.push(...b.galaxy);
      data.networkStart.push(...a.network);
      data.networkEnd.push(...b.network);
      data.color.push(...color);
      data.fade.push(a.fade, b.fade);

      // תור הצלע, כדי שהקווים יתחברו לרשת בזה אחר זה

      data.order.push(i / (ribs.length - 1));
    }
  });

  return Object.fromEntries(
    Object.entries(data).map(([name, list]) => [name, new Float32Array(list)]),
  );
}

export { createStoryLines };
