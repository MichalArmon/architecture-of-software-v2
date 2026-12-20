import * as THREE from "three";
import preset from "../../presets/pavilion-view.json" with { type: "json" };
import { useRef, useMemo, useEffect } from "react";
import { createThinRibGeometry } from "../../geometry/createThinRibGeometry.js";
import { createStudioEnvironment } from "../../geometry/createStudioEnvironment.js";
import { useFrame, useThree } from "@react-three/fiber";
import { settings } from "../../animation/portfolioTimeline.js";

function SolidRibLayer({ ribs, introRef, clipPlane }) {
  const meshes = useRef([]);

  // הגדרות החומר האדריכלי מתוך ה-JSON
  const style = settings.architectureMaterials.ribs;

  // לכל צלע יש גיאומטריה התחלתית ויעד דק יותר
  const geometries = useMemo(
    () => ribs.map((rib) => createThinRibGeometry(rib, style.segments)),
    [ribs, style.segments],
  );

  // סביבת האור שמשתקפת בצלעות

  const renderer = useThree((state) => state.gl);

  const environment = useRef(null);

  useEffect(() => {
    const target = createStudioEnvironment(renderer);

    environment.current = target.texture;

    return () => {
      environment.current = null;
      target.dispose();
    };
  }, [renderer]);

  // ניקוי הגיאומטריות
  useEffect(() => () => geometries.forEach((g) => g.dispose()), [geometries]);

  // הצבע המקורי של הפסל
  const originalColor = useMemo(
    () => new THREE.Color(style.color ?? preset.pavilion.ribColor),
    [style.color],
  );

  // הצבע שאליו הצלעות משתנות
  const white = useMemo(() => new THREE.Color("#ffffff"), []);

  // Animation

  useFrame(() => {
    const { shrink, handoff, background } = introRef.current;

    meshes.current.forEach((mesh) => {
      if (!mesh) return;

      mesh.visible = handoff < 1;

      // שינוי הגיאומטריה מצלע עבה לצלע דקה
      if (!mesh.morphTargetInfluences) {
        mesh.updateMorphTargets();
      }

      if (mesh.morphTargetInfluences) {
        mesh.morphTargetInfluences[0] = shrink;
      }

      // Material transformation

      const material = mesh.material;

      // מעבר מהצבע המקורי לצבע לבן
      material.color.lerpColors(originalColor, white, shrink);

      // החומר מאבד בהדרגה את המתכתיות שלו
      material.metalness = style.metalness * (1 - shrink);

      material.envMap = environment.current;

      // ההשתקפות נחלשת כשיורד הלילה, ונעלמת כשהצלע הופכת לקו
      material.envMapIntensity =
        style.environment * (1 - background * 0.5) * (1 - shrink);

      // שכבת הציפוי המבריקה נעלמת בהדרגה
      material.clearcoat = style.clearcoat * (1 - shrink);

      // הצלעות מתחילות לזהור
      material.emissive.copy(white).multiplyScalar(shrink * 0.2);

      // מעבר הדרגתי מהצלעות לקווי הגלקסיה
      material.opacity = 1 - handoff;
      material.transparent = handoff > 0;
      material.depthWrite = handoff === 0;

      // שליטה בצללים
      mesh.castShadow = handoff === 0;
    });
  }, -2);

  return (
    <group>
      {geometries.map((geometry, i) => (
        <mesh
          key={i}
          geometry={geometry}
          castShadow
          receiveShadow
          ref={(object) => {
            meshes.current[i] = object;
          }}
        >
          <meshPhysicalMaterial
            color={originalColor}
            roughness={style.roughness}
            metalness={style.metalness}
            clearcoat={style.clearcoat}
            clearcoatRoughness={style.clearcoatRoughness}
            clippingPlanes={[clipPlane]}
          />
        </mesh>
      ))}
    </group>
  );
}

export { SolidRibLayer };
