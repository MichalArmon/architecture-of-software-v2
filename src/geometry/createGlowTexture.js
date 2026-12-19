import * as THREE from "three";

// ===== createGlowTexture =====
function createGlowTexture() {
  const size = 64;

  const pixels = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x - (size - 1) / 2) / (size / 2);

      const dy = (y - (size - 1) / 2) / (size / 2);

      const distance = Math.sqrt(dx * dx + dy * dy);

      const glow = Math.exp(-distance * distance * 6) * 0.4;

      const core = Math.exp(-distance * distance * 30) * 0.8;

      const alpha = distance < 1 ? Math.min(1, glow + core) : 0;

      const index = (y * size + x) * 4;

      pixels[index] = 255;
      pixels[index + 1] = 255;
      pixels[index + 2] = 255;
      pixels[index + 3] = alpha * 255;
    }
  }

  const texture = new THREE.DataTexture(pixels, size, size, THREE.RGBAFormat);

  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;

  return texture;
}

export { createGlowTexture };
