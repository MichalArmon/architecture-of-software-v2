import { Canvas } from "@react-three/fiber";
import { OrbitControls, Grid } from "@react-three/drei";
import ParametricPavilion from "./ParametricPavilion";
import preset from "../presets/pavilion-view.json" with { type: "json" };

function Scene() {
  return (
    <Canvas
      shadows
      camera={{
        position: preset.camera.position,
        fov: preset.camera.fov,
        zoom: preset.camera.zoom,
        near: preset.camera.near,
        far: preset.camera.far,
      }}
      onCreated={({ camera }) => {
        camera.quaternion.fromArray(preset.camera.quaternion);
        camera.updateProjectionMatrix();
      }}
    >
      <color attach="background" args={["#eeeeee"]} />

      <ambientLight
        name="ambientLight"
        intensity={preset.lighting.ambient.intensity}
        color={`#${preset.lighting.ambient.color}`}
      />

      <directionalLight
        name="mainLight"
        position={preset.lighting.directional.position}
        intensity={preset.lighting.directional.intensity}
        color={`#${preset.lighting.directional.color}`}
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

      <OrbitControls makeDefault target={preset.camera.target} />
    </Canvas>
  );
}

export default Scene;
