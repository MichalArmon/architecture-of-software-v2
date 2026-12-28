import { Box, Link, Stack, Typography } from "@mui/material";
import { CaseWindows } from "./CaseWindows.jsx";
import { Slash } from "./Slash.jsx";

// פתיחת העמוד: שם הפרויקט והסבר קצר, ולידם האתר עצמו.
// הטקסטים והתמונות מגיעים מ-case-studies.json

function CaseHero({ project, study }) {
  const { title, tags, website, code } = project;
  const { subtitle, kind, intro, windows } = study;

  return (
    <Box
      component="section"
      sx={{
        // גובה המסך פחות הסרגל, וקצה של החלק הבא מציץ מלמטה
        minHeight: { md: "calc(100dvh - 200px)" },
        display: "grid",
        gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1fr) minmax(0, 1.75fr)" },
        gap: { xs: 5, md: 7 },
        alignContent: "center",
        alignItems: "center",
      }}
    >
      <Box>
        <Typography
          id="project-title"
          component="h1"
          sx={{ fontSize: "clamp(56px, 7.4vw, 116px)", fontWeight: 800, lineHeight: 0.95 }}
        >
          {title}
        </Typography>

        <Typography sx={{ mt: 1.5, fontSize: "clamp(22px, 2.1vw, 32px)", fontWeight: 300, lineHeight: 1.25 }}>
          {subtitle}
        </Typography>

        <Typography
          sx={{ mt: 3, fontSize: 12, fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase" }}
        >
          <Slash />
          {kind}
        </Typography>

        <Typography sx={{ mt: 3, maxWidth: 440, fontSize: 17, lineHeight: 1.7, opacity: 0.85 }}>
          {intro}
        </Typography>

        <Typography sx={{ mt: 2, fontSize: 14, opacity: 0.6 }}>{tags.join("  ·  ")}</Typography>

        <Stack direction="row" sx={{ mt: 4, gap: 4 }}>
          <CaseLink href={website}>Visit website ↗</CaseLink>
          <CaseLink href={code}>View code ↗</CaseLink>
        </Stack>
      </Box>

      <CaseWindows {...windows} />
    </Box>
  );
}

function CaseLink({ href, children }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      color="inherit"
      underline="none"
      sx={{
        py: 0.75,
        fontSize: 15,
        borderBottom: "1px solid var(--accent)",
        transition: "border-color 0.3s",
        "&:hover": { borderColor: "#FFFFFF" },
      }}
    >
      {children}
    </Link>
  );
}

export { CaseHero };
