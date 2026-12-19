import savedSettings from "../presets/galaxy-settings.json" with { type: "json" };
import * as THREE from "three";

// ערכי ברירת מחדל
// ההגדרות מתוך ה-JSON מקבלות עדיפות

const settings = {
  ...savedSettings,

  architectureToGalaxy: {
    people: [4, 4.55],

    ground: [5.75, 8.75],

    solidRibs: [5.75, 8.75],

    glowingLines: [5.75, 8.75],

    lineColor: [9.25, 10.5],

    colorWave: 0.45,

    particles: [9.5, 10.5],

    ...savedSettings.architectureToGalaxy,

    background: {
      startColor: "#eeeeee",
      endColor: "#0B1424",
      startTime: 4.55,
      endTime: 5.75,

      ...savedSettings.architectureToGalaxy?.background,
    },
  },
};

const intro = settings.architectureToGalaxy;

// חישוב התקדמות הדרגתית בין 0 ל-1

const smooth = (time, range) =>
  THREE.MathUtils.smoothstep(
    time,
    range[0],
    Math.max(range[0] + 0.001, range[1]),
  );

// ===== People =====

const peopleRange = intro.people;

// ===== Architecture transformation =====

// הקרקע והפסל מתחילים להשתנות ביחד,
// לאחר שהאנשים נעלמו

const geometryStart = Math.max(
  peopleRange[1],
  intro.ground[0],
  intro.solidRibs[0],
  intro.glowingLines[0],
);

// הקרקע והפסל מסיימים להשתנות ביחד

const geometryEnd = Math.max(
  geometryStart + 0.1,
  intro.ground[1],
  intro.solidRibs[1],
  intro.glowingLines[1],
);

const geometryRange = [geometryStart, geometryEnd];

// ===== Color transformation =====

// שינוי הצבע מתחיל רק לאחר סיום
// הטרנספורמציה האדריכלית

const colorStart = Math.max(geometryEnd, intro.lineColor[0]);

const colorRange = [colorStart, Math.max(colorStart + 0.1, intro.lineColor[1])];

// ===== Particles =====

const dustStart = Math.max(geometryEnd, intro.particles[0]);

const dustRange = [dustStart, Math.max(dustStart + 0.1, intro.particles[1])];

// ===== End of architecture animation =====

const introEnd = Math.max(
  geometryEnd,
  colorRange[1],
  dustRange[1],
  intro.background.endTime,
);

// ===== Architecture progress =====

function getIntro(time) {
  // התקדמות משותפת לקרקע ולפסל

  const transformation = smooth(time, geometryRange);

  return {
    // היעלמות האנשים

    people: 1 - smooth(time, peopleRange),

    // מצב הטרנספורמציה של הקרקע

    ground: 1 - transformation,

    // שינוי צבע הרקע

    background: smooth(time, [
      intro.background.startTime,
      intro.background.endTime,
    ]),

    // חשיפת הגיאומטריה מתחת לקרקע
    // במהלך הטרנספורמציה

    revealBelow: smooth(transformation, [0.6, 1]),

    // שינוי צורת הפסל והקרקע

    shrink: transformation,

    // חיבור הצלעות לקווים בסוף ההצטמצמות

    handoff: smooth(transformation, [0.78, 1]),

    // שינוי צבע הקווים והעלמת הגריד

    color: smooth(time, colorRange),

    // הופעת חלקיקי הגלקסיה

    particles: smooth(time, dustRange),
  };
}

// ===== Galaxy progress =====

function getGalaxyProgress(time) {
  const t = settings.timeline;

  return {
    fade: smooth(time, t.initialFade),
    morph: smooth(time, t.galaxyMorph),
    network: smooth(time, t.networkMorph),
  };
}

export { settings, getIntro, introEnd, intro, peopleRange, getGalaxyProgress };

// ===== Timeline end =====

export function getTimelineEnd(timeline = settings.timeline) {
  return Math.max(
    timeline.initialFade[1],
    timeline.galaxyMorph[1],
    timeline.networkMorph[1],
  );
}
