import { Box, Typography } from "@mui/material";

// הכותרת של כל אזור: אותיות עבות ולבנות, ומילה אחת בזהב.
// למשל: <SectionTitle accent="do">What I</SectionTitle>

function SectionTitle({ children, accent }) {
  return (
    <Typography
      component="h2"
      sx={{
        fontSize: "clamp(38px, 4.6vw, 68px)",
        fontWeight: 800,
        lineHeight: 1,
        letterSpacing: "-0.01em",
        textTransform: "uppercase",
      }}
    >
      {children}{" "}
      <Box component="span" sx={{ color: "#FFC875" }}>
        {accent}
      </Box>
    </Typography>
  );
}

export { SectionTitle };
