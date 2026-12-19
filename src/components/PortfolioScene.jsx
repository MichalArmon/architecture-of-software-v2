import preset from "../presets/pavilion-view.json" with { type: "json" };
import { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { intro } from "../animation/portfolioTimeline.js";
import { PortfolioExperience } from "./PortfolioExperience.jsx";

export default function PortfolioScene({ manualTimeRef }) {
  const params = new URLSearchParams(window.location.search);

  const galaxyOnly = params.get("galaxy") === "1";

  const previewTime =
    params.has("time") && Number.isFinite(Number(params.get("time")));

  const previewRef = useRef(Math.max(0, Number(params.get("time")) || 0));

  const startRef = useRef(false);
  const buttonRef = useRef();

  return (
    <>
      <Canvas
        shadows="percentage"
        camera={{
          position: preset.camera.position,
          fov: preset.camera.fov,
          zoom: preset.camera.zoom,
          near: preset.camera.near,
          far: preset.camera.far,
        }}
        onCreated={({ camera, gl }) => {
          camera.position.fromArray(preset.camera.position);
          camera.quaternion.fromArray(preset.camera.quaternion);
          camera.updateProjectionMatrix();

          gl.localClippingEnabled = true;
        }}
      >
        {/* Background */}

        <color
          attach="background"
          args={[
            galaxyOnly
              ? intro.background.endColor
              : intro.background.startColor,
          ]}
        />

        {/* Ambient lighting */}

        <ambientLight
          intensity={preset.lighting.ambient.intensity}
          color={"#" + preset.lighting.ambient.color}
        />

        {/* Portfolio experience */}

        <PortfolioExperience
          galaxyOnly={galaxyOnly}
          manualTimeRef={previewTime ? previewRef : manualTimeRef}
          startRef={startRef}
          buttonRef={buttonRef}
        />
      </Canvas>

      {!galaxyOnly && !previewTime && (
        <button
          ref={buttonRef}
          onClick={() => {
            startRef.current = true;
            buttonRef.current.style.display = "none";
          }}
          style={{
            position: "fixed",
            left: "50%",
            bottom: 32,
            transform: "translateX(-50%)",
            padding: "10px 24px",
            border: "1px solid #737373",
            borderRadius: 30,
            background: "#eeeeee",
            color: "#232323",
            cursor: "pointer",
            fontFamily: "inherit",
            fontSize: 13,
            letterSpacing: 1,
          }}
        >
          Begin
        </button>
      )}
    </>
  );
}
