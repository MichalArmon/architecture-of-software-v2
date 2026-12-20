import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { intro } from "../../animation/portfolioTimeline.js";
import {
  nightSkyVertexShader,
  nightSkyFragmentShader,
} from "../../shaders/nightFrontShaders.js";

// השמיים בזמן המעבר מיום ללילה.
// לפני המעבר ואחריו מוצג צבע הרקע הרגיל, והרכיב הזה מוסתר

function NightSky({ introRef, colors }) {
  const mesh = useRef();

  const uniforms = useMemo(
    () => ({
      uProgress: { value: 0 },
      uSoftness: { value: intro.background.softness },
      uDayColor: { value: colors.start },
      uNightColor: { value: colors.end },
      uDuskColor: { value: new THREE.Color(intro.background.duskColor) },
    }),
    [colors],
  );

  useFrame(() => {
    if (!mesh.current) return;

    const progress = introRef.current.background;

    mesh.current.material.uniforms.uProgress.value = progress;
    mesh.current.visible = progress > 0 && progress < 1;
  }, -2);

  return (
    <mesh ref={mesh} visible={false} frustumCulled={false} renderOrder={-200}>
      <sphereGeometry args={[10, 48, 32]} />

      <shaderMaterial
        uniforms={uniforms}
        vertexShader={nightSkyVertexShader}
        fragmentShader={nightSkyFragmentShader}
        side={THREE.BackSide}
        depthTest={false}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

export { NightSky };
