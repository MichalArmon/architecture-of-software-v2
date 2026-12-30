import { Box } from "@mui/material";
import { LayerPanel } from "./LayerPanel.jsx";

// UI/UX: שלוש שכבות של אותו עמוד. למטה שרטוט, באמצע רכיבים, ולמעלה העיצוב הגמור.
// כשמגיעים לאזור הן נפתחות אחת מעל השנייה

const gold = "#FFC875";
const cream = "#F1E9DD";

// כמה כל שכבה יורדת כשהערימה פתוחה. סגורה = כולן באמצע

const closed = 88;

function LayersObject({ isOpen }) {
  const lift = (openY) => ({
    transform: `translateY(${isOpen ? openY : closed}px)`,
    transition: "transform 1.4s cubic-bezier(0.22, 1, 0.36, 1)",
    "@media (prefers-reduced-motion: reduce)": { transition: "none" },
  });

  return (
    <svg viewBox="0 0 400 340" width="100%" aria-hidden="true" style={{ display: "block" }}>
      <defs>
        <radialGradient id="layers-floor">
          <stop offset="0" stopColor={gold} stopOpacity="0.26" />
          <stop offset="1" stopColor={gold} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="layers-paper" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#FFF9F0" />
          <stop offset="1" stopColor="#CFC4B6" />
        </linearGradient>
        <clipPath id="layers-photo">
          <path d="M118 0H230Q240 0 240 10V140Q240 150 230 150H118Z" />
        </clipPath>
      </defs>

      <ellipse cx="190" cy="308" rx="185" ry="30" fill="url(#layers-floor)" />

      {/* שרטוט: רשת, ותיבה עם איקס במקום שבו תהיה תמונה */}

      <Box component="g" sx={lift(172)}>
        <LayerPanel fill="rgba(20, 19, 20, 0.9)" edge={gold}>
          <path
            d="M30 0V150M60 0V150M90 0V150M120 0V150M150 0V150M180 0V150M210 0V150M0 30H240M0 60H240M0 90H240M0 120H240"
            stroke={cream}
            strokeWidth="0.6"
            opacity="0.28"
          />
          <path
            d="M118 24H222V126H118ZM118 24 222 126M222 24 118 126M20 50H90M20 64H78M20 78H90"
            stroke={cream}
            strokeWidth="1.2"
            opacity="0.75"
          />
        </LayerPanel>
      </Box>

      {/* רכיבים: כרטיס וידאו, כפתורים ותמונה */}

      <Box component="g" sx={lift(88)}>
        <LayerPanel fill="rgba(96, 90, 86, 0.82)" edge="#CDBB9E">
          <g fill="rgba(255, 240, 220, 0.12)" stroke={cream} strokeWidth="1.2">
            <rect x="18" y="56" width="78" height="70" rx="6" />
            <path d="M49 80V102L68 91Z" />
            <rect x="112" y="58" width="50" height="22" rx="6" />
            <rect x="112" y="96" width="50" height="22" rx="6" fill={gold} fillOpacity="0.5" stroke={gold} />
            <rect x="178" y="28" width="46" height="70" rx="6" />
            <path d="M184 84 196 64 204 76 209 69 218 84Z" />
            <path d="M20 22H90M20 36H70" />
          </g>
        </LayerPanel>
      </Box>

      {/* העיצוב הגמור */}

      <Box component="g" sx={lift(4)}>
        <LayerPanel fill="url(#layers-paper)" edge={gold} glow>
          <image
            href="/images/projects/amms-small.webp"
            x="10"
            width="240"
            height="150"
            preserveAspectRatio="xMaxYMid slice"
            clipPath="url(#layers-photo)"
          />
          <g stroke="#2B2724" strokeWidth="2.4">
            <path d="M16 26 22 15 28 26M22 26 28 15 34 26" strokeWidth="1.8" />
            <path d="M16 56H96M16 69H84" />
            <path d="M16 84H76M16 94H66" strokeWidth="1.3" opacity="0.6" />
          </g>
          <rect x="16" y="110" width="48" height="20" rx="3" fill={gold} stroke="none" />
        </LayerPanel>
      </Box>

      {/* הקווים שמחברים בין הפינות. מופיעים אחרי שהשכבות נפתחו */}

      <Box
        component="path"
        d="M40 84V246M136 154V318M358 88V246"
        sx={{
          fill: "none",
          stroke: gold,
          strokeWidth: 1.2,
          strokeDasharray: "2 5",
          opacity: isOpen ? 0.8 : 0,
          transition: isOpen ? "opacity 0.8s 0.9s" : "none",
        }}
      />
    </svg>
  );
}

export { LayersObject };
