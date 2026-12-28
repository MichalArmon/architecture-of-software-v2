import { Box, Typography } from "@mui/material";
import { serif } from "./systemStyles.js";

// כותרת של חלק: אותיות סריף, וקו זהב שנמתח ממנה עד הקצה. text הוא משפט הסבר, לא חובה

function SectionLine({ title, text }) {
  return (
    <Box sx={{ position: "relative" }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 2, md: 4 } }}>
        <Typography
          component="h2"
          sx={{ fontFamily: serif, fontSize: "clamp(32px, 3.6vw, 56px)", fontWeight: 400, lineHeight: 1.1 }}
        >
          {title}
        </Typography>

        <Box
          sx={{
            flex: 1,
            minWidth: 24,
            height: "1px",
            background: "linear-gradient(90deg, var(--accent), transparent)",
          }}
        />
      </Box>

      {text && (
        <Typography sx={{ mt: 1.5, maxWidth: 620, fontSize: 17, lineHeight: 1.7, opacity: 0.8 }}>
          {text}
        </Typography>
      )}
    </Box>
  );
}

export { SectionLine };
