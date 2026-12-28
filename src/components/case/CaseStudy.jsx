import { Box } from "@mui/material";
import { CaseHero } from "./CaseHero.jsx";
import { CaseTitle, CaseHeading } from "./CaseTitle.jsx";
import { CaseFeatures } from "./CaseFeatures.jsx";
import { LogoMotion } from "./LogoMotion.jsx";
import { CaseScreens } from "./CaseScreens.jsx";

// העמוד המורחב של פרויקט, מלמעלה למטה.
// project מגיע מ-projects.json, ו-study מ-case-studies.json

function CaseStudy({ project, study }) {
  const { accent, about, features, logo, screens } = study;

  return (
    <Box
      style={{ "--accent": accent }}
      sx={{ display: "flex", flexDirection: "column", gap: { xs: 9, md: 13 } }}
    >
      <CaseHero project={project} study={study} />

      <CaseHeading title={<CaseTitle accent="project">About the</CaseTitle>} text={about} />

      <CaseFeatures features={features} logo={logo} />

      <LogoMotion {...logo} />

      <CaseScreens {...screens} />
    </Box>
  );
}

export { CaseStudy };
