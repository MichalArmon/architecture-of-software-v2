import { Box } from "@mui/material";

// הקו האלכסוני, כמו הקו של האות A בלוגו.
// ‎--accent הוא הצבע של הפרויקט, ונקבע פעם אחת ב-CaseStudy

function Slash() {
  return (
    <Box
      component="span"
      sx={{
        display: "inline-block",
        width: "2px",
        height: 18,
        ml: 0.5,
        mr: 2,
        verticalAlign: "middle",
        bgcolor: "var(--accent)",
        transform: "rotate(28deg)",
      }}
    />
  );
}

export { Slash };
