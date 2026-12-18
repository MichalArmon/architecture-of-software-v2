import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { useMemo } from "react";

import PavilionRibs from "./PavilionRibs";
import PavilionSurface from "./PavilionSurface";
import PavilionGalaxy from "./PavilionGalaxy";

import preset from "../presets/pavilion-view.json";

function PortfolioPavilion({ galaxy }) {
  const { ribCount, spacing, twist, ribWidth, ribDepth, ribColor, solidRibs } =
    preset.pavilion;

  const { p0, p1, p2, p3, p4 } = preset.controlPoints;

  const { progress, useTransformation } = preset.transformation;

  // Generate pavilion geometry

  const ribs = useMemo(() => {
    // Original curve

    const points = [p0, p1, p2, p3, p4].map(
      (p) => new THREE.Vector3(p.x, p.y, p.z),
    );

    const curve = new THREE.CatmullRomCurve3(points);
    const curvePoints = curve.getPoints(100);

    // Rectangular section

    const shape = new THREE.Shape();

    shape.moveTo(-ribWidth / 2, -ribDepth / 2);
    shape.lineTo(ribWidth / 2, -ribDepth / 2);
    shape.lineTo(ribWidth / 2, ribDepth / 2);
    shape.lineTo(-ribWidth / 2, ribDepth / 2);
    shape.closePath();

    // Generate ribs

    return Array.from({ length: ribCount }, (_, i) => {
      const offset = (i - (ribCount - 1) / 2) * spacing;

      const ribPoints = curvePoints.map((point, j) => {
        const t = j / (curvePoints.length - 1);

        const angle =
          Math.sin(t * Math.PI * 2) * THREE.MathUtils.degToRad(twist);

        return new THREE.Vector3(
          point.x,
          point.y + offset * Math.sin(angle),
          point.z + offset * Math.cos(angle),
        );
      });

      const ribCurve = new THREE.CatmullRomCurve3(ribPoints);

      return {
        id: i,
        points: ribPoints,

        geometryArgs: [
          shape,
          {
            steps: 100,
            bevelEnabled: false,
            extrudePath: ribCurve,
          },
        ],
      };
    });
  }, [p0, p1, p2, p3, p4, ribCount, spacing, twist, ribWidth, ribDepth]);

  // Transformation opacity

  const lineOpacity = useTransformation
    ? Math.max(0, 1 - progress * 2)
    : solidRibs
      ? 0
      : 1;

  const ribOpacity = useTransformation
    ? 1 - Math.abs(progress * 2 - 1)
    : solidRibs
      ? 1
      : 0;

  const surfaceOpacity = useTransformation ? Math.max(0, progress * 2 - 1) : 0;

  // Galaxy mode

  if (galaxy) {
    return <PavilionGalaxy ribs={ribs} />;
  }

  // Architecture mode

  return (
    <group>
      <PavilionRibs
        ribs={ribs}
        ribColor={ribColor}
        lineOpacity={lineOpacity}
        ribOpacity={ribOpacity}
      />

      <PavilionSurface ribs={ribs} color={ribColor} opacity={surfaceOpacity} />
    </group>
  );
}

function PortfolioScene() {
  // Check galaxy mode

  const params = new URLSearchParams(window.location.search);

  const galaxy = params.get("galaxy") === "1";

  return (
    <Canvas
      shadows
      camera={{
        position: preset.camera.position,
        fov: preset.camera.fov,
        zoom: preset.camera.zoom,
        near: preset.camera.near,
        far: preset.camera.far,
      }}
      onCreated={({ camera }) => {
        camera.position.fromArray(preset.camera.position);
        camera.quaternion.fromArray(preset.camera.quaternion);
        camera.updateProjectionMatrix();
      }}
    >
      {/* Background */}

      <color attach="background" args={[galaxy ? "#0B1424" : "#eeeeee"]} />

      {/* Ambient light */}

      <ambientLight
        intensity={preset.lighting.ambient.intensity}
        color={`#${preset.lighting.ambient.color}`}
      />

      {/* Directional light */}

      <directionalLight
        position={preset.lighting.directional.position}
        intensity={preset.lighting.directional.intensity}
        color={`#${preset.lighting.directional.color}`}
        castShadow={!galaxy}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-camera-far={50}
        shadow-normalBias={0.02}
      />

      {/* Ground - architecture mode only */}

      {!galaxy && (
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.05, 0]}
          receiveShadow
        >
          <planeGeometry args={[100, 100]} />

          <meshStandardMaterial color="#eeeeee" />
        </mesh>
      )}

      {/* Pavilion */}

      <PortfolioPavilion galaxy={galaxy} />
    </Canvas>
  );
}

export default PortfolioScene;
