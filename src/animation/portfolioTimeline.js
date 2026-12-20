import settings from "../presets/galaxy-settings.json" with { type: "json" };
import * as THREE from "three";

// כל הזמנים והצבעים מגיעים מה-JSON בלבד

const intro = settings.architectureToGalaxy;

// חישוב התקדמות הדרגתית בין 0 ל-1

const smooth = (time, range) =>
  THREE.MathUtils.smoothstep(
    time,
    range[0],
    Math.max(range[0] + 0.001, range[1]),
  );

// ===== Stage times =====

// ב-JSON שמור רק המשך של כל שלב, בשניות.
// כל שלב מתחיל בדיוק כשהקודם מסתיים

const { durations } = intro;

const openingEnd = durations.opening;
const peopleEnd = openingEnd + durations.peopleFade;
const backgroundEnd = peopleEnd + durations.backgroundChange;
const transformationEnd = backgroundEnd + durations.transformation;
const whiteGridEnd = transformationEnd + durations.whiteGrid;
const introEnd = whiteGridEnd + durations.goldTransition;

// הגלקסיה מתחילה לנוע עוד לפני שהזהב סיים להירגע

const galaxyStart = introEnd - intro.galaxyOverlap;

// סוף הסיפור: הרשת הושלמה

const storyEnd = galaxyStart + getTimelineEnd();

// זמן ההתחלה והסיום של כל שלב

const times = {
  opening: [0, openingEnd],
  people: [openingEnd, peopleEnd],
  godRays: [openingEnd, openingEnd + settings.godRays.fadeDuration],
  // הרקע מתחיל להחשיך יחד עם התמוססות האנשים, ומסיים אחריה
  background: [openingEnd, backgroundEnd],
  transformation: [backgroundEnd, transformationEnd],
  whiteGrid: [transformationEnd, whiteGridEnd],
  gold: [whiteGridEnd, introEnd],
  // המצלמה נעה ברצף לאורך כל קטע הקווים, ושוב בדרך לרשת
  linesCamera: [openingEnd, whiteGridEnd],
  networkCamera: [galaxyStart, galaxyStart + settings.timeline.galaxyMorph[1]],
  particles: [whiteGridEnd + intro.particlesAfterGoldStart, introEnd],
};

// ===== Architecture progress =====

function getIntro(time) {
  // התקדמות משותפת לקרקע ולפסל

  const transformation = smooth(time, times.transformation);

  return {
    // היעלמות האנשים

    people: 1 - smooth(time, times.people),

    // מצב הטרנספורמציה של הקרקע

    ground: 1 - transformation,

    // שינוי צבע הרקע

    background: smooth(time, times.background),

    // חשיפת הגיאומטריה מתחת לקרקע
    // במהלך הטרנספורמציה

    revealBelow: smooth(transformation, [0.6, 1]),

    // שינוי צורת הפסל והקרקע

    shrink: transformation,

    // חיבור הצלעות לקווים בסוף ההצטמצמות

    handoff: smooth(transformation, [0.5, 0.9]),

    // שינוי צבע הקווים והעלמת הגריד

    color: smooth(time, times.gold),

    // הופעת חלקיקי הגלקסיה

    particles: smooth(time, times.particles),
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

export { settings, getIntro, introEnd, galaxyStart, storyEnd, intro, times, getGalaxyProgress };

// ===== Timeline end =====

export function getTimelineEnd(timeline = settings.timeline) {
  return Math.max(
    timeline.initialFade[1],
    timeline.galaxyMorph[1],
    timeline.networkMorph[1],
  );
}
