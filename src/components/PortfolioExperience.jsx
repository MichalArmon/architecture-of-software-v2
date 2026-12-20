import preset from "../presets/pavilion-view.json" with { type: "json" };
import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

import { createPavilionRibs } from "../geometry/createPavilionRibs.js";
import { CameraAnimation } from "./camera/CameraAnimation.jsx";
import { ArchitectureGodRays } from "./architecture/ArchitectureGodRays.jsx";

import {
  getIntro,
  introEnd,
  galaxyStart,
  intro,
  settings,
  times,
  getGalaxyProgress,
} from "../animation/portfolioTimeline.js";

import { Ground } from "./architecture/Ground.jsx";
import { NightSky } from "./architecture/NightSky.jsx";
import { People } from "./architecture/People.jsx";
import { ArchitectureLighting } from "./architecture/ArchitectureLighting.jsx";

import { PavilionGalaxyInitial } from "./galaxy/PavilionGalaxyInitial.jsx";
import { PavilionGalaxyFinal } from "./galaxy/PavilionGalaxyFinal.jsx";

function PortfolioExperience({
  galaxyOnly,
  manualTimeRef,
  startRef,
  buttonRef,
}) {
  // הגיאומטריה המשותפת לכל שלבי האנימציה

  const ribs = useMemo(() => createPavilionRibs(preset), []);

  // השעון המרכזי

  const clockRef = useRef(0);

  // התקדמות השלב האדריכלי

  const introRef = useRef(galaxyOnly ? getIntro(introEnd) : getIntro(0));

  const fadeRef = useRef(0);

  // התקדמות הגלקסיה

  const animation = useRef({
    morph: 0,
    opacity: 0,
  });

  // התקדמות רשת הנתונים

  const networkProgress = useRef(0);

  // צבעי הרקע

  const colors = useMemo(
    () => ({
      start: new THREE.Color(intro.background.startColor),
      end: new THREE.Color(intro.background.endColor),
    }),
    [],
  );

  // מישור החיתוך

  const clipPlane = useMemo(
    () => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.05),
    [],
  );

  const clipEnd = useMemo(
    () =>
      Math.max(0.05, ...ribs.flatMap((r) => r.points.map((p) => -p.y + 0.5))),
    [ribs],
  );

  // עדכון השעון והאנימציה בכל פריים

  useFrame(({ scene }, delta) => {
    if (manualTimeRef) {
      clockRef.current = manualTimeRef.current;
    } else {
      clockRef.current +=
        Math.min(delta, 0.1) * settings.timeline.playbackSpeed;
    }

    if (!galaxyOnly && startRef.current) {
      clockRef.current = Math.max(clockRef.current, times.people[0]);

      startRef.current = false;
    }

    const t = clockRef.current;

    if (buttonRef.current && t >= times.people[0]) {
      buttonRef.current.style.display = "none";
    }

    const s = galaxyOnly ? getIntro(introEnd) : getIntro(t);

    introRef.current = s;

    // צבע הרקע לפני ואחרי. את המעבר עצמו מצייר NightSky

    scene.background.copy(s.background < 1 ? colors.start : colors.end);

    // מישור החיתוך

    clipPlane.constant = THREE.MathUtils.lerp(0.05, clipEnd, s.revealBelow);

    // זמן יחסי לתחילת שלב הגלקסיה

    const localTime = galaxyOnly ? t : Math.max(0, t - galaxyStart);

    const { fade, morph, network } = getGalaxyProgress(localTime);

    fadeRef.current = fade;
    animation.current.opacity = fade;
    animation.current.morph = morph;
    networkProgress.current = network;
  }, -3);

  return (
    <>
      <CameraAnimation
        clockRef={clockRef}
        animation={animation}
        networkProgress={networkProgress}
        galaxyOnly={galaxyOnly}
      />
      {/* Animated sunlight */}
      <ArchitectureGodRays clockRef={clockRef} galaxyOnly={galaxyOnly} />

      <ArchitectureLighting
        clockRef={clockRef}
        introRef={introRef}
        galaxyOnly={galaxyOnly}
      />

      {/* Architecture */}

      {!galaxyOnly && (
        <>
          <NightSky introRef={introRef} colors={colors} />

          <Ground ribs={ribs} introRef={introRef} colors={colors} />

          <People introRef={introRef} clockRef={clockRef} />
        </>
      )}

      {/* Initial Galaxy */}

      <PavilionGalaxyInitial
        ribs={ribs}
        introRef={introRef}
        fadeRef={fadeRef}
        clipPlane={clipPlane}
        galaxyOnly={galaxyOnly}
      />

      {/* Final Galaxy and Network */}

      <PavilionGalaxyFinal
        ribs={ribs}
        animation={animation}
        networkProgress={networkProgress}
        clockRef={clockRef}
      />
    </>
  );
}

export { PortfolioExperience };
