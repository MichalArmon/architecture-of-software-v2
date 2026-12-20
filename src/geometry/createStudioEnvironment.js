import * as THREE from "three";

// סביבת אור קטנה, כמו סטודיו צילום, שמשתקפת רק בחומר של הצלעות.
// היא לא מופיעה במסך ולא משפיעה על הקרקע או על האנשים

function createStudioEnvironment(renderer) {
  const scene = new THREE.Scene();
  const meshes = [];

  function addPanel(geometry, color, brightness, position, side) {
    const material = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(brightness),
      side,
    });

    const mesh = new THREE.Mesh(geometry, material);

    mesh.position.set(...position);
    mesh.lookAt(0, 0, 0);

    meshes.push(mesh);
    scene.add(mesh);
  }

  // חלל אפור רך שמקיף את הכול

  addPanel(
    new THREE.SphereGeometry(20, 32, 16),
    "#aeb4bd",
    0.45,
    [0, 0, 0],
    THREE.BackSide,
  );

  // שמיים בהירים מלמעלה

  addPanel(
    new THREE.PlaneGeometry(22, 22),
    "#f4f7ff",
    2.2,
    [0, 14, 0],
    THREE.DoubleSide,
  );

  // אור חמים מהצד של השמש, ואור קריר וחלש מהצד הנגדי

  addPanel(
    new THREE.PlaneGeometry(12, 10),
    "#fff0dc",
    2.6,
    [8, 5, 11],
    THREE.DoubleSide,
  );

  addPanel(
    new THREE.PlaneGeometry(10, 8),
    "#dfe8f5",
    1.1,
    [-9, 4, -11],
    THREE.DoubleSide,
  );

  const generator = new THREE.PMREMGenerator(renderer);
  const target = generator.fromScene(scene, 0.04);

  // ניקוי: נשארת רק תמונת ההשתקפות

  generator.dispose();

  meshes.forEach((mesh) => {
    mesh.geometry.dispose();
    mesh.material.dispose();
  });

  return target;
}

export { createStudioEnvironment };
