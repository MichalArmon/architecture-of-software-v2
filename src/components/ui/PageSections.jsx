import { Box } from "@mui/material";
import { intro, settings } from "../../animation/portfolioTimeline.js";

// nightBlue הוא הכחול של סוף האנימציה.
// background ו-text הם צבעי האזורים, מתוך sections שב-galaxy-settings.json

const nightBlue = intro.background.endColor;
const { background, text } = settings.sections;

// הרקע המשותף לכל האזורים שמתחת לאנימציה. האזורים עצמם שקופים,
// ולכן אפשר להחליף ביניהם את הסדר והמעבר מכחול לשחור נשאר במקומו

function PageSections({ children }) {
  return (
    <Box
      sx={{
        position: "relative",
        // המרווח בין אזור לאזור
        display: "flex",
        flexDirection: "column",
        gap: { xs: 8, md: 12 },
        // מתחילים בכחול של סוף האנימציה, ומשחירים בהדרגה לאורך המסך הראשון
        bgcolor: background,
        backgroundImage: `linear-gradient(${nightBlue}, ${background} 80vh)`,
        color: text,
        // מעבר רך מעל תחתית הסצנה, כדי שלא יהיה קו בין הרשת לאזור הראשון
        "&::before": {
          content: '""',
          position: "absolute",
          left: 0,
          right: 0,
          bottom: "100%",
          height: "40vh",
          background: `linear-gradient(transparent, ${nightBlue})`,
          pointerEvents: "none",
        },
      }}
    >
      {children}
    </Box>
  );
}

export { PageSections };
