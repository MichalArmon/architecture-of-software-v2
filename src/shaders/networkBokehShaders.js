

// ===== networkBokehShaders =====
// BOKEH VERTEX SHADER

const bokehVertexShader = `
  uniform float uTime;

  attribute float aSize;
  attribute float aPhase;

  varying float vTwinkle;

  void main() {
    vec3 p = position;

    p.y += sin(uTime * 0.2 + aPhase) * 0.15;

    vec4 mvPosition =
      modelViewMatrix * vec4(p, 1.0);

    gl_Position =
      projectionMatrix * mvPosition;

    gl_PointSize = clamp(
      aSize * (22.0 / max(1.0, -mvPosition.z)),
      1.0,
      64.0
    );

    vTwinkle =
      0.7 + 0.3 * sin(uTime * 0.7 + aPhase);
  }
`;

// BOKEH FRAGMENT SHADER

const bokehFragmentShader = `
  uniform float uProgress;

  varying float vTwinkle;

  void main() {
    float d = length(
      gl_PointCoord - vec2(0.5)
    );

    float blur =
      pow(
        max(0.0, 1.0 - d * 2.0),
        1.8
      );

    float alpha =
      blur *
      vTwinkle *
      0.55 *
      smoothstep(0.5, 1.0, uProgress);

    if (d > 0.5) discard;

    gl_FragColor = vec4(
      1.0,
      0.76,
      0.38,
      alpha
    );
  }
`;

export { bokehVertexShader, bokehFragmentShader };
