import { Canvas } from "@react-three/fiber";
import { OrbitControls, Grid } from "@react-three/drei";
import ParametricPavilion from "./ParametricPavilion";

function Scene() {
  return (
    <Canvas shadows camera={{ position: [12, 8, 16], fov: 45 }}>
      <color attach="background" args={["#eeeeee"]} />

      <ambientLight name="ambientLight" intensity={0.5} />

      <directionalLight
        name="mainLight"
        position={[5, 12, 8]}
        intensity={3}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-camera-far={50}
        shadow-normalBias={0.02}
      />

      {/* Ground */}

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.05, 0]}
        receiveShadow
      >
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#eeeeee" />
      </mesh>

      <Grid args={[30, 30]} />

      <ParametricPavilion />

      <OrbitControls makeDefault />
    </Canvas>
  );
}

export default Scene;
