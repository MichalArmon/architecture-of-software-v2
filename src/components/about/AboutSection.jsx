import { Box, Typography } from "@mui/material";
import about from "../../presets/about.json" with { type: "json" };

// מסכה: מרכז התמונה מלא, והקצוות דועכים לשקיפות

const fade =
  "radial-gradient(closest-side, #000 55%, transparent 100%)";

// אזור ה-About, הראשון מתחת לאנימציה. הטקסט והתמונה מגיעים מ-about.json

function AboutSection() {
  const { title, lead, paragraphs, image } = about;

  return (
    <Box
      component="section"
      id="about"
      sx={{
        scrollSnapAlign: "start",
        scrollSnapStop: "always",
        minHeight: "100vh",
        px: { xs: 3, md: "6vw" },
        py: { xs: 10, md: 14 },
      }}
    >
      <Box
        sx={{
          maxWidth: 1280,
          mx: "auto",
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "1.1fr 0.9fr" },
          gap: { xs: 6, md: 10 },
          alignItems: "center",
        }}
      >
        {/* בטלפון התמונה למעלה, במחשב מימין */}

        <Box
          component="img"
          src={image.src}
          alt={image.alt}
          loading="lazy"
          sx={{
            order: { xs: 0, md: 1 },
            width: "100%",
            aspectRatio: { xs: "1 / 1", md: "4 / 5" },
            objectFit: "cover",
            objectPosition: image.focus,
            display: "block",
            // הקצוות נמסים לתוך הרקע הכחול
            maskImage: fade,
            WebkitMaskImage: fade,
          }}
        />

        <Box>
          <Typography
            component="h2"
            sx={{
              fontSize: "clamp(40px, 5vw, 84px)",
              fontWeight: 200,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            {title}
          </Typography>

          <Typography sx={{ mt: 2, fontSize: 20 }}>
            {lead}
          </Typography>

          {paragraphs.map((text) => (
            <Typography
              key={text}
              sx={{ mt: 3, maxWidth: 560, lineHeight: 1.7, opacity: 0.8 }}
            >
              {text}
            </Typography>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export { AboutSection };
