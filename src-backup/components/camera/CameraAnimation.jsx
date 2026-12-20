import * as THREE from "three";
import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";

import preset from "../../presets/pavilion-view.json" with { type: "json" };
import settings from "../../presets/galaxy-settings.json" with { type: "json" };
import { introEnd } from "../../animation/portfolioTimeline.js";

export function CameraAnimation({ clockRef, networkProgress, galaxyOnly }) {
  // הגדרות תנועת המצלמה הראשונה

  const config = settings.cameraAnimation;

  // הגדרות תנועת המצלמה בזמן הגריד

  const gridConfig = settings.gridCameraAnimation;

  // מיקום המצלמה השמור

  const startPosition = useMemo(
    () => new THREE.Vector3().fromArray(preset.camera.position),
    [],
  );

  // מרכז הסיבוב

  const target = useMemo(
    () => new THREE.Vector3().fromArray(preset.camera.target),
    [],
  );

  // זווית המצלמה השמורה

  const startQuaternion = useMemo(
    () => new THREE.Quaternion().fromArray(preset.camera.quaternion),
    [],
  );

  // המרחק והכיוון ביחס למרכז הסיבוב

  const offset = useMemo(
    () => startPosition.clone().sub(target),
    [startPosition, target],
  );

  const axis = useMemo(() => new THREE.Vector3(0, 1, 0), []);

  const rotation = useMemo(() => new THREE.Quaternion(), []);

  // ===== Camera animation =====

  useFrame(({ camera }) => {
    const time = clockRef.current;

    // ===== Stage 1 - Architecture =====

    const progress = THREE.MathUtils.smoothstep(
      time,
      config.startTime,
      config.endTime,
    );

    const amount = config.enabled && !galaxyOnly ? 1 - progress : 0;

    // ===== Stage 2 - Grid =====

    let gridAmount = 0;

    if (gridConfig?.enabled && !galaxyOnly) {
      // תנועה הדרגתית בזמן המבט הקווי

      const enter = THREE.MathUtils.smoothstep(
        time,
        gridConfig.startTime,
        gridConfig.endTime,
      );

      // חזרה למבט השמור לפני תחילת הגלקסיה

      const exit = THREE.MathUtils.smoothstep(
        time,
        gridConfig.endTime,
        Math.max(gridConfig.endTime + 0.001, introEnd),
      );

      gridAmount = enter * (1 - exit);
    }

    // ===== Camera rotation =====

    const initialAngle = THREE.MathUtils.degToRad(config.angleDegrees) * amount;

    const gridAngle =
      THREE.MathUtils.degToRad(gridConfig?.angleDegrees ?? 0) * gridAmount;

    const angle = initialAngle + gridAngle;

    rotation.setFromAxisAngle(axis, angle);

    // מיקום המצלמה

    camera.position.copy(offset).applyQuaternion(rotation).add(target);

    // זווית המצלמה

    camera.quaternion.copy(rotation).multiply(startQuaternion);

    // ===== Camera zoom =====

    const initialZoom = THREE.MathUtils.lerp(1, config.startZoomFactor, amount);

    const gridZoom = THREE.MathUtils.lerp(
      1,
      gridConfig?.zoomFactor ?? 1,
      gridAmount,
    );

    camera.zoom = preset.camera.zoom * initialZoom * gridZoom;

    camera.updateProjectionMatrix();

    // ===== Stage 3 - Network =====

    const networkZoom = THREE.MathUtils.smoothstep(
      networkProgress.current,
      0.65,
      1,
    );

    camera.position.lerp(target, networkZoom * settings.network.cameraMove);
  }, -2);

  return null;
}
