import * as THREE from "three";
import { settings } from "../config/portfolioConfig.js";

// כל זמני הפתיחה הם בשניות מתחילת הפורטפוליו.
const intro = settings.architecture;
const peopleRange = intro.people;

const smooth = (time, range) =>
  THREE.MathUtils.smoothstep(
    time,
    range[0],
    Math.max(range[0] + 0.001, range[1]),
  );

// טווח אחד משותף לקרקע, לצלעות ולקווים.
const geometryStart = Math.max(peopleRange[1], intro.transformation[0]);
const geometryEnd = Math.max(geometryStart + 0.1, intro.transformation[1]);
const geometryRange = [geometryStart, geometryEnd];

// זמן ההשהיה על הגריד קובע גם את טווח תנועת המצלמה.
const colorStart = geometryEnd + Math.max(0, intro.whiteGridDuration);
const gridRange = [geometryEnd, colorStart];
const colorRange = [
  colorStart,
  colorStart + Math.max(0.1, intro.goldTransitionDuration),
];

const dustStart = Math.max(
  geometryEnd,
  colorStart + intro.particlesAfterGoldStart[0],
);
const dustRange = [
  dustStart,
  Math.max(dustStart + 0.1, colorStart + intro.particlesAfterGoldStart[1]),
];

const introEnd = Math.max(
  geometryEnd,
  colorRange[1],
  dustRange[1],
  intro.background.endTime,
);

// כל התקדמות האנימציות האדריכליות מחושבת כאן.
function getIntro(time) {
  const transformation = smooth(time, geometryRange);
  const ground = 1 - transformation;

  const openingCamera = settings.cameraAnimation;
  const gridCamera = settings.gridCameraAnimation;
  const sun = settings.sunAnimation;
  const rays = settings.godRays;

  const enterGrid = intro.whiteGridDuration > 0
    ? smooth(time, gridRange)
    : (time >= geometryEnd ? 1 : 0);
  const exitGrid = gridCamera.returnToSavedView
    ? smooth(time, [colorStart, introEnd])
    : 0;

  return {
    people: 1 - smooth(time, peopleRange),
    ground,
    background: smooth(time, [
      intro.background.startTime,
      intro.background.endTime,
    ]),
    revealBelow: smooth(transformation, intro.revealBelowRange),
    shrink: transformation,
    handoff: smooth(transformation, intro.handoffRange),
    color: smooth(time, colorRange),
    particles: smooth(time, dustRange),

    // המצלמה והתאורה מקבלות ערכים מהשעון המרכזי.
    openingCamera: openingCamera.enabled
      ? 1 - smooth(time, [openingCamera.startTime, openingCamera.endTime])
      : 0,
    gridCamera: gridCamera.enabled ? enterGrid * (1 - exitGrid) : 0,
    sun: sun.enabled
      ? smooth(time, [sun.startTime, sun.endTime]) * ground
      : 0,
    godRays: rays.enabled ? 1 - smooth(time, rays.fadeOut) : 0,
  };
}

// הזמנים של שלב הנתונים והרשת יחסיים לסיום הפתיחה.
function getGalaxyProgress(time) {
  const t = settings.timeline;
  return {
    fade: smooth(time, t.initialFade),
    morph: smooth(time, t.galaxyMorph),
    network: smooth(time, t.networkMorph),
  };
}

function getTimelineEnd(timeline = settings.timeline) {
  return Math.max(
    timeline.initialFade[1],
    timeline.galaxyMorph[1],
    timeline.networkMorph[1],
  );
}

export {
  getIntro, introEnd, intro, peopleRange, getGalaxyProgress, getTimelineEnd,
  geometryRange, gridRange, colorRange, dustRange,
};
