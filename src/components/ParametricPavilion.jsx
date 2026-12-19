import * as THREE from "three";
import { Line, TransformControls } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useControls, button } from "leva";
import { useState, useMemo, useRef, useEffect } from "react";

import PavilionRibs from "./PavilionRibs";
import PavilionSurface from "./PavilionSurface";

// ייבוא הנתונים השמורים של הביתן
import preset from "../presets/pavilion-view.json" with { type: "json" };

function ParametricPavilion() {
  const [selectedPoint, setSelectedPoint] = useState(null);

  const getThree = useThree((state) => state.get);
  const settingsRef = useRef(null);

  // Pavilion parameters

  // הערכים ההתחלתיים מגיעים מה-JSON

  const { ribCount, spacing, twist, solidRibs, ribWidth, ribDepth, ribColor } =
    useControls("Pavilion", {
      ribCount: {
        value: preset.pavilion.ribCount,
        min: 2,
        max: 60,
        step: 1,
      },

      spacing: {
        value: preset.pavilion.spacing,
        min: 0.1,
        max: 1,
        step: 0.05,
      },

      twist: {
        value: preset.pavilion.twist,
        min: 0,
        max: 180,
        step: 1,
      },

      solidRibs: preset.pavilion.solidRibs,

      ribWidth: {
        value: preset.pavilion.ribWidth,
        min: 0.01,
        max: 0.5,
        step: 0.01,
      },

      ribDepth: {
        value: preset.pavilion.ribDepth,
        min: 0.01,
        max: 0.8,
        step: 0.01,
      },

      ribColor: preset.pavilion.ribColor,
    });

  // Transformation

  const { useTransformation, progress } = useControls("Transformation", {
    useTransformation: preset.transformation.useTransformation,

    progress: {
      value: preset.transformation.progress,
      min: 0,
      max: 1,
      step: 0.01,
    },
  });

  // Curve control points

  const [{ p0, p1, p2, p3, p4, showPoints }, setPoints] = useControls(
    "Curve Control Points",
    () => ({
      showPoints: preset.controlPoints.showPoints,

      p0: {
        value: preset.controlPoints.p0,
        step: 0.1,
      },

      p1: {
        value: preset.controlPoints.p1,
        step: 0.1,
      },

      p2: {
        value: preset.controlPoints.p2,
        step: 0.1,
      },

      p3: {
        value: preset.controlPoints.p3,
        step: 0.1,
      },

      p4: {
        value: preset.controlPoints.p4,
        step: 0.1,
      },
    }),
  );

  // Calculate transformation opacity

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

  // Keep current settings for Save View

  useEffect(() => {
    settingsRef.current = {
      pavilion: {
        ribCount,
        spacing,
        twist,
        solidRibs,
        ribWidth,
        ribDepth,
        ribColor,
      },

      transformation: {
        useTransformation,
        progress,
      },

      controlPoints: {
        p0,
        p1,
        p2,
        p3,
        p4,
        showPoints,
      },
    };
  });

  // Save View

  useControls("View Settings", {
    "Save View": button(() => {
      const { camera, controls, scene } = getThree();

      const ambientLight = scene.getObjectByName("ambientLight");
      const directionalLight = scene.getObjectByName("mainLight");

      const data = {
        ...settingsRef.current,

        camera: {
          position: camera.position.toArray(),
          rotation: camera.rotation.toArray(),
          quaternion: camera.quaternion.toArray(),
          target: controls?.target?.toArray() ?? null,
          fov: camera.fov,
          zoom: camera.zoom,
          near: camera.near,
          far: camera.far,
        },

        lighting: {
          ambient: {
            intensity: ambientLight?.intensity,
            color: ambientLight?.color.getHexString(),
          },

          directional: {
            position: directionalLight?.position.toArray(),
            intensity: directionalLight?.intensity,
            color: directionalLight?.color.getHexString(),
          },
        },
      };

      const json = JSON.stringify(data, null, 2);

      console.log("Saved View:", data);

      const blob = new Blob([json], {
        type: "application/json",
      });

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = "pavilion-view.json";

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }),
  });

  // Original curve

  const points = useMemo(() => {
    return [p0, p1, p2, p3, p4].map((p) => new THREE.Vector3(p.x, p.y, p.z));
  }, [p0, p1, p2, p3, p4]);

  const curvePoints = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points);

    return curve.getPoints(100);
  }, [points]);

  // Rectangular rib section

  const ribShape = useMemo(() => {
    const shape = new THREE.Shape();

    shape.moveTo(-ribWidth / 2, -ribDepth / 2);
    shape.lineTo(ribWidth / 2, -ribDepth / 2);
    shape.lineTo(ribWidth / 2, ribDepth / 2);
    shape.lineTo(-ribWidth / 2, ribDepth / 2);
    shape.closePath();

    return shape;
  }, [ribWidth, ribDepth]);

  // Generate pavilion ribs

  const ribs = useMemo(() => {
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
          ribShape,
          {
            steps: 100,
            bevelEnabled: false,
            extrudePath: ribCurve,
          },
        ],
      };
    });
  }, [ribCount, spacing, twist, curvePoints, ribShape]);

  return (
    <group>
      {/* Original curve */}

      {showPoints && <Line points={curvePoints} color="orange" lineWidth={3} />}

      {/* Control points */}

      {points.map((point, i) => (
        <mesh
          key={`point-${i}`}
          position={point}
          visible={showPoints}
          onClick={
            showPoints
              ? (event) => {
                  event.stopPropagation();

                  setSelectedPoint({
                    index: i,
                    object: event.object,
                  });
                }
              : undefined
          }
        >
          <sphereGeometry args={[0.15, 16, 16]} />

          <meshBasicMaterial
            color={selectedPoint?.index === i ? "red" : "orange"}
          />
        </mesh>
      ))}

      {/* Transform controls */}

      {showPoints && selectedPoint && (
        <TransformControls
          translationSnap={0.1}
          object={selectedPoint.object}
          mode="translate"
          space="world"
          size={0.8}
          onObjectChange={() => {
            const { x, y, z } = selectedPoint.object.position;

            setPoints({
              [`p${selectedPoint.index}`]: { x, y, z },
            });
          }}
        />
      )}

      {/* Pavilion lines and ribs */}

      <PavilionRibs
        ribs={ribs}
        ribColor={ribColor}
        lineOpacity={lineOpacity}
        ribOpacity={ribOpacity}
      />

      {/* Pavilion surface */}

      <PavilionSurface ribs={ribs} color={ribColor} opacity={surfaceOpacity} />
    </group>
  );
}

export default ParametricPavilion;
