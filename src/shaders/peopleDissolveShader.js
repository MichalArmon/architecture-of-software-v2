// האנשים מתמוססים כמו ערפל, בגל שמתקדם מהקרוב למצלמה אל הרחוק.
// הפונקציה מוסיפה את האפקט לחומר קיים של Three.js

// הדמות עצמה. קודם הצבע: כהה מקרוב ואפור בהיר מרחוק, כמו אוויר שמבהיר את מה שרחוק.
// המרחק נמדד מהמבט הפותח, ולכן הצבע לא משתנה כשהמצלמה זזה.
// אחר כך ההתמוססות: מתבהרת בעדינות והופכת לשקופה

const mistEffect = `
  #include <tonemapping_fragment>

  float farness = smoothstep(
    uColorDistance.x,
    uColorDistance.y,
    distance(vPersonPosition, uOpeningPoint)
  );

  gl_FragColor.rgb = gl_FragColor.rgb * 0.5 + mix(uNearColor, uFarColor, farness);

  gl_FragColor.rgb = mix(gl_FragColor.rgb, uMistColor, dissolved * 0.7);
  gl_FragColor.a *= 1.0 - dissolved;
`;

// הצל: מפת צללים לא מכירה שקיפות, ולכן הוא מתדלל בגרגרים זעירים
// שריכוך הצל מטשטש למעבר חלק

const shadowEffect = `
  vec3 cell = floor(vPersonPosition * 60.0);
  float grain = fract(sin(dot(cell, vec3(12.99, 78.23, 37.72))) * 43758.55);

  if (grain < dissolved) {
    discard;
  }
`;

function addDissolve(material, uniforms, isShadow = false) {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);

    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `
        #include <common>
        varying vec3 vPersonPosition;
        `,
      )
      .replace(
        "#include <project_vertex>",
        `
        #include <project_vertex>
        vPersonPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;
        `,
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `
        #include <common>
        varying vec3 vPersonPosition;

        uniform float uWave;
        uniform float uWaveWidth;
        uniform vec3 uViewPoint;
        uniform vec2 uDepthRange;
        uniform vec3 uMistColor;

        uniform vec3 uOpeningPoint;
        uniform vec2 uColorDistance;
        uniform vec3 uNearColor;
        uniform vec3 uFarColor;
        `,
      )
      .replace(
        "#include <clipping_planes_fragment>",
        `
        #include <clipping_planes_fragment>

        // העומק קובע מי מתמוסס קודם: 0 = הכי קרוב, 1 = הכי רחוק

        float personDepth = clamp(
          (distance(vPersonPosition, uViewPoint) - uDepthRange.x)
            / (uDepthRange.y - uDepthRange.x),
          0.0,
          1.0
        );

        float dissolveStart = personDepth * (1.0 - uWaveWidth);

        float dissolved = smoothstep(
          dissolveStart,
          dissolveStart + uWaveWidth,
          uWave
        );

        if (dissolved >= 1.0) {
          discard;
        }

        ${isShadow ? shadowEffect : ""}
        `,
      )
      .replace("#include <tonemapping_fragment>", mistEffect);
  };

  return material;
}

export { addDissolve };
