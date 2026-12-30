import { Box, keyframes } from "@mui/material";
import { Server } from "./Server.jsx";
import { Database } from "./Database.jsx";

// Full-stack: מסך, שרת ומסד נתונים, מחוברים בכבל אחד.
// נקודת אור יוצאת מהמסך לשרת, ממשיכה למסד הנתונים, וחוזרת למסך

const gold = "#FFC875";

// הדרך של הנקודה, בשלושה חלקים

const trips = [
  "M200 172V184Q200 194 190 194H98Q88 194 88 204V222",
  "M88 222V204Q88 194 98 194H302Q312 194 312 204V226",
  "M312 226V204Q312 194 302 194H210Q200 194 200 184V172",
];

// כל נקודה נוסעת בשליש אחר של הסיבוב. start ו-end באחוזים

const travel = (start, end) => keyframes`
  0%, ${start}% { offset-distance: 0%; opacity: 0; }
  ${start + 2}% { opacity: 1; }
  ${end - 2}% { opacity: 1; }
  ${end}%, 100% { offset-distance: 100%; opacity: 0; }
`;

const travels = [travel(4, 28), travel(36, 62), travel(70, 94)];

function SystemObject({ isOpen }) {
  return (
    <svg viewBox="0 0 400 340" width="100%" aria-hidden="true" style={{ display: "block" }}>
      <defs>
        <radialGradient id="system-floor">
          <stop offset="0" stopColor={gold} stopOpacity="0.2" />
          <stop offset="1" stopColor={gold} stopOpacity="0" />
        </radialGradient>
        <clipPath id="system-screen">
          <path d="M0 18H240V132Q240 142 230 142H10Q0 142 0 132Z" />
        </clipPath>
      </defs>

      <ellipse cx="200" cy="312" rx="195" ry="26" fill="url(#system-floor)" />

      {/* המסך, והעובי שלו בצד שמאל */}

      {[-6, -4, -2, 0].map((x) => (
        <rect
          key={x}
          transform={`matrix(0.925 -0.146 0 1 ${90 + x} ${42 + x * 0.3})`}
          width="240"
          height="142"
          rx="10"
          fill={x ? "#6F675E" : "#1B1A1C"}
          stroke={x ? "none" : "#D9CBB6"}
          strokeWidth="1.6"
        />
      ))}

      <g transform="matrix(0.925 -0.146 0 1 90 42)">
        <image
          href="/images/projects/ban-tao-small.webp"
          y="18"
          width="240"
          height="124"
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#system-screen)"
        />
        <g fill={gold}>
          <circle cx="12" cy="9" r="2.4" />
          <circle cx="21" cy="9" r="2.4" />
          <circle cx="30" cy="9" r="2.4" />
        </g>
      </g>

      <Server />
      <Database />

      {/* הכבל */}

      <g fill="none" stroke={gold}>
        <path
          d={`${trips[0]}M200 184Q200 194 210 194H302Q312 194 312 204V226`}
          strokeWidth="6"
          opacity="0.14"
        />
        <path d={`${trips[0]}M200 184Q200 194 210 194H302Q312 194 312 204V226`} strokeWidth="1.6" />
      </g>

      <g fill="#FFE9C4">
        <circle cx="200" cy="172" r="3.6" />
        <circle cx="88" cy="222" r="3.6" />
        <circle cx="312" cy="226" r="3.6" />
      </g>

      {/* נקודות האור */}

      {trips.map((trip, index) => (
        <Box
          key={trip}
          component="circle"
          r="5"
          sx={{
            fill: "#FFFFFF",
            filter: `drop-shadow(0 0 6px ${gold})`,
            offsetPath: `path("${trip}")`,
            opacity: 0,
            animation: isOpen ? `${travels[index]} 6s linear infinite` : "none",
            "@media (prefers-reduced-motion: reduce)": { animation: "none" },
          }}
        />
      ))}
    </svg>
  );
}

export { SystemObject };
