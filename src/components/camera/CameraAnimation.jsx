import * as THREE from "three";
import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";

import preset from "../../presets/pavilion-view.json" with { type: "json" };
import { settings, times } from "../../animation/portfolioTimeline.js";

// מבט אחד: איפה המצלמה עומדת, ולאן היא מסתכלת

function createView({ position, target }) {
  return {
    position: new THREE.Vector3().fromArray(position),
    target: new THREE.Vector3().fromArray(target),
  };
}

// התנועות לפי הסדר. כל אחת מתחילה במבט שבו הקודמת הסתיימה,
// ולכן המצלמה לעולם לא מתנדנדת הלוך וחזור בתוך אותו קטע

function createMoves() {
  const { opening, lines } = settings.cameraViews;

  const inside = createView(opening);
  const saved = createView(preset.camera);
  const above = createView(lines);

  return [
    { from: inside, to: saved, range: times.opening },
    { from: saved, to: above, range: times.linesCamera, orbit: true },
    { from: above, to: saved, range: times.networkCamera, orbit: true },
  ];
}

const offset = new THREE.Vector3();
const start = new THREE.Spherical();
const end = new THREE.Spherical();

// תנועה במסלול מעגלי סביב המבנה, ולא בקו ישר דרכו

function orbitBetween(position, target, { from, to }, progress) {
  const { lerp, euclideanModulo } = THREE.MathUtils;

  start.setFromVector3(offset.subVectors(from.position, from.target));
  end.setFromVector3(offset.subVectors(to.position, to.target));

  // הסיבוב הקצר מבין שני הכיוונים

  const turn =
    euclideanModulo(end.theta - start.theta + Math.PI, Math.PI * 2) - Math.PI;

  start.radius = lerp(start.radius, end.radius, progress);
  start.phi = lerp(start.phi, end.phi, progress);
  start.theta += turn * progress;

  position.setFromSpherical(start).add(target);
}

export function CameraAnimation({ clockRef, galaxyOnly }) {
  const moves = useMemo(createMoves, []);

  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ camera }) => {
    // הגלקסיה לבדה מוצגת מהמבט השמור

    const time = galaxyOnly ? Infinity : clockRef.current;

    // התנועה האחרונה שכבר התחילה

    const move = moves.findLast(({ range }) => time >= range[0]) ?? moves[0];

    // smootherstep מתחיל ומסיים לאט, כמו תנועת מצלמה בקולנוע

    const progress = THREE.MathUtils.smootherstep(time, ...move.range);

    target.lerpVectors(move.from.target, move.to.target, progress);

    if (move.orbit) {
      orbitBetween(camera.position, target, move, progress);
    } else {
      camera.position.lerpVectors(
        move.from.position,
        move.to.position,
        progress,
      );
    }

    camera.lookAt(target);
  }, -2);

  return null;
}
