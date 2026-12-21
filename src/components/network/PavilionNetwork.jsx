import * as THREE from "three";
import preset from "../../presets/pavilion-view.json" with { type: "json" };
import { useThree, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import { settings } from "../../animation/portfolioTimeline.js";
import {
  NetworkBackground,
  NetworkSpheres,
} from "./NetworkStructure.jsx";
import { NetworkBokeh, NetworkParticles } from "./NetworkAtmosphere.jsx";

const spheres = settings.network.spheres;

// ===== PavilionNetwork =====
function PavilionNetwork({ data, progress, clockRef, lift }) {
  const camera = useThree((state) => state.camera);

  const particleMaterial = useRef();
  const bokehMaterial = useRef();
  const backgroundMaterial = useRef();

  const spheresRef = useRef();
  const sphereMaterial = useRef();

  const dummy = useMemo(() => new THREE.Object3D(), []);

  const tint = useMemo(() => new THREE.Color(), []);

  const uniforms = useMemo(
    () => ({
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

  // CAMERA POSITIONS

  const cameraStart = useMemo(
    () => new THREE.Vector3().fromArray(preset.camera.position),
    [],
  );

  const cameraTarget = useMemo(
    () => new THREE.Vector3().fromArray(preset.camera.target),
    [],
  );

  const cameraEnd = useMemo(() => {
    return cameraStart.clone().lerp(cameraTarget, settings.network.cameraMove);
  }, [cameraStart, cameraTarget]);

  // UPDATE ANIMATION

  useFrame(() => {
    const p = THREE.MathUtils.clamp(progress.current ?? 0, 0, 1);
    const t = clockRef.current;

    const materials = [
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

        // הכוכב שהעכבר עליו יוצא אל המבקר (useSphereLift), גדל, פועם ומתבהר

        const { sphere, amount } = lift.state.current;
        const hover = i === sphere ? amount : 0;

        if (hover > 0) dummy.position.add(lift.offset);

        const size = data.sphereSizes[i];
        const pulse = 1 + 0.08 * hover * Math.sin(t * 5);
        const radius = THREE.MathUtils.lerp(size, Math.max(size, spheres.hoverRadius), hover);

        dummy.scale.setScalar(radius * pulse * sphereProgress);
        dummy.updateMatrix();
        spheresRef.current.setMatrixAt(i, dummy.matrix);

        tint.setScalar(THREE.MathUtils.lerp(1, spheres.hoverBrightness, hover));
        spheresRef.current.setColorAt(i, tint);
      }

      spheresRef.current.instanceMatrix.needsUpdate = true;
      if (spheresRef.current.instanceColor) {
        spheresRef.current.instanceColor.needsUpdate = true;
      }
    }
  });

  return (
    <group>
      <NetworkBackground
        uniforms={uniforms}
        backgroundMaterial={backgroundMaterial}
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
