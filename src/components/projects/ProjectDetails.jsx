import { useLayoutEffect, useRef } from "react";
import { Box, Link, Stack, Typography } from "@mui/material";
import { getOpenedFrom } from "../../animation/projectRoute.js";
import { growFrom } from "../../animation/growFrom.js";

const gold = "#FFC875";

// התוכן של עמוד הפרויקט: תמונה גדולה, ולידה ההסבר והקישורים.
// הכול מגיע מ-projects.json

function ProjectDetails({ project }) {
  const { title, group, body, tags, image, website, code } = project;

  const imageRef = useRef();

  useLayoutEffect(() => growFrom(imageRef.current, getOpenedFrom()), []);

  return (
    <Box
      sx={{
        flex: 1,
        display: "grid",
        gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "1.7fr 1fr" },
        gap: { xs: 4, md: 8 },
        alignContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        ref={imageRef}
        component="img"
        src={image}
        alt={`${title} website`}
        sx={{
          display: "block",
          width: "100%",
          aspectRatio: "16 / 10",
          objectFit: "cover",
          objectPosition: "top",
          border: "1px solid rgba(255, 255, 255, 0.25)",
        }}
      />

      <Box>
        <Typography sx={{ fontSize: 14, opacity: 0.65 }}>{group}</Typography>

        <Typography
          id="project-title"
          component="h1"
          sx={{ mt: 1, fontSize: { xs: 32, md: 44 }, fontWeight: 500, lineHeight: 1.15, color: gold }}
        >
          {title}
        </Typography>

        <Typography sx={{ mt: 3, fontSize: 17, lineHeight: 1.7, opacity: 0.85 }}>
          {body}
        </Typography>

        <Typography sx={{ mt: 3, fontSize: 14, lineHeight: 1.8, opacity: 0.65 }}>
          {tags.join("  ·  ")}
        </Typography>

        <Stack direction="row" sx={{ mt: 4, gap: 4 }}>
          <ExternalLink href={website}>Visit website ↗</ExternalLink>
          <ExternalLink href={code}>View code ↗</ExternalLink>
        </Stack>
      </Box>
    </Box>
  );
}

function ExternalLink({ href, children }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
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

export { ProjectDetails };
