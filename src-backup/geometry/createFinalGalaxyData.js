import * as THREE from "three";
import { settings } from "../animation/portfolioTimeline.js";
import { createGalaxyProjection } from "./createGalaxyProjection.js";
import { createGalaxyBuffers } from "./createGalaxyBuffers.js";

// ===== createFinalGalaxyData =====
// Smoothly taper both ends of a continuous curve.
// Smaller value = shorter fade near the ends.
const END_FADE = settings.final.endFade;

function endFade(t) {
  return (
    THREE.MathUtils.smoothstep(t, 0, END_FADE) *
    (1 - THREE.MathUtils.smoothstep(t, 1 - END_FADE, 1))
  );
}

function createFinalGalaxyData(ribs) {
  const random = THREE.MathUtils.seededRandom;

  random(42);

  const { gold, blue, white } = settings.final.colors;
  const { toWorld, galaxyPoint } = createGalaxyProjection();
  const { addNode, addLine, finish } = createGalaxyBuffers(random);
  // NODES BASED ON ORIGINAL PAVILION

  ribs.forEach((rib, i) => {
    const v = (i / (ribs.length - 1)) * 2 - 1;

    rib.points.forEach((point, j) => {
      const u = j / (rib.points.length - 1);

      const target = galaxyPoint(u, v);

      const color = random() > 0.3 ? gold : blue;

      // Small stars

      addNode(point, target, color, 1.5 + random() * 3);

      // Large glowing nodes

      if (j % 13 === 0 && i % 2 === 0) {
        addNode(
          point,
          target,
          random() > 0.3 ? gold : white,
          10 + random() * 18,
        );
      }

      // Longitudinal curves

      if (i % 4 === 0 && rib.points[j + 1]) {
        const nextU = (j + 1) / (rib.points.length - 1);

        addLine(
          point,
          rib.points[j + 1],
          target,
          galaxyPoint(nextU, v),
          color,
          endFade(u),
          endFade(nextU),
          i % 8 === 0 ? 3.2 : 2.2,
        );
      }

      // Cross connections

      if (j % 12 === 0 && ribs[i + 1]) {
        const nextV = ((i + 1) / (ribs.length - 1)) * 2 - 1;

        addLine(
          point,
          ribs[i + 1].points[j],
          target,
          galaxyPoint(u, nextV),
          blue,
          endFade(u),
          endFade(u),
          1.6,
        );
      }
    });
  });

  // FLOATING GALAXY PARTICLES

  for (let i = 0; i < settings.final.floatingParticles; i++) {
    const row = Math.floor(random() * ribs.length);

    const column = Math.floor(random() * ribs[row].points.length);

    const source = ribs[row].points[column].clone();

    source.add(
      new THREE.Vector3(
        (random() - 0.5) * 3,
        (random() - 0.5) * 3,
        (random() - 0.5) * 3,
      ),
    );

    const target = galaxyPoint(random(), random() * 2 - 1);

    target.add(
      new THREE.Vector3(
        (random() - 0.5) * 2,
        (random() - 0.5) * 2,
        (random() - 0.5) * 2,
      ),
    );

    addNode(
      source,
      target,
      random() > 0.5 ? gold : blue,

      random() > 0.96 ? 8 + random() * 14 : 1 + random() * 2,
    );
  }

  // DECORATIVE ORBITAL CURVES

  for (let i = 0; i < settings.final.orbitalCurves; i++) {
    const rib = ribs[Math.floor(random() * ribs.length)];

    const radius = 6.5 + i * 0.25;

    function orbit(t) {
      const angle = t * Math.PI * 1.65 + i * 1.2;

      return toWorld(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius * 0.8,
        Math.sin(angle + i) * 2,
      );
    }

    for (let j = 0; j < 100; j++) {
      addLine(
        rib.points[j],
        rib.points[j + 1],
        orbit(j / 100),
        orbit((j + 1) / 100),
        i % 2 === 0 ? gold : blue,
        endFade(j / 100),
        endFade((j + 1) / 100),
        i % 2 === 0 ? 2.8 : 1.8,
      );
    }
  }
  return finish();
}

export { createFinalGalaxyData };
