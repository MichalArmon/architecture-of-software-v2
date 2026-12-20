import * as THREE from "three";
import { useRef, useMemo, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import { settings } from "../../animation/portfolioTimeline.js";

function Ground({ ribs, introRef }) {
  const mesh = useRef();

  const style = settings.groundGrid;
  const material = settings.architectureMaterials.ground;

  // ===== Grid geometry parameters =====

  const grid = useMemo(() => {
    const starts = ribs.map((rib) => rib.points[0]);

    const ends = ribs.map((rib) => rib.points[rib.points.length - 1]);

    const zValues = starts.map((point) => point.z).sort((a, b) => a - b);

    // המרווח האמיתי בין הצלעות

    const spacingZ =
      zValues.length > 1
        ? (zValues[zValues.length - 1] - zValues[0]) / (zValues.length - 1)
        : 1;

    const minX = Math.min(...starts.map((p) => p.x), ...ends.map((p) => p.x));

    const maxX = Math.max(...starts.map((p) => p.x), ...ends.map((p) => p.x));

    // חלוקה שמתאימה לאורך הפביליון

    const divisions = Math.max(
      1,
      Math.round((maxX - minX) / style.crossSpacing),
    );

    const spacingX = (maxX - minX) / divisions;

    return {
      origin: new THREE.Vector2(minX, zValues[0]),
      pitch: new THREE.Vector2(
        Math.max(spacingX, 0.001),
        Math.max(spacingZ, 0.001),
      ),
    };
  }, [ribs, style.crossSpacing]);

  // ===== Shader uniforms =====

  const uniforms = useMemo(
    () => ({
      uGridProgress: { value: 0 },
      uGridErase: { value: 0 },

      uGridOrigin: { value: grid.origin },
      uGridPitch: { value: grid.pitch },

      uLineWidth: { value: style.lineWidth },
      uGridSize: { value: style.size },

      uGridColor: { value: new THREE.Color(style.color) },
    }),
    [grid, style],
  );

  // ===== Material transformation =====

  const modifyShader = useCallback(
    (shader) => {
      Object.assign(shader.uniforms, uniforms);

      shader.vertexShader = shader.vertexShader.replace(
        "#include <common>",
        `
        #include <common>
        varying vec2 vGroundXZ;
        `,
      );

      shader.vertexShader = shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
        #include <begin_vertex>
        vGroundXZ = vec2(position.x, -position.y);
        `,
      );

      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <common>",
        `
        #include <common>

        varying vec2 vGroundXZ;

        uniform float uGridProgress;
        uniform float uGridErase;
        uniform vec2 uGridOrigin;
        uniform vec2 uGridPitch;
        uniform float uLineWidth;
        uniform float uGridSize;
        uniform vec3 uGridColor;
        `,
      );

      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <clipping_planes_fragment>",
        `
        #include <clipping_planes_fragment>

        vec2 cell = abs(
          fract(
            (vGroundXZ - uGridOrigin) / uGridPitch + 0.5
          ) - 0.5
        );

        vec2 width = mix(
          vec2(0.5),
          vec2(uLineWidth * 0.5) / uGridPitch,
          uGridProgress
        );

        // פתיחת החללים בין קווי הגריד

        if (cell.x > width.x && cell.y > width.y) {
          discard;
        }

        // העלמת הגריד בזמן המעבר לגלקסיה

        float erasePosition = mix(
          -uGridSize * 0.5,
           uGridSize * 0.5,
           uGridErase
        );

        if (vGroundXZ.x < erasePosition) {
          discard;
        }
        `,
      );

      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <tonemapping_fragment>",
        `
        #include <tonemapping_fragment>

        gl_FragColor.rgb = mix(
          gl_FragColor.rgb,
          uGridColor,
          uGridProgress
        );
        `,
      );
    },
    [uniforms],
  );

  // ===== Animation =====

  useFrame(() => {
    const s = introRef.current;

    // הקרקע והצלעות משתמשות באותה התקדמות

    uniforms.uGridProgress.value = s.shrink;

    // הגריד נעלם בזמן שינוי הצבע לזהב

    uniforms.uGridErase.value = s.color;

    if (!mesh.current) return;

    mesh.current.visible = s.color < 1;

    // התאמה לגובה נקודות הבסיס של הצלעות

    mesh.current.position.y = THREE.MathUtils.lerp(-0.05, 0, s.shrink);
  }, -2);

  return (
    <mesh
      ref={mesh}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -0.05, 0]}
      receiveShadow
    >
      <planeGeometry args={[style.size, style.size]} />

      <meshStandardMaterial
        color={material.color}
        roughness={material.roughness}
        metalness={material.metalness}
        onBeforeCompile={modifyShader}
      />
    </mesh>
  );
}

export { Ground };
