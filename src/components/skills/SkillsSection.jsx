import { Box, Typography } from "@mui/material";
import about from "../../presets/about.json" with { type: "json" };
import { DesignAnimation } from "./animations/DesignAnimation.jsx";
import { WebsiteAnimation } from "./animations/WebsiteAnimation.jsx";
import { BackendAnimation } from "./animations/BackendAnimation.jsx";

// השם שכתוב ב-animation שב-JSON קובע איזו אנימציה תופיע

const animations = {
  design: DesignAnimation,
  website: WebsiteAnimation,
  backend: BackendAnimation,
};

// אזור היכולות, אחרי ה-About. הטקסטים מגיעים מ-skills שב-about.json

function SkillsSection() {
  return (
    <Box
      component="section"
      id="skills"
      sx={{
        scrollSnapAlign: "start",
        minHeight: "100vh",
        px: { xs: 3, md: "6vw" },
        py: { xs: 10, md: 14 },
      }}
    >
      <Box sx={{ maxWidth: 1280, mx: "auto" }}>
        <Typography
          component="h2"
          sx={{
            fontSize: "clamp(40px, 5vw, 84px)",
            fontWeight: 200,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          Skills
        </Typography>

        {about.skills.map((skill, index) => (
          <SkillRow key={skill.title} skill={skill} flipped={index % 2 === 1} />
        ))}
      </Box>
    </Box>
  );
}

// שורה אחת: אנימציה בצד אחד ותיאור בשני. flipped מחליף בין הצדדים.
// בטלפון האנימציה תמיד מעל התיאור

function SkillRow({ skill, flipped }) {
  const { animation, title, body, items } = skill;

  const Animation = animations[animation];

  return (
    <Box
      sx={{
        mt: { xs: 8, md: 10 },
        display: "flex",
        flexDirection: { xs: "column", md: flipped ? "row-reverse" : "row" },
        alignItems: "center",
        gap: { xs: 4, md: 10 },
      }}
    >
      <Box sx={{ flex: { md: "1 1 50%" }, width: "100%", maxWidth: { xs: 320, md: "none" } }}>
        <Box sx={{ maxWidth: 440, mx: "auto" }}>
          <Animation />
        </Box>
      </Box>

      <Box sx={{ flex: { md: "1 1 50%" }, width: "100%" }}>
        <Typography component="h3" sx={{ fontSize: { xs: 30, md: 40 }, fontWeight: 300 }}>
          {title}
        </Typography>

        <Typography sx={{ mt: 1.5, maxWidth: 480, lineHeight: 1.7, opacity: 0.82 }}>
          {body}
        </Typography>

        <Box
          component="ul"
          sx={{ mt: 3, mb: 0, pl: 2.5, lineHeight: 2, "& li::marker": { color: "#FFC875" } }}
        >
          {items.map((item) => (
            <Typography key={item} component="li" sx={{ lineHeight: "inherit" }}>
              {item}
            </Typography>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export { SkillsSection };
