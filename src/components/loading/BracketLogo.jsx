import { Box } from "@mui/material";
import { BracketMark } from "./BracketMark.jsx";

// המילה Michal, עם ה-M מהסימנים. מופיעה פעמיים: במסך הטעינה, ובכותרת הגדולה של הפתיחה.
// הפונט והגודל מגיעים מבחוץ, ולכן אפשר להניח אחת על השנייה בלי שרואים הבדל.
// isStill = בלי האנימציה

function BracketLogo({ ref, isStill }) {
  return (
    <Box
      ref={ref}
      component="span"
      // data-logo: לפי הסימן הזה flyToTitle מוצאת את המילה שבכותרת
      data-logo
      sx={{ display: "inline-flex", alignItems: "baseline", transformOrigin: "0 0" }}
    >
      <BracketMark fontSize="1.02em" isStill={isStill} />

      <Box
        component="span"
        sx={{
          ml: "0.05em",
          animation: isStill ? "none" : "lettersIn 1s ease backwards",
          "@keyframes lettersIn": { from: { opacity: 0 } },
          "@media (prefers-reduced-motion: reduce)": { animation: "none" },
        }}
      >
        ichal
      </Box>
    </Box>
  );
}

export { BracketLogo };
