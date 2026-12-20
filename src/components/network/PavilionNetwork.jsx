import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import {
  NetworkBackground,
  NetworkLines,
  NetworkSpheres,
} from "./NetworkStructure.jsx";
import { NetworkBokeh, NetworkParticles } from "./NetworkAtmosphere.jsx";

// ===== PavilionNetwork =====
function PavilionNetwork({ data, progress, clockRef }) {
  const lineMaterial = useRef();
  const particleMaterial = useRef();
  const bokehMaterial = useRef();
  const backgroundMaterial = useRef();

  const spheresRef = useRef();
  const sphereMaterial = useRef();

  const dummy = useMemo(() => new THREE.Object3D(), []);

  const uniforms = useMemo(
    () => ({
      line: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
      },
      particle: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
      },
      bokeh: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
      },
      background: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
      },
    }),
    [],
  );

  // UPDATE ANIMATION

  useFrame(() => {
    const p = THREE.MathUtils.clamp(progress.current ?? 0, 0, 1);
    const t = clockRef.current;

    const materials = [
      lineMaterial.current,
      particleMaterial.current,
      bokehMaterial.current,
      backgroundMaterial.current,
    ];

    materials.forEach((material) => {
      if (!material) return;
      material.uniforms.uProgress.value = p;
      material.uniforms.uTime.value = t;
    });

    // Animate golden spheres

    const sphereProgress = THREE.MathUtils.smoothstep(p, 0.75, 1);

    if (sphereMaterial.current) {
      sphereMaterial.current.opacity = sphereProgress;
    }

    if (spheresRef.current) {
      spheresRef.current.visible = sphereProgress > 0;

      for (let i = 0; i < data.sphereSizes.length; i++) {
        const index = i * 3;

        dummy.position.set(
          THREE.MathUtils.lerp(
            data.spherePositions[index],
            data.sphereTargets[index],
            p,
          ),
          THREE.MathUtils.lerp(
            data.spherePositions[index + 1],
            data.sphereTargets[index + 1],
            p,
          ),
          THREE.MathUtils.lerp(
            data.spherePositions[index + 2],
            data.sphereTargets[index + 2],
            p,
          ),
        );

        dummy.scale.setScalar(data.sphereSizes[i] * sphereProgress);
        dummy.updateMatrix();
        spheresRef.current.setMatrixAt(i, dummy.matrix);
      }

      spheresRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      <NetworkBackground
        uniforms={uniforms}
        backgroundMaterial={backgroundMaterial}
      />
      <NetworkLines
        data={data}
        uniforms={uniforms}
        lineMaterial={lineMaterial}
      />
      <NetworkSpheres
        data={data}
        spheresRef={spheresRef}
        sphereMaterial={sphereMaterial}
      />
      <NetworkBokeh
        data={data}
        uniforms={uniforms}
        bokehMaterial={bokehMaterial}
      />
      <NetworkParticles
        data={data}
        uniforms={uniforms}
        particleMaterial={particleMaterial}
      />
    </group>
  );
}

export { PavilionNetwork };
