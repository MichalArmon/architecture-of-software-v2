import * as THREE from "three";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";

import preset from "../../presets/pavilion-view.json" with { type: "json" };
import settings from "../../presets/galaxy-settings.json" with { type: "json" };
import { times } from "../../animation/portfolioTimeline.js";

export function ArchitectureLighting({ clockRef, introRef, galaxyOnly }) {
  const light = useRef();

  // הגדרות תנועת השמש
  const sun = settings.sunAnimation;

  // הגדרות התאורה המקורית שנשמרו בעורך
  const directional = preset.lighting.directional;

  // הגדרות ההצללה מתוך ה-JSON
  const shadows = settings.shadows;

  // מיקום התאורה המקורי, שאליו חוזרים לקראת הגלקסיה
  const savedPosition = useMemo(
    () => new THREE.Vector3().fromArray(directional.position),
    [],
  );

  // מיקום השמש בתחילת הפתיחה: נמוך, כדי שהצללים יהיו ארוכים
  const startPosition = useMemo(
    () => new THREE.Vector3().fromArray(sun.startPosition),
    [],
  );

  const sunPosition = useMemo(() => new THREE.Vector3(), []);

  // מיקום השמש הסופי
  const endPosition = useMemo(
    () => new THREE.Vector3().fromArray(sun.endPosition),
    [],
  );

  // Sun animation

  useFrame(() => {
    if (!light.current) return;

    // הזמן הנוכחי באנימציה המרכזית
    const time = clockRef.current;

    // התקדמות הדרגתית בין 0 ל-1
    const progress = THREE.MathUtils.smoothstep(
      time,
      times.opening[0],
      times.opening[1],
    );

    // החזרת התאורה המקורית בזמן היעלמות הקרקע
    const amount = sun.enabled && !galaxyOnly ? introRef.current.ground : 0;

    // תנועת השמש במהלך הפתיחה
    sunPosition.lerpVectors(startPosition, endPosition, progress);

    light.current.position.lerpVectors(savedPosition, sunPosition, amount);
  }, -2);

  return (
    <directionalLight
      ref={light}
      position={directional.position}
      intensity={directional.intensity}
      color={`#${directional.color}`}
      castShadow={!galaxyOnly}
      // רכות הצללים
      shadow-radius={shadows.radius}
      shadow-blurSamples={shadows.blurSamples}
      // רזולוציית מפת הצללים
      shadow-mapSize-width={shadows.mapSize}
      shadow-mapSize-height={shadows.mapSize}
      // תחום חישוב הצללים
      shadow-camera-left={-shadows.cameraSize}
      shadow-camera-right={shadows.cameraSize}
      shadow-camera-top={shadows.cameraSize}
      shadow-camera-bottom={-shadows.cameraSize}
      shadow-camera-far={50}
      // מניעת פגמים בהצללה
      shadow-normalBias={shadows.normalBias}
    />
  );
}
