import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useMemo, useEffect } from "react";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import preset from "../../presets/pavilion-view.json" with { type: "json" };
import { settings, times } from "../../animation/portfolioTimeline.js";
import { addDissolve } from "../../shaders/peopleDissolveShader.js";

// שני המודלים הקיימים. כל אדם ב-JSON בוחר אחד מהם

const models = {
  walking: { path: "/models/people/walking-man.glb", scale: 0.01 },
  sitting: { path: "/models/people/sitting-person.glb", scale: 1 },
};

const walkingSpeed = 0.8;

// הטווח בין האדם הקרוב ביותר למצלמה לרחוק ביותר, בסוף הפתיחה

function getDepthRange(viewPoint) {
  const distances = settings.people.map(({ model, position, rotation }) => {
    const walked = model === "walking" ? times.opening[1] * walkingSpeed : 0;

    return new THREE.Vector3(
      position[0] + Math.sin(rotation) * walked,
      position[1],
      position[2] + Math.cos(rotation) * walked,
    ).distanceTo(viewPoint);
  });

  return new THREE.Vector2(Math.min(...distances), Math.max(...distances));
}

function Person({
  scale = 1,
  path,
  position,
  rotation = 0,
  walking = false,
  timeOffset = 0,
  material,
  shadowMaterial,
  introRef,
  clockRef,
}) {
  const group = useRef();

  // טעינת המודל והאנימציות שלו
  const { scene, animations } = useGLTF(path);

  // יצירת עותק עצמאי של הדמות
  const model = useMemo(() => clone(scene), [scene]);

  // מנגנון להפעלת האנימציה של הדמות
  const mixer = useMemo(() => new THREE.AnimationMixer(model), [model]);

  useEffect(() => {
    model.traverse((object) => {
      if (object.isMesh) {
        object.material = material;
        object.customDepthMaterial = shadowMaterial;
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
    };
  }, [model, material, shadowMaterial, mixer, animations, walking]);

  useFrame(() => {
    const time = clockRef.current;

    if (!group.current) return;

    group.current.visible = introRef.current.people > 0;

    // תנועה המסונכרנת עם השעון המרכזי
    if (walking && animations.length > 0) {
      // היסט קטן, כדי שההולכים לא יצעדו באותו קצב בדיוק
      mixer.setTime(time + timeOffset);

      // ההליכה נמשכת עד שכל האנשים התמוססו
      const distance = Math.min(time, times.people[1]) * walkingSpeed;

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
  // גל ההתמוססות משותף לכל האנשים

  const uniforms = useMemo(() => {
    const viewPoint = new THREE.Vector3().fromArray(preset.camera.position);

    return {
      uWave: { value: 0 },
      uWaveWidth: { value: settings.peopleWave.width },
      uViewPoint: { value: viewPoint },
      uDepthRange: { value: getDepthRange(viewPoint) },
      uMistColor: { value: new THREE.Color(settings.peopleWave.mistColor) },
    };
  }, []);

  // חומר שחור אחיד, וחומר נוסף שממוסס גם את הצל

  const material = useMemo(
    () =>
      addDissolve(
        new THREE.MeshStandardMaterial({
          color: "#222222",
          roughness: 0.8,
          transparent: true,
        }),
        uniforms,
      ),
    [uniforms],
  );

  const shadowMaterial = useMemo(
    () => addDissolve(new THREE.MeshDepthMaterial(), uniforms, true),
    [uniforms],
  );

  useFrame(() => {
    uniforms.uWave.value = 1 - introRef.current.people;
  }, -2);

  return (
    <group>
      {settings.people.map((person, i) => (
        <Person
          key={i}
          path={models[person.model].path}
          scale={models[person.model].scale * (person.size ?? 1)}
          position={person.position}
          rotation={person.rotation}
          walking={person.model === "walking"}
          timeOffset={person.timeOffset}
          material={material}
          shadowMaterial={shadowMaterial}
          introRef={introRef}
          clockRef={clockRef}
        />
      ))}
    </group>
  );
}
