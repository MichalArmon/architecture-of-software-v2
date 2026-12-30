import { useRef } from "react";
import { Box, Typography } from "@mui/material";
import about from "../../presets/about.json" with { type: "json" };
import { useIsOnScreen } from "../../animation/useIsOnScreen.js";
import { SectionTitle } from "../ui/SectionTitle.jsx";
import { SkillTools } from "./SkillTools.jsx";
import { LayersObject } from "./objects/LayersObject.jsx";
import { SystemObject } from "./objects/SystemObject.jsx";
import { PavilionObject } from "./objects/PavilionObject.jsx";

// השם שכתוב ב-object שב-JSON קובע איזה חפץ יופיע

const objects = {
  layers: LayersObject,
  system: SystemObject,
  pavilion: PavilionObject,
};

// איזה חלק מהעמודה צריך להיראות על המסך כדי שהתנועה תתחיל

const visiblePart = 0.4;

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
        pt: { xs: 10, md: "max(11vh, 84px)" },
        pb: { xs: 10, md: 8 },
      }}
    >
      <Box sx={{ maxWidth: 1280, mx: "auto" }}>
        <SectionTitle accent="do">What I</SectionTitle>

        <Box
          sx={{
            mt: { xs: 6, md: "max(9vh - 20px, 32px)" },
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            "--gap": "clamp(28px, 4vw, 60px)",
            columnGap: "var(--gap)",
            rowGap: 9,
          }}
        >
          {about.skills.map((skill) => (
            <SkillColumn key={skill.title} skill={skill} />
          ))}
        </Box>
      </Box>
    </Box>
  );
}

// עמודה אחת: חפץ, ומתחתיו שם, משפט ואייקונים של הכלים. בטלפון העמודות אחת מתחת לשנייה

function SkillColumn({ skill }) {
  const { object, title, body, tools } = skill;

  const columnRef = useRef();
  const isOpen = useIsOnScreen(columnRef, visiblePart);

  const SkillObject = objects[object];

  return (
    <Box
      ref={columnRef}
      sx={{
        position: "relative",
        // קו זהב דק באמצע הרווח שבין העמודות, שנעלם בקצוות
        "&:not(:first-of-type)::before": {
          content: { md: '""' },
          position: "absolute",
          top: 0,
          bottom: 0,
          left: "calc(var(--gap) / -2)",
          width: "1px",
          background: "linear-gradient(transparent, rgba(255, 200, 117, 0.5) 30% 70%, transparent)",
        },
      }}
    >
      {/* במסך מחשב נמוך החפץ קטן יותר, כדי שגם הטקסט ייכנס */}

      <Box sx={{ maxWidth: { xs: 420, md: "min(420px, 50vh)" }, mx: "auto" }}>
        <SkillObject isOpen={isOpen} />
      </Box>

      <Typography
        component="h3"
        sx={{ mt: 3, fontSize: { xs: 28, md: "clamp(22px, 2vw, 29px)" }, fontWeight: 300, lineHeight: 1.25 }}
      >
        {title}
      </Typography>

      <Typography sx={{ mt: 1, lineHeight: 1.6, opacity: 0.85 }}>{body}</Typography>

      <SkillTools tools={tools} />
    </Box>
  );
}

export { SkillsSection };
