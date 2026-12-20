import { Box, Typography } from "@mui/material";
import groups from "../../presets/projects.json" with { type: "json" };
import { intro } from "../../animation/portfolioTimeline.js";
import { ProjectCard } from "./ProjectCard.jsx";

const background = intro.background.endColor;

// אזור הפרויקטים, מתחת לסיפור. התוכן מגיע מ-projects.json

function ProjectsSection() {
  return (
    <Box
      component="section"
      id="projects"
      sx={{
        position: "relative",
        scrollSnapAlign: "start",
        scrollSnapStop: "always",
        minHeight: "100vh",
        px: { xs: 3, md: "6vw" },
        py: { xs: 10, md: 14 },
        // אותו כחול כהה של סוף האנימציה
        bgcolor: background,
        color: "#F3E6CC",
        // מעבר רך מעל תחתית הסצנה, כדי שלא יהיה קו בין הרשת לפרויקטים
        "&::before": {
          content: '""',
          position: "absolute",
          left: 0,
          right: 0,
          bottom: "100%",
          height: "40vh",
          background: `linear-gradient(transparent, ${background})`,
          pointerEvents: "none",
        },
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
          Projects
        </Typography>

        {groups.map((group) => (
          <ProjectGroup key={group.title} group={group} />
        ))}
      </Box>
    </Box>
  );
}

// קבוצה של פרויקטים. קבוצה רגילה מסודרת בשתי עמודות

function ProjectGroup({ group }) {
  const { title, body, featured, projects } = group;

  return (
    <Box sx={{ mt: { xs: 8, md: 12 } }}>
      <Typography component="h3" sx={{ fontSize: 22, fontWeight: 400 }}>
        {title}
      </Typography>

      <Typography sx={{ mt: 1, maxWidth: 520, lineHeight: 1.6, opacity: 0.75 }}>
        {body}
      </Typography>

      <Box
        sx={{
          mt: 5,
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: featured ? "minmax(0, 1fr)" : "repeat(2, minmax(0, 1fr))",
          },
          columnGap: 6,
          rowGap: { xs: 8, md: featured ? 12 : 9 },
        }}
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            featured={featured}
            flipped={index % 2 === 1}
          />
        ))}
      </Box>
    </Box>
  );
}

export { ProjectsSection };
