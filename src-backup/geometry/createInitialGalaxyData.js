import * as THREE from "three";
import preset from "../presets/pavilion-view.json" with { type: "json" };
import { settings } from "../animation/portfolioTimeline.js";
import { createInitialDust } from "./createInitialDust.js";

// ===== createInitialGalaxyData =====
function createInitialGalaxyData(ribs) {
  function createLayer() {
    return {
      points: [],
      fades: [],
    };
  }

  const primaryLines = createLayer();
  const accentLines = createLayer();
  const blueLines = createLayer();
  const transverseLines = createLayer();
  const diagonalLines = createLayer();

  const geometryParticles = [];
  const highlightParticles = [];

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

  const fadeLength = settings.initial.endFade;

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
        addLine(transverseLines, point, nextRib.points[j], t, t);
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

  const { goldDust, blueDust, endDust } = createInitialDust(ribs, random, gaussian, center, orientation);
  return {
    primaryLines,
    accentLines,
    blueLines,
    transverseLines,
    diagonalLines,

    geometryParticles: new Float32Array(geometryParticles),

    highlightParticles: new Float32Array(highlightParticles),

    goldDust: new Float32Array(goldDust),

    blueDust: new Float32Array(blueDust),

    endDust: new Float32Array(endDust),
  };
}

export { createInitialGalaxyData };
