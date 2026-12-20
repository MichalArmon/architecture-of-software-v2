import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useMemo, useEffect } from "react";
import { clone } from "three/addons/utils/SkeletonUtils.js";

function Person({
  scale = 1,
  path,
  position,
  rotation = 0,
  walking = false,
  introRef,
  clockRef,
}) {
  const group = useRef();

  // טעינת המודל והאנימציות שלו
  const { scene, animations } = useGLTF(path);

  // יצירת עותק עצמאי של הדמות
  const model = useMemo(() => clone(scene), [scene]);

  // חומר שחור אחיד
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#222222",
        roughness: 0.8,
        transparent: true,
      }),
    [],
  );

  // מנגנון להפעלת האנימציה של הדמות
  const mixer = useMemo(() => new THREE.AnimationMixer(model), [model]);

  useEffect(() => {
    model.traverse((object) => {
      if (object.isMesh) {
        object.material = material;
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });

    // הפעלת אנימציית ההליכה, אם קיימת בקובץ
    if (walking && animations.length > 0) {
      mixer.clipAction(animations[0]).play();
    }

    return () => {
      mixer.stopAllAction();
      material.dispose();
    };
  }, [model, material, mixer, animations, walking]);

  useFrame(() => {
    const time = clockRef.current;

    // מידת הנראות מגיעה מהאנימציה המרכזית
    const opacity = introRef.current.people;

    material.opacity = opacity;
    material.depthWrite = opacity === 1;

    if (!group.current) return;

    group.current.visible = opacity > 0;

    // תנועה המסונכרנת עם השעון המרכזי
    if (walking && animations.length > 0) {
      mixer.setTime(time);

      const distance = Math.min(time, 4) * 0.8;

      group.current.position.x = position[0] + Math.sin(rotation) * distance;

      group.current.position.z = position[2] + Math.cos(rotation) * distance;
    }
  }, -2);

  return (
    <group ref={group} position={position} rotation={[0, rotation, 0]}>
      <primitive object={model} scale={scale} />
    </group>
  );
}

export function People({ introRef, clockRef }) {
  return (
    <group>
      {/* האישה ההולכת */}

      <Person
        path="/models/people/walking-man.glb"
        scale={0.01}
        position={[-5, -0.05, -4]}
        rotation={1.4}
        walking
        introRef={introRef}
        clockRef={clockRef}
      />

      {/* האדם היושב */}

      <Person
        path="/models/people/sitting-person.glb"
        position={[2, -0.05, -5.5]}
        rotation={-0.9}
        introRef={introRef}
        clockRef={clockRef}
      />
    </group>
  );
}
