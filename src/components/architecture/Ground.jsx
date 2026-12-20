import * as THREE from "three";
import { useRef, useMemo, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import { settings, intro } from "../../animation/portfolioTimeline.js";
import { createGroundGrid } from "../../geometry/createGroundGrid.js";
import { addGroundGrid } from "../../shaders/groundGridShader.js";
import { goldWave, getWave, getWaveBounds } from "../../animation/goldWave.js";

function Ground({ ribs, introRef, fadeRef, colors }) {
  const mesh = useRef();

  const style = settings.groundGrid;
  const material = settings.architectureMaterials.ground;

  // ===== Grid geometry =====

  const grid = useMemo(
    () => createGroundGrid(ribs, style.crossSpacing),
    [ribs, style.crossSpacing],
  );

  // ===== Shader uniforms =====

  const waveBounds = useMemo(() => getWaveBounds(ribs), [ribs]);

  const uniforms = useMemo(
    () => ({
      uGridProgress: { value: 0 },

      // הלילה שעובר על הקרקע יחד עם השמיים

      uNight: { value: 0 },
      uNightSoftness: { value: intro.background.softness },
      uNightTint: { value: new THREE.Color(intro.background.groundTint) },

      // גל הזהב המשותף לגריד ולקווי הפסל

      uWave: { value: 0 },
      uWaveWidth: { value: goldWave.width },
      uWaveBounds: {
        value: new THREE.Vector2(waveBounds.min, waveBounds.max),
      },
      uGoldColor: { value: new THREE.Color(goldWave.color) },
      uBackgroundColor: { value: colors.end },

      uGridOrigin: { value: grid.origin },
      uGridPitch: { value: grid.pitch },
      uGridRange: { value: grid.range },
      uGridShift: { value: grid.shift },

      uLineWidth: { value: style.lineWidth },

      uGridColor: { value: new THREE.Color(style.color) },
      uSettledColor: { value: new THREE.Color(style.settledColor) },
      uGridOpacity: { value: style.opacity },
      uFadeDistance: { value: new THREE.Vector2(...style.fadeDistance) },

      // היעלמות הגריד כשהקווים עוזבים את הרצפה

      uFade: { value: 0 },
    }),
    [grid, style, waveBounds, colors],
  );

  // ===== Material transformation =====

  const modifyShader = useCallback(
    (shader) => addGroundGrid(shader, uniforms),
    [uniforms],
  );

  // ===== Animation =====

  useFrame(() => {
    const s = introRef.current;

    // הקרקע והצלעות משתמשות באותה התקדמות

    uniforms.uGridProgress.value = s.shrink;
    uniforms.uNight.value = s.background;

    // גל הזהב עובר בגריד יחד עם הקווים, ומשאיר אחריו גריד כחול ושקט

    uniforms.uWave.value = getWave(s.color);
    uniforms.uFade.value = fadeRef.current;

    if (!mesh.current) return;

    mesh.current.visible = fadeRef.current < 1;

    // התאמה לגובה נקודות הבסיס של הצלעות

    mesh.current.position.y = THREE.MathUtils.lerp(-0.05, 0, s.shrink);
  }, -2);

  return (
    <mesh
      ref={mesh}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -0.05, 0]}
      receiveShadow
    >
      <planeGeometry args={[style.size, style.size]} />

      <meshStandardMaterial
        color={material.color}
        roughness={material.roughness}
        metalness={material.metalness}
        onBeforeCompile={modifyShader}
      />
    </mesh>
  );
}

export { Ground };
