import * as THREE from "three";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

import PavilionGalaxyInitial from "./PavilionGalaxyInitial";
import PavilionGalaxyFinal from "./PavilionGalaxyFinal";

function PavilionGalaxy({ ribs }) {
  const initialGroup = useRef();
  const elapsed = useRef(0);

  const animation = useRef({
    morph: 0,
    opacity: 0,
  });

  const networkProgress = useRef(0);

  useFrame((_, delta) => {
    elapsed.current += delta;

    const time = elapsed.current;

    // Stage 1: Initial galaxy

    const fade = THREE.MathUtils.smoothstep(time, 1.5, 4);

    const initialOpacity = 1 - fade;

    // Stage 2: Final galaxy

    animation.current.opacity = fade;

    animation.current.morph = THREE.MathUtils.smoothstep(time, 2, 8);

    // Stage 3: Data network

    networkProgress.current = THREE.MathUtils.smoothstep(time, 8, 11);

    // Update initial galaxy materials

    if (initialGroup.current) {
      initialGroup.current.visible = initialOpacity > 0;

      initialGroup.current.traverse((object) => {
        if (object.material) {
          const baseOpacity = object.isPoints ? 0.8 : 0.55;

          object.material.opacity = baseOpacity * initialOpacity;
        }
      });
    }
  }, -2);

  return (
    <group>
      {/* Stage 1 - Original galaxy */}

      <group ref={initialGroup}>
        <PavilionGalaxyInitial ribs={ribs} />
      </group>

      {/* Stages 2 and 3 */}

      <PavilionGalaxyFinal
        ribs={ribs}
        animation={animation}
        networkProgress={networkProgress}
      />
    </group>
  );
}

export default PavilionGalaxy;
