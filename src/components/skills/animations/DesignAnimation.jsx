import { Box, keyframes } from "@mui/material";
import { SkillCircle } from "./SkillCircle.jsx";
import { gold, blue, black, white, play, appear, drawStyle } from "./skillKeyframes.js";

// UI/UX: סקיצה של מסך מציירת את עצמה, הסמן לוחץ על הכפתור, והסקיצה מקבלת צבע

const moveCursor = keyframes`
  0%, 38% { transform: translate(70px, 60px); opacity: 0; }
  44% { transform: translate(70px, 60px); opacity: 1; }
  58% { transform: translate(0, 0) scale(1); }
  61% { transform: translate(0, 0) scale(0.8); }
  64%, 100% { transform: translate(0, 0) scale(1); opacity: 1; }
`;

// הקווים של הסקיצה, לפי סדר הציור: [צורה, התחלה, סוף]

const sketch = [
  ["M153 60H247a18 18 0 0 1 18 18V322a18 18 0 0 1-18 18H153a18 18 0 0 1-18-18V78a18 18 0 0 1 18-18Z", 0, 14],
  ["M155 90H245V180H155Z", 10, 20],
  ["M155 165L185 130L207 155L220 142L245 168", 18, 25],
  ["M155 204H225", 24, 28],
  ["M155 222H245", 27, 31],
  ["M155 240H205", 30, 34],
  ["M155 270H245V302H155Z", 33, 40],
];

function DesignAnimation() {
  return (
    <SkillCircle>
      {/* הצבע שמופיע אחרי הלחיצה */}

      <Box component="g" sx={{ stroke: "none", animation: play(appear(61, 68)) }}>
        <rect x="155" y="90" width="90" height="90" fill={blue} opacity="0.3" />
        <path d="M155 165L185 130L207 155L220 142L245 168V180H155Z" fill={blue} opacity="0.6" />
        <rect x="155" y="270" width="90" height="32" fill={gold} />
      </Box>

      {sketch.map(([shape, start, end]) => (
        <Box
          key={shape}
          component="path"
          d={shape}
          pathLength="1"
          sx={drawStyle(start, end)}
        />
      ))}

      <Box component="g" sx={{ transformOrigin: "225px 288px", animation: play(moveCursor) }}>
        <path d="M225 288V318L233 311L239 323L245 320L239 308H250Z" fill={white} stroke={black} />
      </Box>
    </SkillCircle>
  );
}

export { DesignAnimation };
