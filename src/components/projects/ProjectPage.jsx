import { useLayoutEffect, useRef } from "react";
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
import { CaseStudy } from "../case/CaseStudy.jsx";
import { SystemStudy } from "../system/SystemStudy.jsx";
import studies from "../../presets/case-studies.json" with { type: "json" };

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
  const pageRef = useRef();

  // מעבר לפרויקט אחר מתחיל מראש העמוד

  useLayoutEffect(() => pageRef.current?.scrollTo(0, 0), [id]);

  const index = projects.findIndex((project) => project.id === id);

  if (index === -1) return null;

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  // לפרויקט שמופיע ב-case-studies.json יש עמוד מורחב. לאחרים העמוד הרגיל

  const study = studies[id];

  // layout: "system" ב-JSON בוחר את העמוד של פרויקט Full Stack

  const Study = study?.layout === "system" ? SystemStudy : CaseStudy;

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
          ref: pageRef,
          "aria-labelledby": "project-title",
          sx: { bgcolor: study?.background ?? background, backgroundImage: "none", color: text },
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
            ← All projects
          </Box>

          <NextLink next={next} />
        </Box>

        {/* key: פרויקט חדש מתחיל את אנימציית הכניסה מההתחלה */}

        {study ? (
          <Study key={id} project={project} study={study} />
        ) : (
          <ProjectDetails key={id} project={project} />
        )}

        {study && (
          <Box sx={{ pt: 3, borderTop: "1px solid rgba(255, 255, 255, 0.3)", textAlign: "right" }}>
            <NextLink next={next} />
          </Box>
        )}
      </Box>
    </Dialog>
  );
}

function NextLink({ next }) {
  return (
    <Link
      href={getProjectUrl(next.id)}
      onClick={(event) => switchProject(event, next.id)}
      underline="none"
      sx={barLink}
    >
      Next: {next.title} →
    </Link>
  );
}

export { ProjectPage };
