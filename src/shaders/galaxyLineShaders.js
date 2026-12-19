

const lineVertexShader = `
  uniform float uMorph;
  uniform vec2 uResolution;
  uniform float uPixelRatio;

  attribute vec3 aTarget;
  attribute vec3 aOther;
  attribute vec3 aOtherTarget;
  attribute vec3 aColor;
  attribute vec2 aCorner;
  attribute float aFade;
  attribute float aWidth;

  varying vec3 vColor;
  varying float vFade;
  varying float vSide;

  void main() {
    vec3 p = mix(position, aTarget, uMorph);
    vec3 other = mix(aOther, aOtherTarget, uMorph);

    float lift = sin(uMorph * 3.14159) * 1.5;
    p.y += lift;
    other.y += lift;

    vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    vec4 otherClip =
      projectionMatrix * modelViewMatrix * vec4(other, 1.0);

    vec2 screen = clip.xy / max(clip.w, 0.001);
    vec2 otherScreen = otherClip.xy / max(otherClip.w, 0.001);
    vec2 direction = (otherScreen - screen) * uResolution;
    direction *= aCorner.y;

    vec2 normal = vec2(-direction.y, direction.x) /
      max(length(direction), 0.0001);

    float width = aWidth * mix(0.25, 1.0, sqrt(aFade));
    vec2 offset = normal * aCorner.x * width * uPixelRatio
      * 2.0 / uResolution;

    clip.xy += offset * clip.w;
    gl_Position = clip;

    vColor = aColor;
    vFade = aFade;
    vSide = aCorner.x;
  }
`;

const lineFragmentShader = `
  uniform float uOpacity;
  uniform float uNetwork;

  varying vec3 vColor;
  varying float vFade;
  varying float vSide;

  void main() {
    float d = abs(vSide);

    // Bright, fine core surrounded by a soft halo.
    float core = 1.0 - smoothstep(0.08, 0.34, d);
    float halo = exp(-d * d * 5.0)
      * (1.0 - smoothstep(0.75, 1.0, d));

    float alpha = (core * 0.48 + halo * 0.14)
      * vFade * uOpacity * (1.0 - uNetwork);

    vec3 color = mix(vColor, vec3(1.0, 0.94, 0.8), core * 0.18);

    gl_FragColor = vec4(color, alpha);
  }
`;

export { lineVertexShader, lineFragmentShader };
