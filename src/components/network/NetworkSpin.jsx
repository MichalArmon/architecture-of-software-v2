import * as THREE from "three";
import preset from "../../presets/pavilion-view.json" with { type: "json" };
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { settings } from "../../animation/portfolioTimeline.js";

// מסובב את הרשת סביב המרכז שלה: גרירה של המבקר, תנופה, וסיבוב איטי כשלא נוגעים.
// הסיבוב קיים רק בשלב Systems. כשגוללים אחורה הרשת חוזרת לזווית המקורית

const spin = settings.network.spin;

// הרשת נחשבת מוכנה לסיבוב רק כשהיא כמעט הושלמה

const isNetworkReady = (progress) => progress.current > 0.97;

function NetworkSpin({ networkProgress, hoveredSphereRef, children }) {
  const gl = useThree((state) => state.gl);
  const groupRef = useRef();

  // angle: הזווית הנוכחית. velocity: מהירות ברדיאנים לשנייה. pending: גרירה שעוד לא הוחלה

  const state = useRef({ angle: 0, velocity: 0, pending: 0, dragging: false, lastX: 0 });

  // הרשת נבנתה מול המבט השמור, ולכן ציר הסיבוב הוא ה"למעלה" של המבט הזה

  const frame = useMemo(() => {
    const orientation = new THREE.Quaternion().fromArray(preset.camera.quaternion);

    return {
      center: new THREE.Vector3().fromArray(preset.camera.target),
      axis: new THREE.Vector3(0, 1, 0).applyQuaternion(orientation),
      rotation: new THREE.Quaternion(),
      offset: new THREE.Vector3(),
    };
  }, []);

  // גרירה על ה-Canvas. touchAction ב-PortfolioScene משאיר לאצבע את הגלילה האנכית

  useEffect(() => {
    const canvas = gl.domElement;
    const s = state.current;

    function onDown(event) {
      if (!isNetworkReady(networkProgress)) return;

      s.dragging = true;
      s.lastX = event.clientX;
      canvas.setPointerCapture(event.pointerId);
      canvas.style.cursor = "grabbing";
    }

    function onMove(event) {
      if (s.dragging) {
        s.pending += (event.clientX - s.lastX) * spin.dragSpeed;
        s.lastX = event.clientX;
      } else {
        canvas.style.cursor = isNetworkReady(networkProgress) ? "grab" : "";
      }
    }

    function onUp() {
      if (!s.dragging) return;

      s.dragging = false;
      canvas.style.cursor = "grab";
    }

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    return () => {
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.style.cursor = "";
    };
  }, [gl, networkProgress]);

  useFrame((_, delta) => {
    const s = state.current;
    const dt = Math.min(delta, 0.1);

    if (!isNetworkReady(networkProgress)) {
      // חזרה רכה לזווית המקורית, בדרך הקצרה ביותר

      s.angle = THREE.MathUtils.damp(
        THREE.MathUtils.euclideanModulo(s.angle + Math.PI, Math.PI * 2) - Math.PI,
        0,
        spin.returnSpeed,
        dt,
      );
      s.velocity = 0;
      s.pending = 0;
      s.dragging = false;
    } else if (s.dragging) {
      // בזמן גרירה הרשת עוקבת אחרי היד, והמהירות נשמרת לתנופה

      s.velocity = s.pending / Math.max(dt, 0.001);
      s.angle += s.pending;
      s.pending = 0;
    } else {
      // אחרי שעוזבים: התנופה דועכת אל הסיבוב האיטי.
      // כשהעכבר על כדור הרשת נעצרת, כדי שהכדור לא יברח ממנו

      const goal = hoveredSphereRef.current >= 0 ? 0 : spin.idleSpeed;

      s.velocity = THREE.MathUtils.damp(s.velocity, goal, spin.inertia, dt);
      s.angle += s.velocity * dt;
    }

    // סיבוב סביב המרכז: הזזה למרכז, סיבוב, והזזה חזרה

    const { center, axis, rotation, offset } = frame;

    rotation.setFromAxisAngle(axis, s.angle);
    offset.copy(center).applyQuaternion(rotation);

    groupRef.current.quaternion.copy(rotation);
    groupRef.current.position.copy(center).sub(offset);
  });

  return <group ref={groupRef}>{children}</group>;
}

export { NetworkSpin };
