import { preset, settings } from "../../config/portfolioConfig.js";
import * as THREE from "three";
import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { EffectComposer, GodRays } from "@react-three/postprocessing";

export function ArchitectureGodRays({ introRef, galaxyOnly }) {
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
    const amount = galaxyOnly ? 0 : introRef.current.godRays;

    // עדכון שקיפות מקור האור
    if (sun) {
      sun.material.opacity = amount * config.sunOpacity;
    }

    // עדכון עוצמת קרני השמש
    if (raysRef.current) {
      raysRef.current.blendMode.opacity.value = amount * config.strength;
    }

    // הפסקת האפקט לחלוטין לאחר סיום ההיעלמות
    if (active !== (amount > 0)) {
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
          opacity={config.sunOpacity}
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
            samples={config.samples}
            density={config.density}
            decay={config.decay}
            weight={config.weight}
            exposure={config.exposure}
            clampMax={config.clampMax}
            blur={config.blur}
          />
        </EffectComposer>
      )}
    </>
  );
}
