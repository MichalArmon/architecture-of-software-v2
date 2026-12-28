import { Box, Link, Typography } from "@mui/material";
import { CaseWindows } from "../case/CaseWindows.jsx";
import { Leaf } from "./Leaf.jsx";
import { serif } from "./systemStyles.js";

// פתיחת העמוד: השם, משפט הסבר וקישורים, ולידם האתר, הניהול והטלפון

function SystemHero({ study }) {
  const { name, subtitle, kind, intro, links, windows } = study;

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        minHeight: { md: "calc(100dvh - 180px)" },
        display: "grid",
        gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1fr) minmax(0, 1.75fr)" },
        gap: { xs: 5, md: 5 },
        alignContent: "center",
        alignItems: "center",
      }}
    >
      {/* אור חם מאחורי הכותרת, כמו קרן שמש על קיר */}

      <Box
        sx={{
          position: "absolute",
          inset: { xs: "-90px -24px 0", md: "-110px -6vw 0" },
          pointerEvents: "none",
          background: [
            "radial-gradient(38% 60% at 34% 8%, rgba(214, 196, 158, 0.2), transparent)",
            "radial-gradient(45% 40% at 78% 56%, rgba(52, 72, 61, 0.55), transparent)",
          ].join(),
        }}
      />

      <Leaf side="left" sx={{ bottom: { xs: "-90px", md: "-120px" }, width: { xs: "46vw", md: "24vw" } }} />
      <Leaf side="right" sx={{ bottom: { xs: "-60px", md: "-90px" }, width: { xs: "26vw", md: "13vw" } }} />

      <Box sx={{ position: "relative" }}>
        <Typography
          id="project-title"
          component="h1"
          sx={{ fontFamily: serif, fontSize: "clamp(56px, 6.4vw, 108px)", fontWeight: 400, lineHeight: 0.95 }}
        >
          {name}
        </Typography>

        <Typography
          sx={{
            mt: 2,
            maxWidth: "13em",
            textWrap: "balance",
            fontFamily: serif,
            fontSize: "clamp(24px, 2.3vw, 36px)",
            lineHeight: 1.2,
            color: "var(--accent)",
          }}
        >
          {subtitle}
        </Typography>

        <Typography sx={{ mt: 3, maxWidth: 440, fontSize: 17, lineHeight: 1.7, opacity: 0.88 }}>
          {intro}
        </Typography>

        <Typography sx={{ mt: 2, fontSize: 14, opacity: 0.7 }}>{kind}</Typography>

        <Box sx={{ mt: 4, display: "flex", flexWrap: "wrap", columnGap: 4, rowGap: 2 }}>
          {links.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              target="_blank"
              rel="noreferrer"
              color="inherit"
              underline="none"
              sx={{
                py: 0.75,
                fontFamily: serif,
                fontSize: 19,
                borderBottom: "1px solid var(--accent)",
                transition: "color 0.3s",
                "&:hover": { color: "var(--accent)" },
              }}
            >
              {label} ↗
            </Link>
          ))}
        </Box>
      </Box>

      <CaseWindows {...windows} />
    </Box>
  );
}

export { SystemHero };
