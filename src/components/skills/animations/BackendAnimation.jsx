import { Box, keyframes } from "@mui/material";
import { SkillCircle } from "./SkillCircle.jsx";
import { gold, blue, black, play, appear, growStyle } from "./skillKeyframes.js";

// באקאנד: בקשה (זהב) יוצאת מהמסך דרך השרת אל מסד הנתונים,
// והתשובה (כחול) חוזרת וממלאת את המסך בנתונים

const sendRequest = keyframes`
  0%, 8% { transform: translateX(0); opacity: 0; }
  10% { transform: translateX(0); opacity: 1; }
  20%, 25% { transform: translateX(78px); }
  35% { transform: translateX(156px); opacity: 1; }
  37%, 100% { transform: translateX(156px); opacity: 0; }
`;

const sendResponse = keyframes`
  0%, 46% { transform: translateX(156px); opacity: 0; }
  48% { transform: translateX(156px); opacity: 1; }
  57%, 60% { transform: translateX(78px); }
  69% { transform: translateX(0); opacity: 1; }
  71%, 100% { transform: translateX(0); opacity: 0; }
`;

// העמודות בגרף שעל המסך

const bars = [
  { x: 60, height: 14 },
  { x: 75, height: 26 },
  { x: 90, height: 20 },
  { x: 105, height: 34 },
];

function BackendAnimation() {
  return (
    <SkillCircle>
      <path d="M124 200H280" strokeDasharray="2 7" opacity="0.6" />

      {/* הנקודות נעות מאחורי השרת, ולכן מצוירות לפניו */}

      <Box component="g" sx={{ stroke: "none" }}>
        <Box component="circle" cx="124" cy="200" r="5" sx={{ fill: gold, opacity: 0, animation: play(sendRequest) }} />
        <Box component="circle" cx="124" cy="200" r="5" sx={{ fill: blue, opacity: 0, animation: play(sendResponse) }} />
      </Box>

      {/* מסך */}

      <rect x="48" y="166" width="76" height="58" rx="4" />
      <path d="M86 224V240M68 240H104" />

      {bars.map(({ x, height }, index) => (
        <Box
          key={x}
          component="rect"
          x={x}
          y={216 - height}
          width="8"
          height={height}
          sx={{ fill: blue, stroke: "none", ...growStyle("Y", 69 + index * 2, 76 + index * 2) }}
        />
      ))}

      {/* שרת */}

      {[158, 188, 218].map((y) => (
        <g key={y}>
          <rect x="170" y={y} width="64" height="24" rx="4" fill={black} />
          <circle cx="182" cy={y + 12} r="2.5" fill={gold} stroke="none" />
          <path d={`M196 ${y + 12}H222`} opacity="0.6" />
        </g>
      ))}

      {/* מסד נתונים: גליל שנדלק כשהבקשה מגיעה */}

      <Box
        component="path"
        d="M280 162V238A33 11 0 0 0 346 238V162A33 11 0 0 0 280 162Z"
        sx={{ fill: gold, fillOpacity: 0.3, stroke: "none", animation: play(appear(35, 42)) }}
      />
      <ellipse cx="313" cy="162" rx="33" ry="11" />
      <path d="M280 162V238A33 11 0 0 0 346 238V162M280 187A33 11 0 0 0 346 187M280 213A33 11 0 0 0 346 213" />
    </SkillCircle>
  );
}

export { BackendAnimation };
