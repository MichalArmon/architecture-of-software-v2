import { Box, Link, Stack, Typography } from "@mui/material";

const gold = "#FFC875";

// כרטיס של פרויקט אחד.
// featured = שורה רחבה: תמונה בצד אחד וטקסט בשני. אחרת, כרטיס קטן

function ProjectCard({ project, featured, flipped }) {
  const { id, title, body, tags, image, website, code } = project;

  const direction = flipped ? "row-reverse" : "row";

  return (
    <Box
      component="article"
      id={id}
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: featured ? direction : "column" },
        alignItems: { md: featured ? "center" : "stretch" },
        gap: { xs: 3, md: featured ? 8 : 3 },
      }}
    >
      <Link
        href={website}
        target="_blank"
        rel="noreferrer"
        sx={{
          flex: featured ? "1 1 58%" : "none",
          minWidth: 0,
          overflow: "hidden",
          borderRadius: "6px",
          border: "1px solid rgba(255, 200, 117, 0.22)",
          "& img": { transition: "transform 0.8s" },
          "&:hover img": { transform: "scale(1.03)" },
        }}
      >
        <Box
          component="img"
          src={image}
          alt={`${title} website`}
          loading="lazy"
          sx={{
            display: "block",
            width: "100%",
            aspectRatio: "16 / 9.5",
            objectFit: "cover",
            objectPosition: "top",
          }}
        />
      </Link>

      <Box sx={{ flex: featured ? "1 1 42%" : "none", minWidth: 0 }}>
        <Typography
          component="h4"
          sx={{ fontSize: featured ? { xs: 30, md: 40 } : 24, fontWeight: 300 }}
        >
          {title}
        </Typography>

        <Typography sx={{ mt: 1.5, lineHeight: 1.7, opacity: 0.82 }}>
          {body}
        </Typography>

        <Typography sx={{ mt: 2, fontSize: 13, lineHeight: 1.8, opacity: 0.65 }}>
          {tags.join("  ·  ")}
        </Typography>

        <Stack direction="row" sx={{ mt: 3, gap: 4 }}>
          <ProjectLink href={website}>Visit website ↗</ProjectLink>
          <ProjectLink href={code}>View code ↗</ProjectLink>
        </Stack>
      </Box>
    </Box>
  );
}

function ProjectLink({ href, children }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      variant="body2"
      color="inherit"
      underline="none"
      sx={{
        py: 0.75,
        borderBottom: "1px solid rgba(255, 200, 117, 0.5)",
        "&:hover": { color: gold, borderColor: gold },
      }}
    >
      {children}
    </Link>
  );
}

export { ProjectCard };
