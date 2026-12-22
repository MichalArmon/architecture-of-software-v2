import * as THREE from "three";
import { settings, times, galaxyStart, storyEnd } from "./portfolioTimeline.js";

// הקשר בין הגלילה לשעון: כל גלילה מפעילה קטע שלם, שרץ לבד עד התחנה הבאה.
// 1: יציאה מתוך המבנה (Space). 2: הקווים והגריד (Geometry).
// 3: הגלקסיה (Data). 4: הקווים מתחברים לנודים (Systems)

// הגלקסיה שלמה, רגע לפני שהיא מתחילה להפוך לרשת

const galaxyReady = galaxyStart + settings.timeline.networkMorph[0];

const storyStops = [0, times.opening[1], galaxyStart, galaxyReady, storyEnd];

// playbackSpeed: מהירות לכל אחת מהגלילות. 1 = זמן אמת, 3 = פי שלושה

const { playbackSpeed, catchUpSpeed } = settings.scroll;

// כמה זמן (באלפיות שנייה) תחנה שהגלגלת ביקשה תקפה, עד שהדף מגיע אליה

const wheelTargetLife = 1500;

// באיזו תחנה הדף עומד עכשיו. כל תחנה תופסת גובה של מסך אחד.
// אחרי גלילה בגלגלת, useStepScroll רושם את התחנה הבאה ב-data-target,
// והסיפור יוצא לדרך מיד, בלי לחכות שהדף יגלול עד חצי הדרך

function getStopIndex(storyElement) {
  const { top, height } = storyElement.getBoundingClientRect();

  const screenHeight = height / storyStops.length;

  const scrolledStop = THREE.MathUtils.clamp(
    Math.round(-top / screenHeight),
    0,
    storyStops.length - 1,
  );

  const { target, targetTime } = storyElement.dataset;

  const isTargetFresh =
    target !== undefined && performance.now() - targetTime < wheelTargetLife;

  // הדף הגיע לתחנה, או שהבקשה ישנה מדי: חוזרים למיקום הגלילה

  if (!isTargetFresh || Number(target) === scrolledStop) {
    delete storyElement.dataset.target;

    return scrolledStop;
  }

  return Number(target);
}

// מקדמת את הזמן לעבר התחנה, ועוצרת בדיוק עליה

function advanceStory(time, stopIndex, delta) {
  const target = storyStops[stopIndex];

  // חזרה אחורה, או דילוג על קטע שלם, רצים מהר יותר

  const isBehind = stopIndex > 0 && time < storyStops[stopIndex - 1];
  const isFast = time >= target || isBehind;

  const step = delta * (isFast ? catchUpSpeed : playbackSpeed[stopIndex - 1]);

  return time + THREE.MathUtils.clamp(target - time, -step, step);
}

// מתי כל טקסט מופיע, בשניות. הסדר זהה לסדר של storyText ב-JSON

const textRanges = [
  [0, 0.5],
  [times.opening[1] - 2.5, times.opening[1] + 0.5],
  [times.transformation[1] - 0.5, galaxyStart + 0.5],
  [galaxyReady - 2.5, galaxyReady + 0.5],
  [storyEnd - 1.5, Infinity],
];

// מספר הטקסט הפעיל, או מינוס 1 כשאין טקסט על המסך

function getTextIndex(time) {
  return textRanges.findIndex(([start, end]) => time >= start && time <= end);
}

// רושמת את מצב הסיפור על StoryOverlay, וה-CSS שלו מגיב לזה

function writeStoryState(overlay, time, stopIndex) {
  overlay.dataset.text = getTextIndex(time);
  overlay.dataset.night = time > times.background[1];
  overlay.dataset.waiting = time === storyStops[stopIndex];
}

export { storyStops, getStopIndex, advanceStory, writeStoryState };
