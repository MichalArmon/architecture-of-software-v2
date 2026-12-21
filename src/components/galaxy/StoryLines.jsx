import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

import { settings } from "../../animation/portfolioTimeline.js";
import { goldWave, getWave, getWaveBounds } from "../../animation/goldWave.js";
import { createStoryLines } from "../../geometry/createStoryLines.js";
import {
  storyLineVertexShader,
  storyLineFragmentShader,
} from "../../shaders/storyLineShaders.js";

const style = settings.storyLines;

// כמה מספרים יש לכל מקטע. ברירת המחדל היא 3 (x, y, z)

const sizes = { fade: 2, order: 1 };

// ארבע הפינות של פס אחד. הפס משוכפל לכל המקטעים

const corners = new Float32Array([-1, 0, 1, 0, -1, 1, 1, 1]);
const triangles = new Uint16Array([0, 1, 2, 2, 1, 3]);

// אותם 18 קווים לאורך כל הסיפור: גריד ← צלעות ← גלקסיה ← חיבורי הרשת

function StoryLines({ ribs, trails, introRef, animation, networkProgress, lift }) {
  const mesh = useRef();

  const data = useMemo(() => createStoryLines(ribs, trails), [ribs, trails]);

  const uniforms = useMemo(() => {
    const bounds = getWaveBounds(ribs);

    return {
      uOpacity: { value: 0 },
      uMorph: { value: 0 },
      uNetwork: { value: 0 },
      uWave: { value: 0 },
      uWaveWidth: { value: goldWave.width },
      uWaveBounds: { value: new THREE.Vector2(bounds.min, bounds.max) },
      uWidth: { value: style.width },
      uGlow: { value: style.glow },
      uGlowSize: { value: style.glowSize },
      uNetworkColor: {
        value: new THREE.Color(style.colors.network).convertLinearToSRGB(),
      },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uPixelRatio: { value: 1 },
      // אותם וקטורים של useSphereLift: השיידר רואה כל שינוי בלי העתקה
      uLiftNode: { value: lift.node },
      uLiftOffset: { value: lift.offset },
    };
  }, [ribs, lift]);

  useFrame(({ gl }) => {
    if (!mesh.current) return;

    const { handoff, color } = introRef.current;
    const values = mesh.current.material.uniforms;

    mesh.current.visible = handoff > 0;

    values.uOpacity.value = handoff;
    values.uWave.value = getWave(color);
    values.uMorph.value = animation.current.morph;
    values.uNetwork.value = networkProgress.current;

    gl.getDrawingBufferSize(values.uResolution.value);
    values.uPixelRatio.value = gl.getPixelRatio();
  }, -1);

  return (
    <mesh ref={mesh} frustumCulled={false}>
      <instancedBufferGeometry instanceCount={data.order.length}>
        <bufferAttribute attach="index" args={[triangles, 1]} />
        <bufferAttribute attach="attributes-aCorner" args={[corners, 2]} />

        {Object.entries(data).map(([name, array]) => (
          <instancedBufferAttribute
            key={name}
            attach={`attributes-${name}`}
            args={[array, sizes[name] ?? 3]}
          />
        ))}
      </instancedBufferGeometry>

      <shaderMaterial
        uniforms={uniforms}
        vertexShader={storyLineVertexShader}
        fragmentShader={storyLineFragmentShader}
        side={THREE.DoubleSide}
        transparent
        depthTest={false}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}

export { StoryLines };
