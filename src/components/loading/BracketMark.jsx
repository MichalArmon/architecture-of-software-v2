import { Box } from "@mui/material";

// הסימן: < ו-> מתקרבים, מסתובבים ונשענים זה על זה, והופכים לאות M.
// שני הסימנים הם אותו קו (^), שמתחיל מסובב על הצד. הגדלים ב-em, יחסית ל-fontSize.
// isStill = בלי האנימציה. isBold = קו עבה יותר, לגודל הקטן שבסרגל

const small = "scale(0.7)";

const motion = {
  "@keyframes openBracket": {
    from: { transform: `translateX(-0.15em) rotate(-90deg) ${small}` },
  },
  "@keyframes closeBracket": {
    "0%, 20%": { transform: `translateX(min(350px, 60vw)) rotate(90deg) ${small}` },
    "50%": { transform: `translateX(0) rotate(90deg) ${small}` },
  },
};

const still = { "& svg": { animation: "none !important" } };

function BracketMark({ fontSize, isStill, isBold }) {
  return (
    <Box
      component="span"
      sx={{
        ...motion,
        display: "flex",
        fontSize,
        "& path": { strokeWidth: isBold ? 8 : 4.2 },
        ...(isStill && still),
        "@media (prefers-reduced-motion: reduce)": still,
      }}
    >
      <Bracket sx={{ animation: "openBracket 1.2s ease-out 0.6s backwards" }} />

      {/* הרגל של הסימן השני נכנסת לתוך הראשון, וכך נוצרת M */}

      <Bracket sx={{ ml: "-0.36em", animation: "closeBracket 1.5s ease-out backwards" }} />
    </Box>
  );
}

function Bracket({ sx }) {
  return (
    <Box
      component="svg"
      viewBox="0 0 72 67"
      aria-hidden="true"
      sx={{ display: "block", width: "0.72em", height: "0.67em", overflow: "visible", ...sx }}
    >
      <path
        d="M3 65 36 3 69 65"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </Box>
  );
}

export { BracketMark };
