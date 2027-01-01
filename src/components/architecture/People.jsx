import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useMemo, useEffect } from "react";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import preset from "../../presets/pavilion-view.json" with { type: "json" };
import { settings } from "../../animation/portfolioTimeline.js";
import { getPathLength, getWalkPoint } from "../../animation/walkPath.js";
import { addDissolve } from "../../shaders/peopleDissolveShader.js";

// שני המודלים הקיימים. כל אדם ב-JSON בוחר אחד מהם

const models = {
  walking: { path: "/models/people/walking-man-light.glb", scale: 0.01 },
  sitting: { path: "/models/people/sitting-person-light.glb", scale: 1 },
};

const walkingSpeed = 0.8;

// הטווח בין הנקודה הקרובה ביותר למצלמה שאדם יכול להגיע אליה לבין הרחוקה

function getDepthRange(viewPoint) {
  const distances = settings.people.flatMap((person) => {
    if (!person.walkLength) {
      return new THREE.Vector3().fromArray(person.position).distanceTo(viewPoint);
    }

    // מי שהולך: בודקים 40 נקודות לאורך המסלול שלו

    return Array.from({ length: 40 }, (_, i) => {
      const { x, z } = getWalkPoint(person, (getPathLength(person) * i) / 40);

      return new THREE.Vector3(x, person.position[1], z).distanceTo(viewPoint);
    });
  });

  return new THREE.Vector2(Math.min(...distances), Math.max(...distances));
}

function Person({
  scale = 1,
  path,
  person,
  material,
  shadowMaterial,
  introRef,
  clockRef,
}) {
  const { position, rotation = 0, timeOffset = 0 } = person;
  const walking = person.model === "walking";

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
    if (!group.current) return;

    group.current.visible = introRef.current.people > 0;

    // ההליכה נמשכת גם כשהסיפור מחכה לגלילה

    if (walking && animations.length > 0) {
      // timeOffset: כמה שניות האדם כבר הולך כשהאתר נפתח. כך כל אחד מתחיל במקום אחר

      const time = clockRef.current + timeOffset;

      mixer.setTime(time);

      const { x, z, angle } = getWalkPoint(person, time * walkingSpeed);

      group.current.position.x = x;
      group.current.position.z = z;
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

      // צבע לפי מרחק מהמבט הפותח: near עד distance[0] מטרים, far מ-distance[1]

      uOpeningPoint: { value: new THREE.Vector3().fromArray(settings.cameraViews.opening.position) },
      uColorDistance: { value: new THREE.Vector2().fromArray(settings.peopleColor.distance) },
      uNearColor: { value: new THREE.Color(settings.peopleColor.near) },
      uFarColor: { value: new THREE.Color(settings.peopleColor.far) },
    };
  }, []);

  // חומר כהה אחיד, וחומר נוסף שממוסס גם את הצל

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
          person={person}
          material={material}
          shadowMaterial={shadowMaterial}
          introRef={introRef}
          clockRef={clockRef}
        />
      ))}
    </group>
  );
}
