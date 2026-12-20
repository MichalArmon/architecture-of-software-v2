import * as THREE from "three";
import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { EffectComposer, GodRays } from "@react-three/postprocessing";

import preset from "../../presets/pavilion-view.json" with { type: "json" };
import settings from "../../presets/galaxy-settings.json" with { type: "json" };

export function ArchitectureGodRays({ clockRef, galaxyOnly }) {
  // הגדרות קרני השמש מתוך ה-JSON
  const config = settings.godRays;

  // מקור האור
  const [sun, setSun] = useState(null);

  // האם אפקט קרני השמש פעיל
  const [active, setActive] = useState(config.enabled && !galaxyOnly);

  // רפרנס לאפקט הקרניים
  const raysRef = useRef();

  // מיקום מקור האור ביחס למבט השמור
  const position = useMemo(() => {
    const orientation = new THREE.Quaternion().fromArray(
      preset.camera.quaternion,
    );

    const center = new THREE.Vector3().fromArray(preset.camera.target);

    return new THREE.Vector3()
      .fromArray(config.sourceOffset)
      .applyQuaternion(orientation)
      .add(center);
  }, []);

  // Animation

  useFrame(() => {
    // הזמן הנוכחי מתוך השעון המרכזי
    const time = clockRef.current;

    // זמני תחילת וסיום ההיעלמות מתוך ה-JSON
    const [start, end] = config.fadeOut;

    // מידת הנראות של קרני השמש בין 0 ל-1
    const amount =
      config.enabled && !galaxyOnly
        ? 1 - THREE.MathUtils.smoothstep(time, start, end)
        : 0;

    // עדכון שקיפות מקור האור
    if (sun) {
      sun.material.opacity = amount * 0.85;
    }

    // עדכון עוצמת קרני השמש
    if (raysRef.current) {
      raysRef.current.blendMode.opacity.value = amount * config.strength;
    }

    // הפסקת האפקט לחלוטין לאחר סיום ההיעלמות
    if (active !== amount > 0) {
      setActive(amount > 0);
    }
  }, -2);

  // כאשר האפקט אינו פעיל, הוא אינו מוצג בסצנה
  if (!active) return null;

  return (
    <>
      {/* מקור קרני האור */}

      <mesh ref={setSun} position={position}>
        <sphereGeometry args={[config.radius, 32, 32]} />

        <meshBasicMaterial
          color={config.color}
          transparent
          opacity={0.85}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* אפקט קרני השמש */}

      {sun && (
        <EffectComposer autoClear={false} multisampling={0}>
          <GodRays
            ref={raysRef}
            sun={sun}
            samples={50}
            density={0.96}
            decay={0.92}
            weight={3}
            exposure={config.exposure}
            clampMax={1}
            blur
          />
        </EffectComposer>
      )}
    </>
  );
}
