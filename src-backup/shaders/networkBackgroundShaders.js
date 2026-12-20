

// ===== networkBackgroundShaders =====
// ATMOSPHERIC BACKGROUND SHADER

const backgroundVertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;

    gl_Position = vec4(
      position.xy,
      0.9999,
      1.0
    );
  }
`;

const backgroundFragmentShader = `
  uniform float uProgress;

  varying vec2 vUv;

  void main() {
    vec3 darkBlue = vec3(
      0.025,
      0.045,
      0.085
    );

    vec3 teal = vec3(
      0.015,
      0.18,
      0.24
    );

    float glowA = exp(
      -length(
        vUv - vec2(0.2, 0.35)
      ) * 3.8
    );

    float glowB = exp(
      -length(
        vUv - vec2(0.8, 0.65)
      ) * 4.5
    );

    vec3 color =
      darkBlue +
      teal * glowA * 0.7 +
      teal * glowB * 0.35;

    float alpha =
      smoothstep(0.2, 1.0, uProgress);

    gl_FragColor = vec4(color, alpha);
  }
`;

export { backgroundVertexShader, backgroundFragmentShader };
