import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { settings } from "./portfolioTimeline.js";

// כוכב של פרויקט שהעכבר עליו יוצא מהרשת לכיוון המבקר.
// כאן מחושב פעם אחת בכל פריים: איזה כוכב, כמה הוא יצא (amount), ולאן (offset).
// הכדור, ההילה, הנקודה הזוהרת והקווים קוראים את אותם ערכים, ולכן זזים יחד

const spheres = settings.network.spheres;

// מקום שאף נוד לא נמצא בו: כך השיידרים לא מזיזים כלום

const nowhere = new THREE.Vector3(1e5, 1e5, 1e5);

function useSphereLift({ hoveredSphereRef, networkProgress, sphereTargets, anchorRef }) {
  // node ו-offset הם וקטורים קבועים שהשיידרים מקבלים פעם אחת.
  // מה שמשתנה בכל פריים (sphere, amount) נמצא ב-ref

  const state = useRef({ sphere: -1, amount: 0 });

  const vectors = useMemo(
    () => ({ node: nowhere.clone(), offset: new THREE.Vector3(), state }),
    [],
  );

  const camera = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ camera: view }, delta) => {
    const lift = state.current;
    const { node, offset } = vectors;

    const hovered =
      networkProgress.current > 0.97 ? hoveredSphereRef.current : -1;

    // כוכב אחד בכל פעם: אם העכבר עבר לכוכב אחר, הקודם חוזר קודם למקומו

    if (hovered !== lift.sphere && lift.amount < 0.02) {
      lift.sphere = hovered;
    }

    const goal = hovered >= 0 && hovered === lift.sphere ? 1 : 0;

    lift.amount = THREE.MathUtils.damp(
      lift.amount,
      goal,
      spheres.hoverSpeed,
      Math.min(delta, 0.1),
    );

    if (lift.sphere < 0 || !anchorRef.current) {
      node.copy(nowhere);
      offset.set(0, 0, 0);
      return;
    }

    node.fromArray(sphereTargets, lift.sphere * 3);

    // הכיוון אל המצלמה, במערכת של הרשת המסתובבת

    anchorRef.current.worldToLocal(camera.copy(view.position));

    offset
      .subVectors(camera, node)
      .normalize()
      .multiplyScalar(spheres.liftDistance * lift.amount);
  }, -2);

  return vectors;
}

export { useSphereLift };
