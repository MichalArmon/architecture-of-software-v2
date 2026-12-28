import { Box } from "@mui/material";
import { PageTexture } from "./PageTexture.jsx";
import { SystemHero } from "./SystemHero.jsx";
import { CustomerExperience } from "./CustomerExperience.jsx";
import { BookingLogic } from "./BookingLogic.jsx";
import { AdminSection } from "./AdminSection.jsx";
import { ArchitectureDiagram } from "./ArchitectureDiagram.jsx";
import { DataModels } from "./DataModels.jsx";
import { TechStack } from "./TechStack.jsx";

// עמוד של פרויקט Full Stack, מלמעלה למטה: מה שהאורח רואה, ההיגיון, הניהול והשרת.
// כל התוכן מגיע מ-case-studies.json דרך study

function SystemStudy({ study }) {
  return (
    <Box
      style={{ "--accent": study.accent }}
      sx={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        gap: { xs: 10, md: 15 },
        color: "#F1EBDD",
        // כל החלקים מעל המרקם של הרקע
        "& > section": { position: "relative" },
      }}
    >
      <PageTexture />
      <SystemHero study={study} />
      <CustomerExperience {...study.experience} />
      <BookingLogic {...study.booking} />
      <AdminSection {...study.admin} />
      <ArchitectureDiagram {...study.architecture} />
      <DataModels {...study.models} />
      <TechStack {...study.tech} />
    </Box>
  );
}

export { SystemStudy };
