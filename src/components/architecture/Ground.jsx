import * as THREE from "three";
import { useRef, useMemo, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import { settings, intro } from "../../animation/portfolioTimeline.js";
import { nightFrontFunction } from "../../shaders/nightFrontShaders.js";
import { goldWave, getWave, getWaveBounds } from "../../animation/goldWave.js";

function Ground({ ribs, introRef, colors }) {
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

  const waveBounds = useMemo(() => getWaveBounds(ribs), [ribs]);

  const uniforms = useMemo(
    () => ({
      uGridProgress: { value: 0 },

      // הלילה שעובר על הקרקע יחד עם השמיים

      uNight: { value: 0 },
      uNightSoftness: { value: intro.background.softness },
      uNightTint: { value: new THREE.Color(intro.background.groundTint) },

      // גל הזהב המשותף לגריד ולקווי הפסל

      uWave: { value: 0 },
      uWaveWidth: { value: goldWave.width },
      uWaveBounds: {
        value: new THREE.Vector2(waveBounds.min, waveBounds.max),
      },
      uGoldColor: { value: new THREE.Color(goldWave.color) },
      uBackgroundColor: { value: colors.end },

      uGridOrigin: { value: grid.origin },
      uGridPitch: { value: grid.pitch },

      uLineWidth: { value: style.lineWidth },

      uGridColor: { value: new THREE.Color(style.color) },
    }),
    [grid, style, waveBounds, colors],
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
        uniform float uNight;
        uniform float uNightSoftness;
        uniform vec3 uNightTint;
        uniform float uWave;
        uniform float uWaveWidth;
        uniform vec2 uWaveBounds;
        uniform vec3 uGoldColor;
        uniform vec3 uBackgroundColor;
        uniform vec2 uGridOrigin;
        uniform vec2 uGridPitch;
        uniform float uLineWidth;
        uniform vec3 uGridColor;

        ${nightFrontFunction}
        `,
      );

      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <clipping_planes_fragment>",
        `
        #include <clipping_planes_fragment>

        vec2 gridCoord = (vGroundXZ - uGridOrigin) / uGridPitch;

        vec2 cell = abs(fract(gridCoord + 0.5) - 0.5);

        // גודל של פיקסל אחד במסך, ביחידות של משבצת גריד

        vec2 pixel = max(fwidth(gridCoord), vec2(0.00001));

        vec2 width = mix(
          vec2(0.5),
          vec2(uLineWidth * 0.5) / uGridPitch,
          uGridProgress
        );

        // פתיחת החללים בין קווי הגריד

        // כל קו ברוחב פיקסל לפחות ועם קצה רך, כדי שלא יתפורר לנקודות

        vec2 lineHalf = max(width, pixel * 0.5);

        vec2 line = 1.0 - smoothstep(
          lineHalf - pixel * 0.5,
          lineHalf + pixel * 0.5,
          cell
        );

        // קרוב לאופק הקווים צפופים מדי למסך,
        // ולכן האזור הרחוק נמס לרקע במהלך הטרנספורמציה

        vec2 farLine = min(width * 2.0, 1.0)
          * (1.0 - smoothstep(0.2, 0.8, uGridProgress));

        line = mix(line, farLine, smoothstep(0.1, 0.6, pixel));

        // בתחילת המעבר הקרקע עדיין אטומה לגמרי

        float gridCoverage = mix(
          1.0,
          max(line.x, line.y),
          smoothstep(0.0, 0.05, uGridProgress)
        );

        if (gridCoverage < 0.01) {
          discard;
        }

        // כמה גל הזהב כבר עבר בנקודה הזו על הקרקע

        float wavePosition = clamp(
          (vGroundXZ.x - uWaveBounds.x) / (uWaveBounds.y - uWaveBounds.x),
          0.0,
          1.0
        );

        float waveStart = wavePosition * (1.0 - uWaveWidth);

        float wavePassed = smoothstep(
          waveStart,
          waveStart + uWaveWidth,
          uWave
        );

        if (wavePassed >= 1.0) {
          discard;
        }
        `,
      );

      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <tonemapping_fragment>",
        `
        #include <tonemapping_fragment>

        // הקרקע מחשיכה כשחזית הלילה עוברת עליה, והצללים נשמרים

        float groundNight = getNight(
          normalize(vec3(vGroundXZ.x, 0.0, vGroundXZ.y) - cameraPosition),
          uNight,
          uNightSoftness
        );

        gl_FragColor.rgb *= mix(vec3(1.0), uNightTint, groundNight);

        // הקרקע נשארת כהה בזמן שהיא נפתחת, והקווים נדלקים ללבן בסוף

        gl_FragColor.rgb = mix(
          gl_FragColor.rgb,
          uGridColor,
          smoothstep(0.45, 1.0, uGridProgress)
        );

        // קווי הגריד נצבעים בזהב ואז נמסים אל הרקע

        gl_FragColor.rgb = mix(
          gl_FragColor.rgb,
          uGoldColor,
          smoothstep(0.0, 0.5, wavePassed)
        );

        gl_FragColor.rgb = mix(
          gl_FragColor.rgb,
          uBackgroundColor,
          smoothstep(0.4, 1.0, wavePassed)
        );

        // ריכוך קצות הקווים אל צבע הרקע

        gl_FragColor.rgb = mix(
          uBackgroundColor,
          gl_FragColor.rgb,
          gridCoverage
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
    uniforms.uNight.value = s.background;

    // הגריד הופך לזהב ונמס יחד עם הגל שעובר בפסל

    uniforms.uWave.value = getWave(s.color);

    if (!mesh.current) return;

    mesh.current.visible = uniforms.uWave.value < 1;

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
