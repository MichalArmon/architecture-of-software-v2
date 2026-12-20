import { Line } from "@react-three/drei";

function PavilionRibs({ ribs, ribColor, lineOpacity, ribOpacity }) {
  return (
    <group>
      {ribs.map((rib) => (
        <group key={rib.id}>
          {/* Lines */}

          {lineOpacity > 0 && (
            <Line
              points={rib.points}
              color="black"
              lineWidth={2}
              transparent={lineOpacity < 1}
              opacity={lineOpacity}
              depthWrite={lineOpacity === 1}
            />
          )}

          {/* Solid ribs */}

          {ribOpacity > 0 && (
            <mesh castShadow={ribOpacity > 0.5} receiveShadow>
              <extrudeGeometry args={rib.geometryArgs} />

              <meshStandardMaterial
                color={ribColor}
                roughness={0.6}
                metalness={0}
                transparent={ribOpacity < 1}
                opacity={ribOpacity}
                depthWrite={ribOpacity === 1}
              />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}

export default PavilionRibs;
