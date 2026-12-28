import { Box, Typography } from "@mui/material";

// כותרת של חלק בעמוד הפרויקט: כמו SectionTitle, קטנה יותר ובצבע של הפרויקט

function CaseTitle({ children, accent }) {
  return (
    <Typography
      component="h2"
      sx={{
        fontSize: "clamp(30px, 3.1vw, 46px)",
        fontWeight: 800,
        lineHeight: 1,
        letterSpacing: "-0.01em",
        textTransform: "uppercase",
      }}
    >
      {children}{" "}
      <Box component="span" sx={{ color: "var(--accent)" }}>
        {accent}
      </Box>
    </Typography>
  );
}

// כותרת, קו דק בצבע הפרויקט, ומשפט הסבר לידה

function CaseHeading({ title, text }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: { md: "center" },
        gap: { xs: 2, md: 5 },
      }}
    >
      <Box sx={{ flexShrink: 0 }}>{title}</Box>

      <Typography
        sx={{
          maxWidth: 640,
          pl: { xs: 2, md: 5 },
          borderLeft: "2px solid var(--accent)",
          fontSize: 17,
          lineHeight: 1.7,
          color: "rgba(255, 255, 255, 0.85)",
        }}
      >
        {text}
      </Typography>
    </Box>
  );
}

export { CaseTitle, CaseHeading };
