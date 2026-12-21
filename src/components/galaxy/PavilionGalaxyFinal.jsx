import * as THREE from "three";
import { useRef, useMemo } from "react";
import { createFinalGalaxyData } from "../../geometry/createFinalGalaxyData.js";
import { createNetworkData } from "../../geometry/createNetworkData.js";
import { useFrame } from "@react-three/fiber";
import { GalaxyCurves } from "./GalaxyCurves.jsx";
import { StoryLines } from "./StoryLines.jsx";
import { GalaxyNodes } from "./GalaxyNodes.jsx";
import { ProjectNodes } from "../projects/ProjectNodes.jsx";
import { PavilionNetwork } from "../network/PavilionNetwork.jsx";
import { NetworkSpin } from "../network/NetworkSpin.jsx";
import { SphereHalo } from "../network/SphereHalo.jsx";
import { useSphereLift } from "../../animation/useSphereLift.js";

// ===== PavilionGalaxyFinal =====
function PavilionGalaxyFinal({
  ribs,
  introRef,
  animation,
  networkProgress,
  clockRef,
}) {

  const nodeMaterialRef = useRef();
  const lineMaterialRef = useRef();

  // הכדור שהעכבר מרחף עליו (-1: אף אחד). ProjectNodes כותב, useSphereLift קורא

  const hoveredSphereRef = useRef(-1);

  // נקודה ריקה בתוך הרשת המסתובבת, כדי לדעת איפה המצלמה ביחס לרשת

  const anchorRef = useRef();
  const data = useMemo(() => createFinalGalaxyData(ribs), [ribs]);
  // GENERATE STAGE 3 NETWORK

  const networkData = useMemo(() => {
    return createNetworkData(data.nodeTargets, data.nodeSizes, ribs.length);
  }, [data, ribs]);

  // הכוכב שיוצא מהרשת לכיוון המבקר

  const lift = useSphereLift({
    hoveredSphereRef,
    networkProgress,
    sphereTargets: networkData.sphereTargets,
    anchorRef,
  });

  // Shared uniforms

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uOpacity: { value: 0 },
      uNetwork: { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uPixelRatio: { value: 1 },
      uLiftNode: { value: lift.node },
      uLiftOffset: { value: lift.offset },
    }),
    [lift],
  );

  // UPDATE ANIMATION UNIFORMS

  useFrame(({ gl }) => {
    const time = clockRef.current;

    const morph = animation.current.morph;
    const opacity = animation.current.opacity;

    const network = networkProgress.current;

    const materials = [nodeMaterialRef.current, lineMaterialRef.current];

    if (lineMaterialRef.current) {
      gl.getDrawingBufferSize(
        lineMaterialRef.current.uniforms.uResolution.value,
      );
      lineMaterialRef.current.uniforms.uPixelRatio.value = gl.getPixelRatio();
    }

    materials.forEach((material) => {
      if (!material) return;

      material.uniforms.uTime.value = time;

      material.uniforms.uMorph.value = morph;

      material.uniforms.uOpacity.value = opacity;

      material.uniforms.uNetwork.value = network;
    });
  }, -1);
  // NetworkSpin מסובב הכל יחד בשלב Systems. בשלבים הקודמים הזווית היא 0

  return (
    <NetworkSpin
      networkProgress={networkProgress}
      hoveredSphereRef={hoveredSphereRef}
    >
      <GalaxyCurves data={data} uniforms={uniforms} lineMaterialRef={lineMaterialRef} />
      <StoryLines
        ribs={ribs}
        trails={networkData.trails}
        introRef={introRef}
        animation={animation}
        networkProgress={networkProgress}
        lift={lift}
      />
      <GalaxyNodes data={data} networkData={networkData} uniforms={uniforms} nodeMaterialRef={nodeMaterialRef} />
      <ProjectNodes
        sphereTargets={networkData.sphereTargets}
        networkProgress={networkProgress}
        hoveredSphereRef={hoveredSphereRef}
      />
      <PavilionNetwork
        data={networkData}
        progress={networkProgress}
        clockRef={clockRef}
        lift={lift}
      />
      <SphereHalo lift={lift} clockRef={clockRef} />
      <group ref={anchorRef} />
    </NetworkSpin>
  );
}

export { PavilionGalaxyFinal };
