import { Box, Dialog, Link } from "@mui/material";
import { settings } from "../../animation/portfolioTimeline.js";
import {
  useProjectId,
  getProjectUrl,
  switchProject,
  closeProject,
} from "../../animation/projectRoute.js";
import { projects } from "./projectList.js";
import { ProjectDetails } from "./ProjectDetails.jsx";

const { background, text } = settings.sections;

const barLink = {
  p: 0,
  border: 0,
  bgcolor: "transparent",
  color: "inherit",
  font: "inherit",
  cursor: "pointer",
  "&:hover": { color: "#FFC875" },
};

// העמוד של פרויקט אחד. נפתח מעל הדף הראשי כשיש project בכתובת.
// Dialog של MUI מטפל ב-Esc, במקלדת ובנעילת הגלילה שמאחור

function ProjectPage() {
  const id = useProjectId();

  const index = projects.findIndex((project) => project.id === id);

  if (index === -1) return null;

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <Dialog
      open
      fullScreen
      onClose={closeProject}
      // בסגירה הדף הראשי נשאר במקומו ולא קופץ אל הקישור שלחצו עליו
      disableRestoreFocus
      // הגלגלת גוללת את העמוד הזה, ולא מפעילה את הסיפור שמאחור
      onWheel={(event) => event.stopPropagation()}
      slotProps={{
        paper: {
          "aria-labelledby": "project-title",
          sx: { bgcolor: background, backgroundImage: "none", color: text },
        },
      }}
    >
      <Box
        sx={{
          minHeight: "100%",
          display: "flex",
          flexDirection: "column",
          gap: { xs: 4, md: 5 },
          px: { xs: 3, md: "6vw" },
          py: { xs: 3, md: 5 },
          fontFamily: "inherit",
          fontSize: 15,
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box component="button" type="button" onClick={closeProject} sx={barLink}>
            ← Back
          </Box>

          <Link
            href={getProjectUrl(next.id)}
            onClick={(event) => switchProject(event, next.id)}
            underline="none"
            sx={barLink}
          >
            Next: {next.title} →
          </Link>
        </Box>

        {/* key: פרויקט חדש מתחיל את אנימציית הכניסה מההתחלה */}

        <ProjectDetails key={project.id} project={project} />
      </Box>
    </Dialog>
  );
}

export { ProjectPage };
