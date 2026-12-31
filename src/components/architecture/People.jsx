import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useMemo, useEffect } from "react";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import preset from "../../presets/pavilion-view.json" with { type: "json" };
import { settings } from "../../animation/portfolioTimeline.js";
import { addDissolve } from "../../shaders/peopleDissolveShader.js";

// שני המודלים הקיימים. כל אדם ב-JSON בוחר אחד מהם

const models = {
  walking: { path: "/models/people/walking-man.glb", scale: 0.01 },
  sitting: { path: "/models/people/sitting-person-light.glb", scale: 1 },
};

const walkingSpeed = 0.8;

// הטווח בין הנקודה הקרובה ביותר למצלמה שאדם יכול להגיע אליה לבין הרחוקה

function getDepthRange(viewPoint) {
  const distances = settings.people.flatMap((person) => {
    const { position, rotation, walkRadius = 0 } = person;

    // מי שהולך מקיף את מרכז המעגל שלו, ומי שיושב נשאר במקום

    const distance = new THREE.Vector3(
      position[0] + Math.cos(rotation) * walkRadius,
      position[1],
      position[2] - Math.sin(rotation) * walkRadius,
    ).distanceTo(viewPoint);

    return [distance - Math.abs(walkRadius), distance + Math.abs(walkRadius)];
  });

  return new THREE.Vector2(Math.min(...distances), Math.max(...distances));
}

function Person({
  scale = 1,
  path,
  position,
  rotation = 0,
  walking = false,
  walkRadius = 3,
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

    // ההליכה נמשכת גם כשהסיפור מחכה לגלילה
    if (walking && animations.length > 0) {
      // היסט קטן, כדי שההולכים לא יצעדו באותו קצב בדיוק
      mixer.setTime(time + timeOffset);

      // הליכה במעגל רחב, כדי שאפשר יהיה להמשיך ללכת בלי לצאת מהתמונה.
      // רדיוס חיובי פונה לצד אחד, ושלילי לצד השני
      const angle = rotation + (time * walkingSpeed) / walkRadius;

      group.current.position.x =
        position[0] + walkRadius * (Math.cos(rotation) - Math.cos(angle));

      group.current.position.z =
        position[2] + walkRadius * (Math.sin(angle) - Math.sin(rotation));

      group.current.rotation.y = angle;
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
          walkRadius={person.walkRadius}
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
