import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { settings } from "../../animation/portfolioTimeline.js";

// הילה רכה סביב הכוכב שיוצא מהרשת. Sprite תמיד פונה אל המסך

const spheres = settings.network.spheres;

// עיגול זוהר שדועך מהמרכז החוצה, מצויר פעם אחת

function createHaloTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;

  const context = canvas.getContext("2d");
  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);

  gradient.addColorStop(0, "rgba(255, 226, 160, 1)");
  gradient.addColorStop(0.25, "rgba(255, 200, 117, 0.45)");
  gradient.addColorStop(1, "rgba(255, 200, 117, 0)");

  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);

  return new THREE.CanvasTexture(canvas);
}

function SphereHalo({ lift, clockRef }) {
  const sprite = useRef();
  const texture = useMemo(() => createHaloTexture(), []);

  useFrame(() => {
    const amount = lift.state.current.amount;

    sprite.current.visible = amount > 0.01;
    sprite.current.position.copy(lift.node).add(lift.offset);

    // נשימה איטית של ההילה

    const breathe = 1 + 0.1 * Math.sin(clockRef.current * 3);

    sprite.current.scale.setScalar(spheres.haloSize * amount * breathe);
    sprite.current.material.opacity = amount * 0.8;
  });

  return (
    <sprite ref={sprite} visible={false} renderOrder={3}>
      <spriteMaterial
        map={texture}
        transparent
        depthTest={false}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </sprite>
  );
}

export { SphereHalo };
