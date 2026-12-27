import { Box } from "@mui/material";
import { SkillCircle } from "./SkillCircle.jsx";
import { gold, blue, white, play, appear, drawStyle, growStyle } from "./skillKeyframes.js";

// בניית אתרים: כל שורת קוד שנכתבת משמאל בונה חלק באתר מימין

// שורות הקוד: x ורוחב, מלמעלה למטה

const codeLines = [
  { x: 78, width: 56, color: gold },
  { x: 90, width: 62, color: white },
  { x: 90, width: 44, color: blue },
  { x: 90, width: 58, color: white },
  { x: 78, width: 38, color: gold },
];

// חלקי האתר, באותו סדר כמו שורות הקוד

const blocks = [
  { x: 184, y: 142, width: 144, height: 14, color: gold },
  { x: 184, y: 164, width: 144, height: 56, color: blue },
  { x: 184, y: 228, width: 42, height: 40, color: white },
  { x: 235, y: 228, width: 42, height: 40, color: white },
  { x: 286, y: 228, width: 42, height: 40, color: white },
];

// באיזה אחוז של הסיבוב מתחילה כל שורה

const getStart = (index) => 12 + index * 12;

function WebsiteAnimation() {
  return (
    <SkillCircle>
      {/* חלון הדפדפן */}

      <Box component="path" d="M60 105H340V285H60Z" pathLength="1" sx={drawStyle(0, 10)} />

      <Box component="g" sx={{ animation: play(appear(6, 11)) }}>
        <path d="M60 130H340M168 130V285" />
        <circle cx="74" cy="117.5" r="3" />
        <circle cx="86" cy="117.5" r="3" />
        <circle cx="98" cy="117.5" r="3" />
      </Box>

      {codeLines.map(({ x, width, color }, index) => (
        <Box
          key={index}
          component="rect"
          x={x}
          y={148 + index * 25}
          width={width}
          height="5"
          rx="2.5"
          sx={{
            fill: color,
            stroke: "none",
            ...growStyle("X", getStart(index), getStart(index) + 7),
          }}
        />
      ))}

      {blocks.map(({ color, ...shape }, index) => (
        <Box
          key={index}
          component="rect"
          {...shape}
          rx="3"
          sx={{
            fill: color,
            fillOpacity: 0.3,
            stroke: color,
            animation: play(appear(getStart(index) + 6, getStart(index) + 11)),
          }}
        />
      ))}
    </SkillCircle>
  );
}

export { WebsiteAnimation };
