// דמדומים: החושך יורד בעדינות מראש המסך אל האופק,
// וממשיך על הקרקע מהרחוק אל הקרוב.
// אותה פונקציה משמשת את השמיים ואת הקרקע, ולכן התנועה רציפה

const nightFrontFunction = `
  // 0 = עדיין יום בכיוון הזה, 1 = כבר לילה

  float getNight(vec3 direction, float progress, float softness) {
    // 0 בראש המסך, 1 בתחתית
    float height = clamp((0.6 - asin(direction.y)) / 0.95, 0.0, 1.0);

    float front = progress * (1.0 + softness);

    return 1.0 - smoothstep(front - softness, front, height);
  }
`;

const nightSkyVertexShader = `
  varying vec3 vDirection;

  void main() {
    vDirection = position;

    // השמיים מסתובבים עם המצלמה אבל לא מתקרבים אליה
    gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  }
`;

const nightSkyFragmentShader = `
  varying vec3 vDirection;

  uniform float uProgress;
  uniform float uSoftness;
  uniform vec3 uDayColor;
  uniform vec3 uDuskColor;
  uniform vec3 uNightColor;

  ${nightFrontFunction}

  void main() {
    float night = getNight(normalize(vDirection), uProgress, uSoftness);

    // יום, אחר כך כחול רך של דמדומים, ואז לילה

    vec3 color = mix(uDayColor, uDuskColor, smoothstep(0.0, 0.6, night));
    color = mix(color, uNightColor, smoothstep(0.35, 1.0, night));

    gl_FragColor = vec4(color, 1.0);

    #include <colorspace_fragment>
  }
`;

export { nightFrontFunction, nightSkyVertexShader, nightSkyFragmentShader };
