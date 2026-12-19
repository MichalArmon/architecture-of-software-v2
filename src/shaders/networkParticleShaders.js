

// ===== networkParticleShaders =====
// MOVING PARTICLE VERTEX SHADER

const particleVertexShader = `
  uniform float uTime;

  attribute vec3 aTarget;
  attribute float aPhase;

  void main() {
    float t = fract(
      uTime * 0.25 + aPhase
    );

    vec3 p = mix(position, aTarget, t);

    vec4 mvPosition =
      modelViewMatrix * vec4(p, 1.0);

    gl_Position =
      projectionMatrix * mvPosition;

    gl_PointSize = clamp(
      12.0 * (24.0 / max(1.0, -mvPosition.z)),
      2.0,
      30.0
    );
  }
`;

// MOVING PARTICLE FRAGMENT SHADER

const particleFragmentShader = `
  uniform float uProgress;

  void main() {
    float d = length(
      gl_PointCoord - vec2(0.5)
    );

    float glow =
      1.0 - smoothstep(0.0, 0.5, d);

    float core =
      1.0 - smoothstep(0.05, 0.2, d);

    float alpha =
      (glow * 0.5 + core * 0.8) *
      smoothstep(0.95, 1.0, uProgress);

    if (d > 0.5) discard;

    gl_FragColor = vec4(
      1.0,
      0.9,
      0.6,
      alpha
    );
  }
`;

export { particleVertexShader, particleFragmentShader };
