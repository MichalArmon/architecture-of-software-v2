import * as THREE from "three";
import { bokehVertexShader, bokehFragmentShader } from "../../shaders/networkBokehShaders.js";
import { particleVertexShader, particleFragmentShader } from "../../shaders/networkParticleShaders.js";

// ===== NetworkBokeh =====
function NetworkBokeh({ data, uniforms, bokehMaterial }) {
  return (
    <points frustumCulled={false} renderOrder={1}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[data.bokehPositions, 3]}
        />
        <bufferAttribute
          attach="attributes-aSize"
          args={[data.bokehSizes, 1]}
        />
        <bufferAttribute
          attach="attributes-aPhase"
          args={[data.bokehPhases, 1]}
        />
      </bufferGeometry>

      <shaderMaterial
        ref={bokehMaterial}
        uniforms={uniforms.bokeh}
        vertexShader={bokehVertexShader}
        fragmentShader={bokehFragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  );
}


// ===== NetworkParticles =====
function NetworkParticles({ data, uniforms, particleMaterial }) {
  return (
    <points frustumCulled={false} renderOrder={3}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[data.particlePositions, 3]}
        />
        <bufferAttribute
          attach="attributes-aTarget"
          args={[data.particleTargets, 3]}
        />
        <bufferAttribute
          attach="attributes-aPhase"
          args={[data.particlePhases, 1]}
        />
      </bufferGeometry>

      <shaderMaterial
        ref={particleMaterial}
        uniforms={uniforms.particle}
        vertexShader={particleVertexShader}
        fragmentShader={particleFragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  );
}

export { NetworkBokeh, NetworkParticles };
