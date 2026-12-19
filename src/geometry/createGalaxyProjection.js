import * as THREE from "three";
import preset from "../presets/pavilion-view.json" with { type: "json" };

// ===== createGalaxyProjection =====
function createGalaxyProjection() {
  // Galaxy center based on saved camera

  const center = new THREE.Vector3().fromArray(preset.camera.target);

  const orientation = new THREE.Quaternion().fromArray(
    preset.camera.quaternion,
  );

  function toWorld(x, y, z) {
    return new THREE.Vector3(x, y, z)
      .applyQuaternion(orientation)
      .add(center);
  }

  // Galaxy composition

  function galaxyPoint(u, v) {
    const angle = u * Math.PI * 2 * 0.96 + v * 0.6;

    const radius = 5.2 + v * 1.7 + Math.sin(angle * 2 + v * 2) * 0.55;

    const x = Math.cos(angle) * radius;

    const y = Math.sin(angle) * radius * 0.8 + Math.sin(angle * 2) * 0.5;

    const z = v * 1.7 + Math.sin(angle) * 1.2;

    const tilt = 0.55;

    return toWorld(
      x * Math.cos(tilt) - y * Math.sin(tilt),
      x * Math.sin(tilt) + y * Math.cos(tilt),
      z,
    );
  }
  return { toWorld, galaxyPoint };
}

export { createGalaxyProjection };
