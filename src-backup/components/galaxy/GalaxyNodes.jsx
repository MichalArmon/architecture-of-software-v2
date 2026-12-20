import * as THREE from "three";
import { nodeVertexShader, nodeFragmentShader } from "../../shaders/galaxyNodeShaders.js";

// ===== GalaxyNodes =====
function GalaxyNodes({ data, networkData, uniforms, nodeMaterialRef }) {
  return (
    <points frustumCulled={false} renderOrder={2}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[data.nodePositions, 3]}
        />

        <bufferAttribute
          attach="attributes-aTarget"
          args={[data.nodeTargets, 3]}
        />

        <bufferAttribute
          attach="attributes-aNetworkTarget"
          args={[networkData.targets, 3]}
        />

        <bufferAttribute
          attach="attributes-aColor"
          args={[data.nodeColors, 3]}
        />

        <bufferAttribute
          attach="attributes-aSize"
          args={[data.nodeSizes, 1]}
        />

        <bufferAttribute
          attach="attributes-aPhase"
          args={[data.nodePhases, 1]}
        />
      </bufferGeometry>

      <shaderMaterial
        ref={nodeMaterialRef}
        uniforms={uniforms}
        vertexShader={nodeVertexShader}
        fragmentShader={nodeFragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  );
}

export { GalaxyNodes };
