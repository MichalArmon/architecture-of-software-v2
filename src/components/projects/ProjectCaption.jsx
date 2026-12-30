import { Box, Link, Typography } from "@mui/material";
import { getProjectUrl, openProject } from "../../animation/projectRoute.js";
import { TagLine } from "../ui/TagLine.jsx";

// המידע על הפרויקט הקדמי: שם, משפט, טכנולוגיות וקישור. הכול מגיע מ-projects.json.
// ProjectStack נותן key חדש לכל פרויקט, ולכן האנימציה רצה מחדש בכל החלפה

function ProjectCaption({ project, edge, lyingPhone }) {
  const { id, title, subtitle, tags } = project;

  return (
    <Box
      sx={{
        position: "absolute",
        top: { xs: "calc(var(--floor) + 72px)", md: "calc(var(--floor) + 36px)" },
        [lyingPhone]: { top: 150 },
        left: edge,
        right: { xs: 24, md: "auto" },
        pl: { xs: 2.5, md: 3.5 },
        borderLeft: "2px solid #FFC875",
        animation: "captionIn 0.5s ease-out",
        "@keyframes captionIn": { from: { opacity: 0, transform: "translateX(-10px)" } },
        "@media (prefers-reduced-motion: reduce)": { animation: "none" },
      }}
    >
      <Typography
        component="h3"
        sx={{
          fontSize: 26,
          fontWeight: 400,
          lineHeight: 1.1,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
        }}
      >
        {title}
      </Typography>

      <Typography sx={{ mt: 0.75, fontSize: 18, lineHeight: 1.35 }}>{subtitle}</Typography>

      <TagLine tags={tags.slice(0, 4)} />

      <Link
        href={getProjectUrl(id)}
        onClick={(event) => openProject(event, id)}
        underline="none"
        sx={{
          display: "inline-block",
          mt: 1.25,
          pb: 0.25,
          fontSize: 17,
          color: "#FFC875",
          borderBottom: "1px solid currentColor",
          "&:hover": { color: "#FFFFFF" },
        }}
      >
        View project ↗
      </Link>
    </Box>
  );
}

export { ProjectCaption };
