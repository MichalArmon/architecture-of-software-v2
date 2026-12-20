import * as THREE from "three";
import preset from "../presets/pavilion-view.json" with { type: "json" };
import settings from "../presets/galaxy-settings.json" with { type: "json" };

// מיקום השמש הנראית בשמיים, ביחס למבט השמור.
// משמש את קרני האור ואת חזית הלילה שמתפשטת מהשמש

function getSunPosition() {
  const orientation = new THREE.Quaternion().fromArray(
    preset.camera.quaternion,
  );

  const center = new THREE.Vector3().fromArray(preset.camera.target);

  return new THREE.Vector3()
    .fromArray(settings.godRays.sourceOffset)
    .applyQuaternion(orientation)
    .add(center);
}

export { getSunPosition };
