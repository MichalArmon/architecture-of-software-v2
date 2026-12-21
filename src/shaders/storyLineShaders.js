// הקווים של הסיפור. כל מקטע הוא פס דק שפונה תמיד אל המסך,
// ולכן אפשר לקבוע את העובי שלו בפיקסלים

const storyLineVertexShader = `
  uniform float uMorph;
  uniform float uNetwork;
  uniform float uOpacity;
  uniform float uWave;
  uniform float uWaveWidth;
  uniform vec2 uWaveBounds;
  uniform vec2 uResolution;
  uniform float uPixelRatio;
  uniform float uGlowSize;

  // הכוכב שיוצא מהרשת (useSphereLift): איפה הוא היה, וכמה הוא זז

  uniform vec3 uLiftNode;
  uniform vec3 uLiftOffset;

  // המקום בתוך הפס: x = צד (מינוס 1 עד 1), y = תחילת המקטע או סופו

  attribute vec2 aCorner;

  attribute vec3 lineStart;
  attribute vec3 lineEnd;
  attribute vec3 galaxyStart;
  attribute vec3 galaxyEnd;
  attribute vec3 networkStart;
  attribute vec3 networkEnd;
  attribute vec3 color;
  attribute vec2 fade;
  attribute float order;

  varying vec3 vColor;
  varying float vFade;
  varying float vPassed;
  varying float vDistance;
  varying float vNetwork;

  // אותה תנועה של הנקודות הזוהרות ב-galaxyNodeShaders

  vec3 travel(vec3 line, vec3 galaxy, vec3 network) {
    // קצה שיושב על הכוכב שיצא זז איתו, והקו נמתח כמו גומייה

    network += uLiftOffset * (1.0 - step(0.001, distance(network, uLiftNode)));

    vec3 p = mix(mix(line, galaxy, uMorph), network, vNetwork);

    p.y += sin(uMorph * 3.14159) * 1.5;

    return (modelViewMatrix * vec4(p, 1.0)).xyz;
  }

  void main() {
    // הקווים מתחברים לנודים בזה אחר זה, ולא כולם יחד

    vNetwork = smoothstep(order * 0.6, order * 0.6 + 0.4, uNetwork);

    vec3 a = travel(lineStart, galaxyStart, networkStart);
    vec3 b = travel(lineEnd, galaxyEnd, networkEnd);

    // קיצור מקטעים שעוברים מאחורי המצלמה

    float near = -0.2;

    if (a.z > near && b.z > near) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }

    if (a.z > near) a = mix(a, b, (a.z - near) / (a.z - b.z));
    if (b.z > near) b = mix(b, a, (b.z - near) / (b.z - a.z));

    vec4 clipA = projectionMatrix * vec4(a, 1.0);
    vec4 clipB = projectionMatrix * vec4(b, 1.0);

    vec2 direction =
      (clipB.xy / clipB.w - clipA.xy / clipA.w) * uResolution;

    vec2 normal = vec2(-direction.y, direction.x)
      / max(length(direction), 0.0001);

    vec4 clip = mix(clipA, clipB, aCorner.y);

    vDistance = aCorner.x * uGlowSize;

    clip.xy += normal * vDistance * uPixelRatio * 2.0 / uResolution * clip.w;

    gl_Position = clip;

    // גל הזהב, לפי המיקום המקורי לאורך המבנה

    float x = mix(lineStart.x, lineEnd.x, aCorner.y);

    float wavePosition = clamp(
      (x - uWaveBounds.x) / (uWaveBounds.y - uWaveBounds.x), 0.0, 1.0
    );

    float waveStart = wavePosition * (1.0 - uWaveWidth);

    vPassed = smoothstep(waveStart, waveStart + uWaveWidth, uWave);

    vColor = color;
    // קטעי הרצפה צומחים מבסיס הצלע, ונאספים אליו כשהקווים מתחילים לזוז.
    // הצלע עצמה (fade = 1) לא מושפעת

    float pull = max(1.0 - uOpacity, uMorph);

    vFade = pow(mix(fade.x, fade.y, aCorner.y), 1.0 + pull * 40.0);
  }
`;

const storyLineFragmentShader = `
  uniform float uOpacity;
  uniform float uWidth;
  uniform float uGlow;
  uniform float uGlowSize;
  uniform vec3 uNetworkColor;

  varying vec3 vColor;
  varying float vFade;
  varying float vPassed;
  varying float vDistance;
  varying float vNetwork;

  void main() {
    float d = abs(vDistance);

    // ברשת הקווים דקים ושקטים יותר, כדי שהנודים יבלטו

    float width = mix(uWidth, 1.0, vNetwork);
    float core = 1.0 - smoothstep(width * 0.5 - 0.5, width * 0.5 + 0.5, d);

    // הילה רכה שנדלקת עם הזהב, ומתחזקת בחזית הגל

    float edge = 1.0 - smoothstep(0.5, 1.0, d / uGlowSize);
    float flash = 4.0 * vPassed * (1.0 - vPassed);
    float glow = exp(-d * 0.9) * edge * uGlow * (vPassed + flash)
      * mix(1.0, 0.3, vNetwork);

    // לבן ← צבע הצלע ← צבע הרשת

    vec3 color = mix(vec3(1.0), vColor, vPassed);

    color = mix(color, uNetworkColor, vNetwork);

    // הקו נחלש מעט בדרך אל הרשת

    float travelFade = 1.0 - 0.6 * sin(vNetwork * 3.14159);

    float alpha = (core * mix(1.0, 0.6, vNetwork) + glow)
      * travelFade * vFade * uOpacity;

    gl_FragColor = vec4(color, alpha);
  }
`;

export { storyLineVertexShader, storyLineFragmentShader };
