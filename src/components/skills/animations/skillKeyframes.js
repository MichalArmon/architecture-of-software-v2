import { keyframes } from "@mui/material";
import { settings } from "../../../animation/portfolioTimeline.js";

// התנועות המשותפות לשלוש האנימציות.
// start ו-end הם אחוזים מתוך סיבוב אחד: 0 = התחלה, 100 = סוף

const loopSeconds = 7;

const gold = "#FFC875";
const blue = "#7FB2FF";
const { background: black, text: white } = settings.sections;

const play = (animation) => `${animation} ${loopSeconds}s ease-in-out infinite`;

const fadeOut = keyframes`
  0%, 92% { opacity: 1; }
  100% { opacity: 0; }
`;

// הופעה הדרגתית

const appear = (start, end) => keyframes`
  0%, ${start}% { opacity: 0; }
  ${end}%, 100% { opacity: 1; }
`;

// קו שמצייר את עצמו. עובד על צורה שיש לה pathLength="1"

const draw = (start, end) => keyframes`
  0%, ${start}% { stroke-dashoffset: 1; opacity: 0; }
  ${start + 0.1}% { stroke-dashoffset: 1; opacity: 1; }
  ${end}%, 100% { stroke-dashoffset: 0; opacity: 1; }
`;

const drawStyle = (start, end) => ({
  strokeDasharray: 1,
  animation: play(draw(start, end)),
});

// צורה שגדלה מאפס לגודל המלא. axis: "X" לרוחב, "Y" לגובה

const grow = (axis, start, end) => keyframes`
  0%, ${start}% { transform: scale${axis}(0); }
  ${end}%, 100% { transform: scale${axis}(1); }
`;

const growStyle = (axis, start, end) => ({
  transformBox: "fill-box",
  transformOrigin: "left bottom",
  animation: play(grow(axis, start, end)),
});

export { gold, blue, black, white, play, fadeOut, appear, drawStyle, growStyle };
