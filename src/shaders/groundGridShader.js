import { nightFrontFunction } from "./nightFrontShaders.js";

// הקרקע הופכת לגריד: הפונקציה מוסיפה את האפקט לחומר קיים של Three.js.
// הערכים שמשתנים בכל פריים (uniforms) מגיעים מ-Ground.jsx

function addGroundGrid(shader, uniforms) {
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
    uniform vec2 uGridRange;
    uniform float uGridShift;
    uniform vec3 uSettledColor;
    uniform float uGridOpacity;
    uniform float uFade;
    uniform vec2 uFadeDistance;
    uniform float uLineWidth;
    uniform vec3 uGridColor;

    ${nightFrontFunction}
    `,
  );

  shader.fragmentShader = shader.fragmentShader.replace(
    "#include <clipping_planes_fragment>",
    `
    #include <clipping_planes_fragment>

    // הגריד זז מעט מתחת למבנה, כדי לפגוש את הצלעות בשני הקצוות

    vec2 gridPoint = vGroundXZ;

    gridPoint.y -= uGridShift
      * smoothstep(uGridRange.x, uGridRange.y, vGroundXZ.x);

    vec2 gridCoord = (gridPoint - uGridOrigin) / uGridPitch;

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

    // גל הזהב עובר בגריד, והקווים נרגעים אחריו לכחול שקט

    gl_FragColor.rgb = mix(
      gl_FragColor.rgb,
      uGoldColor,
      smoothstep(0.0, 0.5, wavePassed)
    );

    gl_FragColor.rgb = mix(
      gl_FragColor.rgb,
      uSettledColor,
      smoothstep(0.4, 1.0, wavePassed)
    );

    // ריכוך קצות הקווים אל צבע הרקע. הגריד עדין מקווי המבנה,
    // ונמס לגמרי כשהקווים עוזבים את הרצפה

    float gridOpacity =
      mix(1.0, uGridOpacity, smoothstep(0.45, 1.0, uGridProgress));

    gridOpacity = mix(gridOpacity, 1.0, wavePassed) * (1.0 - uFade);

    // רחוק מהמבנה הגריד נמס בהדרגה, בלי קו אופק חד

    gridOpacity *= 1.0 - uGridProgress
      * smoothstep(uFadeDistance.x, uFadeDistance.y, length(vGroundXZ));

    gl_FragColor.rgb = mix(
      uBackgroundColor,
      gl_FragColor.rgb,
      gridCoverage * gridOpacity
    );
    `,
  );
}

export { addGroundGrid };
