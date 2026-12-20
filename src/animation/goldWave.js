import * as THREE from "three";
import { settings } from "./portfolioTimeline.js";

// גל הזהב: חזית אחת משותפת לקווי הפסל ולגריד.
// קודם הגל עובר לאורך המבנה, ורק אחר כך הקווים נרגעים

const goldWave = settings.architectureToGalaxy.goldWave;

// גבולות הפסל לאורך ציר X, שלאורכם הגל מתקדם

function getWaveBounds(ribs) {
  const xValues = ribs.flatMap((rib) => rib.points.map((point) => point.x));

  return { min: Math.min(...xValues), max: Math.max(...xValues) };
}

// התקדמות הגל עצמו: מגיע ל-1 כששלב הצבע מגיע ל-settleStart

function getWave(colorProgress) {
  return Math.min(colorProgress / goldWave.settleStart, 1);
}

// התקדמות ההירגעות למראה הסופי, אחרי שהגל סיים

function getSettle(colorProgress) {
  return THREE.MathUtils.smoothstep(colorProgress, goldWave.settleStart, 1);
}

// כמה הגל כבר עבר בנקודה מסוימת (0 = עוד לא הגיע, 1 = עבר)

function getWaveAt(wave, position) {
  const start = position * (1 - goldWave.width);

  return THREE.MathUtils.smoothstep(wave, start, start + goldWave.width);
}

export { goldWave, getWaveBounds, getWave, getSettle, getWaveAt };
