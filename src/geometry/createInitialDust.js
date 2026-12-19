import * as THREE from "three";
import { settings } from "../animation/portfolioTimeline.js";

// ===== createInitialDust =====
function createInitialDust(ribs, random, gaussian, center, orientation) {
  const goldDust = [], blueDust = [], endDust = [];
  // ORGANIC BACKGROUND PARTICLES

  for (let i = 0; i < settings.initial.backgroundParticles; i++) {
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
  return { goldDust, blueDust, endDust };
}

export { createInitialDust };
