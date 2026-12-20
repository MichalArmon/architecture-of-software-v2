import * as THREE from "three";
import { lineVertexShader, lineFragmentShader } from "../../shaders/galaxyLineShaders.js";

// ===== GalaxyCurves =====
function GalaxyCurves({ data, uniforms, lineMaterialRef }) {
  return (
    <mesh frustumCulled={false}>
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
          attach="attributes-aColor"
          args={[data.lineColors, 3]}
        />
        <bufferAttribute
          attach="attributes-aOther"
          args={[data.lineOthers, 3]}
        />
        <bufferAttribute
          attach="attributes-aOtherTarget"
          args={[data.lineOtherTargets, 3]}
        />
        <bufferAttribute
          attach="attributes-aCorner"
          args={[data.lineCorners, 2]}
        />
        <bufferAttribute
          attach="attributes-aFade"
          args={[data.lineFades, 1]}
        />
        <bufferAttribute
          attach="attributes-aWidth"
          args={[data.lineWidths, 1]}
        />
      </bufferGeometry>

      <shaderMaterial
        ref={lineMaterialRef}
        uniforms={uniforms}
        vertexShader={lineVertexShader}
        fragmentShader={lineFragmentShader}
        side={THREE.DoubleSide}
        forceSinglePass
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}

export { GalaxyCurves };
