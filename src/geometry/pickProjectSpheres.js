import * as THREE from "three";
import preset from "../presets/pavilion-view.json" with { type: "json" };

// בוחר כדור אחד ברשת לכל פרויקט, כך שהשמות לא יעלו זה על זה.
// הבדיקה נעשית לפי המקום של הכדורים על המסך, ולכן היא מתאימה גם לטלפון

// המקום ששם אחד תופס, בפיקסלים

const labelWidth = 190;
const labelHeight = 46;

function pickProjectSpheres(sphereTargets, count, { width, height }) {
  const camera = new THREE.PerspectiveCamera(
    preset.camera.fov,
    width / height,
    preset.camera.near,
    preset.camera.far,
  );

  camera.position.fromArray(preset.camera.position);
  camera.quaternion.fromArray(preset.camera.quaternion);
  camera.updateMatrixWorld();

  const candidates = [];

  for (let i = 0; i < sphereTargets.length; i += 3) {
    const position = new THREE.Vector3().fromArray(sphereTargets, i);
    const screen = position.clone().project(camera);

    const x = ((screen.x + 1) / 2) * width;
    const y = ((1 - screen.y) / 2) * height;

    // רק כדורים שיש מימינם מקום לשם

    if (x > 24 && x < width - labelWidth + 40) {
      candidates.push({ position: position.toArray(), sphere: i / 3, x, y });
    }
  }

  // בכל פעם נבחר הכדור הרחוק ביותר מאלה שכבר נבחרו

  const getGap = (a, b) =>
    Math.hypot((a.x - b.x) / labelWidth, (a.y - b.y) / labelHeight);

  candidates.sort((a, b) => a.y - b.y);

  const picked = candidates.splice(0, 1);

  while (picked.length < count && candidates.length > 0) {
    const gaps = candidates.map((candidate) =>
      Math.min(...picked.map((other) => getGap(candidate, other))),
    );

    picked.push(...candidates.splice(gaps.indexOf(Math.max(...gaps)), 1));
  }

  // מלמעלה למטה, כדי שהסדר יהיה כמו ברשימת הפרויקטים.
  // sphere הוא מספר הכדור ברשת, כדי שאפשר יהיה להגדיל אותו

  return picked
    .sort((a, b) => a.y - b.y)
    .map(({ position, sphere }) => ({ position, sphere }));
}

export { pickProjectSpheres };
