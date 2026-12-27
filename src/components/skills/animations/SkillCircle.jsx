import { Box } from "@mui/material";
import { white, fadeOut, play } from "./skillKeyframes.js";

// העיגול שמסביב לכל אנימציה. שטח הציור הוא 400 על 400.
// בסוף כל סיבוב הציור דועך, ואז מתחיל מחדש

function SkillCircle({ children }) {
  return (
    <Box
      component="svg"
      viewBox="0 0 400 400"
      aria-hidden="true"
      sx={{
        display: "block",
        width: "100%",
        fill: "none",
        stroke: white,
        strokeWidth: 1.5,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        // מי שביקש במחשב שלו פחות תנועה רואה את הציור הגמור, בלי אנימציה
        "@media (prefers-reduced-motion: reduce)": {
          "& *": { animation: "none !important" },
        },
      }}
    >
      <circle
        cx="200"
        cy="200"
        r="198"
        fill="rgba(255, 200, 117, 0.05)"
        stroke="rgba(255, 200, 117, 0.35)"
      />

      <Box component="g" sx={{ animation: play(fadeOut) }}>
        {children}
      </Box>
    </Box>
  );
}

export { SkillCircle };
