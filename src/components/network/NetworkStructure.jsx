import * as THREE from "three";
import { backgroundVertexShader, backgroundFragmentShader } from "../../shaders/networkBackgroundShaders.js";
import { networkLineVertexShader, networkLineFragmentShader } from "../../shaders/networkLineShaders.js";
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


// ===== NetworkLines =====
function NetworkLines({ data, uniforms, lineMaterial }) {
  return (
    <lineSegments frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[data.linePositions, 3]}
        />
        <bufferAttribute
          attach="attributes-aTarget"
          args={[data.lineTargets, 3]}
        />
        <bufferAttribute
          attach="attributes-aStrength"
          args={[data.lineStrengths, 1]}
        />
      </bufferGeometry>

      <shaderMaterial
        ref={lineMaterial}
        uniforms={uniforms.line}
        vertexShader={networkLineVertexShader}
        fragmentShader={networkLineFragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </lineSegments>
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

export { NetworkBackground, NetworkLines, NetworkSpheres };
