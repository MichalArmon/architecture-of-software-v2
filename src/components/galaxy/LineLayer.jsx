import * as THREE from "three";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { goldWave, getWave, getWaveAt } from "../../animation/goldWave.js";

// הקווים העדינים שמחברים בין הצלעות.
// הם נדלקים מאחורי גל הזהב, עם הבזק אור קטן בחזית שלו

function LineLayer({ layer, color, width, introRef, fadeRef, waveBounds }) {
  const lineRef = useRef();
  const previous = useRef(-1);

  const { colors, positions } = useMemo(() => {
    const base = new THREE.Color(color);
    const length = Math.max(waveBounds.max - waveBounds.min, 0.001);

    return {
      colors: layer.fades.map((fade) =>
        base.clone().multiplyScalar(fade).toArray(),
      ),

      // מיקום יחסי לאורך ציר X, שלאורכו הגל מתקדם
      positions: layer.points.map(([x]) => (x - waveBounds.min) / length),
    };
  }, [layer, color, waveBounds]);

  useFrame(() => {
    const line = lineRef.current;

    if (!line) return;

    const { handoff, color: progress } = introRef.current;

    line.material.opacity = 0.55 * handoff * (1 - fadeRef.current);

    line.visible = line.material.opacity > 0 && progress > 0;

    // אין צורך לעדכן צבעים אם הזמן לא השתנה

    if (progress === previous.current) return;

    previous.current = progress;

    const wave = getWave(progress);

    const { instanceColorStart: start, instanceColorEnd: end } =
      line.geometry.attributes;

    colors.forEach((pointColor, i) => {
      const passed = getWaveAt(wave, positions[i]);
      const light = passed + 4 * passed * (1 - passed) * goldWave.glow;

      // כל שתי נקודות עוקבות הן תחילת מקטע וסופו

      const attribute = i % 2 === 0 ? start : end;

      attribute.setXYZ(Math.floor(i / 2), ...pointColor.map((c) => c * light));
    });

    start.needsUpdate = true;
    end.needsUpdate = true;
  }, -2);

  return (
    <Line
      ref={lineRef}
      points={layer.points}
      vertexColors={colors}
      segments
      color="#ffffff"
      lineWidth={width}
      transparent
      opacity={0}
      depthWrite={false}
      toneMapped={false}
      blending={THREE.AdditiveBlending}
    />
  );
}

export { LineLayer };
