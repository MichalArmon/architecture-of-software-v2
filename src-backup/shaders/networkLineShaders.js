

// ===== networkLineShaders =====
// NETWORK LINE VERTEX SHADER

const networkLineVertexShader = `
  uniform float uProgress;

  attribute vec3 aTarget;
  attribute float aStrength;

  varying float vStrength;

  void main() {
    vec3 p = mix(position, aTarget, uProgress);

    vStrength = aStrength;

    gl_Position =
      projectionMatrix *
      modelViewMatrix *
      vec4(p, 1.0);
  }
`;

// NETWORK LINE FRAGMENT SHADER

const networkLineFragmentShader = `
  uniform float uProgress;

  varying float vStrength;

  void main() {
    float alpha =
      smoothstep(0.0, 0.8, uProgress) *
      0.65 *
      vStrength;

    gl_FragColor = vec4(
      1.0,
      0.72,
      0.35,
      alpha
    );
  }
`;

export { networkLineVertexShader, networkLineFragmentShader };
