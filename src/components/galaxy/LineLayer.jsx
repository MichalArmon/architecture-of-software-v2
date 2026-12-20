import * as THREE from "three";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import {
  goldWave,
  getWave,
  getSettle,
  getWaveAt,
} from "../../animation/goldWave.js";

const white = [1, 1, 1];
const gold = new THREE.Color(goldWave.color).toArray();

// ===== צבע של נקודה אחת על הקו =====

function getPointColor(finalColor, passed, settle, decorative) {
  // קווים דקורטיביים נדלקים מאחורי הגל, עם הבזק אור בחזית שלו

  if (decorative) {
    const flash = 4 * passed * (1 - passed) * goldWave.glow;

    return finalColor.map((c) => c * (passed + flash));
  }

  // קווים ראשיים: לבן ← זהב מלא ← הצבע הסופי

  return finalColor.map((c, i) => {
    const waveColor = THREE.MathUtils.lerp(white[i], gold[i], passed);

    return THREE.MathUtils.lerp(waveColor, c, settle);
  });
}

function LineLayer({
  layer,
  color,
  width,
  introRef,
  fadeRef,
  decorative = false,
  waveBounds,
}) {
  const refs = useRef([]);
  const previous = useRef(-1);

  // ===== Build line groups =====

  const groups = useMemo(() => {
    const result = [0.35, 0.7, 1].map((factor) => ({
      points: [],
      colors: [],
      positions: [],
      width: width * factor,
    }));

    const base = new THREE.Color(color);

    const length = Math.max(waveBounds.max - waveBounds.min, 0.001);

    // מיקום יחסי לאורך ציר X

    function normalizeX(point) {
      return THREE.MathUtils.clamp((point[0] - waveBounds.min) / length, 0, 1);
    }

    for (let i = 0; i < layer.points.length; i += 2) {
      const a = layer.fades[i];
      const b = layer.fades[i + 1];

      const avg = (a + b) / 2;

      const group = result[avg < 0.3 ? 0 : avg < 0.7 ? 1 : 2];

      const pointA = layer.points[i];
      const pointB = layer.points[i + 1];

      group.points.push(pointA, pointB);

      // מיקום כל קודקוד לאורך גל הצבע

      group.positions.push(normalizeX(pointA), normalizeX(pointB));

      // צבעי הגלקסיה המקוריים

      group.colors.push(
        base.clone().multiplyScalar(a).toArray(),
        base.clone().multiplyScalar(b).toArray(),
      );
    }

    return result;
  }, [layer, color, width, waveBounds]);

  // ===== Animation =====

  useFrame(() => {
    const { handoff, color: p } = introRef.current;

    const wave = getWave(p);
    const settle = getSettle(p);

    // הקווים הראשיים נשארים בהירים ועבים עד שהגל מסיים לעבור

    const opacity = decorative ? 0.55 : THREE.MathUtils.lerp(1, 0.55, settle);

    groups.forEach((group, i) => {
      const line = refs.current[i];

      if (!line) return;

      line.material.opacity = opacity * handoff * (1 - fadeRef.current);

      line.visible = line.material.opacity > 0 && (!decorative || p > 0);

      // מעבר לעובי המקורי של קווי הגלקסיה

      line.material.linewidth = THREE.MathUtils.lerp(
        decorative ? group.width : 1.5,
        group.width,
        settle,
      );

      // אין צורך לעדכן צבעים אם הזמן לא השתנה

      if (p === previous.current) return;

      const a = line.geometry.attributes.instanceColorStart;
      const b = line.geometry.attributes.instanceColorEnd;

      if (!a || !b) return;

      for (let j = 0; j < group.colors.length; j += 2) {
        const c0 = group.colors[j];
        const c1 = group.colors[j + 1];

        // לכל קודקוד התקדמות עצמאית לפי המיקום שלו

        const passedA = getWaveAt(wave, group.positions[j]);
        const passedB = getWaveAt(wave, group.positions[j + 1]);

        a.setXYZ(j / 2, ...getPointColor(c0, passedA, settle, decorative));
        b.setXYZ(j / 2, ...getPointColor(c1, passedB, settle, decorative));
      }

      a.needsUpdate = true;
      b.needsUpdate = true;
    });

    previous.current = p;
  }, -2);

  return (
    <group>
      {groups.map(
        (group, i) =>
          group.points.length > 0 && (
            <Line
              key={i}
              ref={(object) => {
                refs.current[i] = object;
              }}
              points={group.points}
              vertexColors={group.colors}
              segments
              color="#ffffff"
              lineWidth={group.width}
              transparent
              opacity={0}
              depthWrite={false}
              toneMapped={false}
              blending={THREE.AdditiveBlending}
            />
          ),
      )}
    </group>
  );
}

export { LineLayer };
