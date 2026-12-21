

// ===== galaxyShaders =====
// NODE VERTEX SHADER

const nodeVertexShader = `
  uniform float uTime;
  uniform float uMorph;
  uniform float uOpacity;
  uniform float uNetwork;

  // הכוכב שיוצא מהרשת (useSphereLift)

  uniform vec3 uLiftNode;
  uniform vec3 uLiftOffset;

  attribute vec3 aTarget;
  attribute vec3 aNetworkTarget;
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aPhase;

  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec3 p = mix(position, aTarget, uMorph);

    vec3 network = aNetworkTarget
      + uLiftOffset * (1.0 - step(0.001, distance(aNetworkTarget, uLiftNode)));

    p = mix(p, network, uNetwork);

    p.y += sin(uMorph * 3.14159) * 1.5;

    vColor = aColor;

    vTwinkle =
      0.7 + 0.3 * sin(uTime * 1.8 + aPhase);

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);

    gl_Position = projectionMatrix * mvPosition;

    gl_PointSize = clamp(
      aSize * (24.0 / max(1.0, -mvPosition.z)),
      1.0,
      48.0
    );
  }
`;

// NODE FRAGMENT SHADER

const nodeFragmentShader = `
  uniform float uOpacity;

  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));

    float glow = 1.0 - smoothstep(0.0, 0.5, d);
    float core = 1.0 - smoothstep(0.08, 0.2, d);

    float alpha =
      (glow * 0.45 + core * 0.85) * vTwinkle;

    vec3 color = mix(
      vColor,
      vec3(1.0, 0.94, 0.8),
      core * 0.6
    );

    if (d > 0.5) discard;

    gl_FragColor = vec4(
      color,
      alpha * uOpacity
    );
  }
`;

// GALAXY LINE SHADERS
// Each segment is a narrow screen-space ribbon, so the width is controllable.

export { nodeVertexShader, nodeFragmentShader };
