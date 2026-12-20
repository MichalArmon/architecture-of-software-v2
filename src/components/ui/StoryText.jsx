import { Box, Typography } from "@mui/material";
import { settings } from "../../animation/portfolioTimeline.js";

// הטקסטים שמעל האנימציה. התוכן והמיקום של כל טקסט מגיעים מ-storyText ב-JSON.
// השכבה שמסביב (StoryOverlay) יודעת איזה טקסט פעיל עכשיו

// כל שורה נכנסת קצת אחרי הקודמת

function getLineStyle(index, delay) {
  return {
    opacity: 0,
    transform: "translateY(14px)",
    transition: "opacity 0.5s, transform 0.5s",

    [`[data-text="${index}"] &`]: {
      opacity: 1,
      transform: "none",
      transition: `opacity 1s ${delay}s, transform 1.2s ${delay}s`,
    },

    "@media (prefers-reduced-motion: reduce)": { transform: "none" },
  };
}

function StoryText({ text, index }) {
  const isRight = text.side === "right";

  return (
    <Box
      sx={{
        position: "absolute",
        top: { xs: "9vh", md: text.top },
        left: { xs: 24, md: isRight ? "auto" : "6vw" },
        right: { xs: 24, md: isRight ? "5vw" : "auto" },
        maxWidth: { md: text.width },
      }}
    >
      <Typography
        sx={{
          ...getLineStyle(index, 0.1),
          fontSize: 12,
          letterSpacing: 3,
          textTransform: "uppercase",
        }}
      >
        {text.label}
      </Typography>

      <Typography
        component={index === 0 ? "h1" : "h2"}
        sx={{
          ...getLineStyle(index, 0.3),
          my: 1.5,
          fontSize: "clamp(40px, 5vw, 84px)",
          fontWeight: 200,
          lineHeight: 1.05,
          letterSpacing: "-0.02em",
        }}
      >
        {text.title}
      </Typography>

      <Typography
        sx={{
          ...getLineStyle(index, 0.55),
          maxWidth: 300,
          fontSize: 16,
          lineHeight: 1.6,
        }}
      >
        {text.body}
      </Typography>
    </Box>
  );
}

function StoryTexts() {
  return settings.storyText.map((text, index) => (
    <StoryText key={text.title} text={text} index={index} />
  ));
}

export { StoryTexts };
