import { Box } from "@mui/material";
import { intro } from "../../animation/portfolioTimeline.js";
import { StoryTexts } from "./StoryText.jsx";
import { ScrollHint } from "./ScrollHint.jsx";

const { startColor, endColor } = intro.background;

const getVeil = (color) => `linear-gradient(${color} 55%, transparent)`;

// כל מה שמופיע מעל הסצנה. writeStoryState שב-scrollStory.js רושם כאן את מצב הסיפור:
// onNext מגיעה מ-PortfolioPage רק אחרי מסך הטעינה, ולכן הרמז לא מופיע לפני שאפשר לגלול.
// data-text = הטקסט הפעיל, data-night = רקע כהה, data-waiting = מחכים לגלילה

function StoryOverlay({ overlayRef, onNext }) {
  return (
    <Box
      ref={overlayRef}
      sx={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        color: "#232323",
        // על הרקע הכהה: הילה כהה ורכה סביב האותיות, כדי שיקראו גם מעל הקווים
        "&[data-night='true']": {
          color: "#F3E6CC",
          textShadow: `0 0 8px ${endColor}, 0 0 18px ${endColor}`,
        },

        // במסך צר הטקסט נמצא מעל המבנה, ולכן יש מאחוריו מעבר רך לצבע הרקע

        "&::before": {
          content: '""',
          display: { xs: "block", md: "none" },
          position: "absolute",
          inset: "0 0 auto",
          height: "48vh",
          background: getVeil(startColor),
          transition: "opacity 0.8s",
        },
        "&[data-night='true']::before": { background: getVeil(endColor) },
        "&[data-text='-1']::before": { opacity: 0 },
      }}
    >
      <StoryTexts />

      {onNext && <ScrollHint onNext={onNext} />}
    </Box>
  );
}

export { StoryOverlay };
