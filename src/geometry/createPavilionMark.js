import * as THREE from "three";
import preset from "../presets/pavilion-view.json" with { type: "json" };
import { createPavilionRibs } from "./createPavilionRibs.js";

// הפביליון כציור שטוח: אותן צלעות של המודל, כפי שהמצלמה השמורה רואה אותן.
// מוחזרים קווים ל-SVG, ו-viewBox שעוטף אותם בדיוק

function createPavilionMark(margin) {
  const { position, quaternion, fov } = preset.camera;

  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 1000);

  camera.position.fromArray(position);
  camera.quaternion.fromArray(quaternion);
  camera.updateMatrixWorld();

  const bounds = new THREE.Box2();

  const lines = createPavilionRibs(preset).map(({ points }) =>
    points
      .map((point) => {
        const { x, y } = point.clone().project(camera);
        const flat = new THREE.Vector2(x * 500, -y * 500);

        bounds.expandByPoint(flat);

        return `${flat.x.toFixed(1)},${flat.y.toFixed(1)}`;
      })
      .join(" "),
  );

  bounds.expandByScalar(margin);

  const size = bounds.getSize(new THREE.Vector2());

  return {
    lines,
    viewBox: `${bounds.min.x} ${bounds.min.y} ${size.x} ${size.y}`,
  };
}

export { createPavilionMark };
