import { Box, Typography } from "@mui/material";
import { settings } from "../../animation/portfolioTimeline.js";

// הטקסטים שמעל האנימציה. התוכן והמיקום של כל טקסט מגיעים מ-storyText ב-JSON.
// השכבה שמסביב (StoryOverlay) יודעת איזה טקסט פעיל עכשיו

// כל שורה נכנסת קצת אחרי הקודמת. shown היא השקיפות כשהשורה מוצגת

function getLineStyle(index, delay, shown = 1) {
  return {
    opacity: 0,
    transform: "translateY(14px)",
    transition: "opacity 0.5s, transform 0.5s",

    [`[data-text="${index}"] &`]: {
      opacity: shown,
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
        // לפחות 76 פיקסלים, כדי שהטקסט יישאר מתחת לסרגל העליון
        top: { xs: "max(9vh, 76px)", md: `max(${text.top}, 76px)` },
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

      {/* כמה שורות קצרות, כל אחת נכנסת אחרי הקודמת. הראשונה בולטת יותר.
          בטלפון רק השורה הראשונה, כדי שהטקסט לא יסתיר את הסצנה */}

      {text.lines.map((line, lineIndex) => (
        <Typography
          key={line}
          sx={{
            ...getLineStyle(index, 0.55 + lineIndex * 0.35, lineIndex === 0 ? 1 : 0.8),
            display: { xs: lineIndex === 0 ? "block" : "none", md: "block" },
            maxWidth: 320,
            mt: lineIndex === 0 ? 0 : 1.25,
            fontSize: lineIndex === 0 ? 16 : 14,
            lineHeight: 1.6,
          }}
        >
          {line}
        </Typography>
      ))}
    </Box>
  );
}

function StoryTexts() {
  return settings.storyText.map((text, index) => (
    <StoryText key={text.title} text={text} index={index} />
  ));
}

export { StoryTexts };
