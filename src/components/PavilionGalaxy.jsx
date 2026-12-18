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

  useFrame((_, delta) => {
    elapsed.current += delta;

    const time = elapsed.current;

    // Hide the initial galaxy gradually

    const fade = THREE.MathUtils.smoothstep(time, 1.5, 4);

    const initialOpacity = 1 - fade;

    // Show the new galaxy gradually

    animation.current.opacity = fade;

    // Transform into the new galaxy

    animation.current.morph = THREE.MathUtils.smoothstep(time, 2, 8);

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
  });

  return (
    <group>
      {/* Original galaxy */}

      <group ref={initialGroup}>
        <PavilionGalaxyInitial ribs={ribs} />
      </group>

      {/* Final galaxy */}

      <PavilionGalaxyFinal ribs={ribs} animation={animation} />
    </group>
  );
}

export default PavilionGalaxy;
