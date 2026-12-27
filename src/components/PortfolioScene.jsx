import preset from "../presets/pavilion-view.json" with { type: "json" };
import { useRef } from "react";
import { useIsOnScreen } from "../animation/useIsOnScreen.js";
import { Canvas } from "@react-three/fiber";
import { intro } from "../animation/portfolioTimeline.js";
import { PortfolioExperience } from "./PortfolioExperience.jsx";

export default function PortfolioScene({ manualTimeRef, storyRef, overlayRef }) {
  const params = new URLSearchParams(window.location.search);

  const galaxyOnly = params.get("galaxy") === "1";

  const previewTime =
    params.has("time") && Number.isFinite(Number(params.get("time")));

  const previewRef = useRef(Math.max(0, Number(params.get("time")) || 0));

  // כשקוראים את האזורים שמתחתיה הסצנה לא נראית, ולכן היא מפסיקה לצייר

  const isOnScreen = useIsOnScreen(storyRef);

  return (
    <Canvas
      frameloop={isOnScreen ? "always" : "never"}
      shadows="variance"
      // הסצנה דבוקה למסך, ולכן אין צורך למדוד אותה מחדש בכל גלילה
      resize={{ scroll: false }}
      // גרירה אופקית מסובבת את הרשת, ותנועה אנכית ממשיכה לגלול
      style={{ touchAction: "pan-y" }}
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
        storyRef={storyRef}
        overlayRef={overlayRef}
      />
    </Canvas>
  );
}
