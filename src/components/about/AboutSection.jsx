import { Box, Link, Typography } from "@mui/material";
import about from "../../presets/about.json" with { type: "json" };
import { scrollToSection } from "../../animation/scrollToSection.js";
import { AboutPortrait } from "./AboutPortrait.jsx";
import { GoldWave } from "./GoldWave.jsx";

const gold = "#FFC875";

const smallText = { fontSize: 14, lineHeight: 1.75, letterSpacing: "0.04em" };

// המרחק מהתוכן עד קצה המסך. הגל הזהוב מתחיל שם

const toScreenEdge = "max(6vw, (100vw - 1280px) / 2)";

// שלושה טורים במחשב: השורה הקטנה, התמונה והטקסט. בטלפון הכול בטור אחד

const layout = {
  display: "grid",
  gridTemplateAreas: {
    xs: '"photo" "tagline" "notes" "text" "link"',
    md: '"tagline photo text" "notes link text"',
  },
  gridTemplateColumns: {
    xs: "minmax(0, 1fr)",
    md: "minmax(0, 1fr) min(36vw, 58vh) minmax(250px, 300px)",
  },
  columnGap: 5,
  rowGap: { xs: 4, md: 3 },
  alignItems: "center",
};

// אזור ה-About, הראשון מתחת לאנימציה. הטקסט והתמונה מגיעים מ-about.json

function AboutSection() {
  const { tagline, title, name, paragraphs, notes, image, link } = about;

  return (
    <Box
      component="section"
      id="about"
      sx={{
        position: "relative",
        overflow: "clip",
        scrollSnapAlign: "start",
        scrollSnapStop: "always",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        px: { xs: 3, md: "6vw" },
        py: { xs: 10, md: "8vh" },
      }}
    >
      <Box sx={{ width: "100%", maxWidth: 1280, mx: "auto" }}>
        <Box sx={layout}>
          <Tagline words={tagline} />

          <Notes notes={notes} />

          <Box sx={{ gridArea: "photo" }}>
            <AboutPortrait image={image} />
          </Box>

          {/* הגל: מקצה המסך ועד סוף התמונה. בטלפון רק על החלק התחתון שלה */}

          <Box
            sx={{
              gridColumn: { xs: "1", md: "1 / 3" },
              gridRow: "1",
              alignSelf: { xs: "end", md: "stretch" },
              position: "relative",
              height: { xs: 230, md: "auto" },
              ml: { xs: -3, md: `calc(${toScreenEdge} * -1)` },
              mr: { xs: -3, md: 0 },
              mb: { xs: -4, md: 0 },
              pointerEvents: "none",
            }}
          >
            <GoldWave />
          </Box>

          <Typography sx={{ gridArea: "link", ...smallText, textAlign: { md: "center" } }}>
            {link.text}{" "}
            <Link
              component="button"
              type="button"
              onClick={() => scrollToSection(link.section)}
              underline="hover"
              sx={{ color: gold, font: "inherit", fontWeight: 700, verticalAlign: "baseline" }}
            >
              {link.label}
            </Link>
          </Typography>

          <Story title={title} name={name} paragraphs={paragraphs} />
        </Box>
      </Box>
    </Box>
  );
}

// השורה שמעל הגל: שני מקצועות עם × זהוב ביניהם

function Tagline({ words }) {
  return (
    <Typography
      sx={{
        gridArea: "tagline",
        alignSelf: "start",
        mt: { xs: 3, md: 0 },
        fontSize: { xs: 12, md: 13 },
        letterSpacing: "0.12em",
        textTransform: "uppercase",
      }}
    >
      {words[0]}{" "}
      <Box component="span" sx={{ color: gold, fontWeight: 700 }}>×</Box>{" "}
      {words[1]}
    </Typography>
  );
}

// שתי הערות קטנות מתחת לגל, על הילה זהובה חלשה

function Notes({ notes }) {
  return (
    <Box
      sx={{
        gridArea: "notes",
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: 3,
        background: "radial-gradient(closest-side, rgba(255, 200, 117, 0.12), transparent)",
      }}
    >
      {notes.map(({ title, text }) => (
        <Typography key={title} sx={{ ...smallText, fontSize: 13 }}>
          <b>{title}</b> {text}
        </Typography>
      ))}
    </Box>
  );
}

// הטור הימני. לצידו קו זהוב שמתחזק כלפי מטה וממשיך עד סוף האזור

function Story({ title, name, paragraphs }) {
  return (
    <Box
      sx={{
        gridArea: "text",
        position: "relative",
        pl: { md: 3 },
        "&::before": {
          content: '""',
          display: { xs: "none", md: "block" },
          position: "absolute",
          left: 0,
          top: 0,
          width: "2px",
          height: "100vh",
          background: `linear-gradient(transparent, ${gold} 60%)`,
        },
      }}
    >
      <Typography component="h2" sx={{ fontSize: { xs: 44, md: 52 }, fontWeight: 800, lineHeight: 1 }}>
        {title}
      </Typography>

      <Typography sx={{ mt: 2, ...smallText, fontWeight: 700 }}>{name}</Typography>

      {paragraphs.map((text) => (
        <Typography key={text} sx={{ mt: 1.5, ...smallText, opacity: 0.85 }}>
          {text}
        </Typography>
      ))}
    </Box>
  );
}

export { AboutSection };
