import { backgroundVertexShader, backgroundFragmentShader } from "../../shaders/networkBackgroundShaders.js";
import { settings } from "../../animation/portfolioTimeline.js";

// ===== NetworkBackground =====
function NetworkBackground({ uniforms, backgroundMaterial }) {
  return (
    <mesh frustumCulled={false} renderOrder={-100}>
      <planeGeometry args={[2, 2]} />

      <shaderMaterial
        ref={backgroundMaterial}
        uniforms={uniforms.background}
        vertexShader={backgroundVertexShader}
        fragmentShader={backgroundFragmentShader}
        transparent
        depthTest={false}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}


// ===== NetworkSpheres =====
function NetworkSpheres({ data, spheresRef, sphereMaterial }) {
  return (
    <instancedMesh
      ref={spheresRef}
      args={[undefined, undefined, data.sphereSizes.length]}
      frustumCulled={false}
      renderOrder={1}
      visible={false}
    >
      <sphereGeometry args={[1, 20, 20]} />

      <meshPhongMaterial
        ref={sphereMaterial}
        color={settings.network.spheres.color}
        emissive={settings.network.spheres.emissive}
        emissiveIntensity={settings.network.spheres.emissiveIntensity}
        shininess={settings.network.spheres.shininess}
        specular={settings.network.spheres.specular}
        transparent
        opacity={0}
        depthWrite={false}
      />
    </instancedMesh>
  );
}

export { NetworkBackground, NetworkSpheres };
