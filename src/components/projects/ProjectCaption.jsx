import { Box, Typography } from "@mui/material";

const twoDigits = (number) => String(number).padStart(2, "0");

// המספר והשם של הפרויקט הפעיל, במקום קבוע בפינה.
// שורה אחת לכל טקסט, ולכן שום דבר לא זז כשהפרויקט מתחלף

function ProjectCaption({ project, index, count, edge }) {
  return (
    <Box
      sx={{
        position: "absolute",
        left: { xs: 24, md: "auto" },
        right: { md: edge },
        bottom: { xs: 32, md: 40 },
        width: { md: 270 },
        whiteSpace: "nowrap",
      }}
    >
      <Typography sx={{ fontSize: 13, opacity: 0.65 }}>
        {twoDigits(index + 1)} / {twoDigits(count)}
      </Typography>

      <Typography component="h3" sx={{ mt: 0.5, fontSize: 24, fontWeight: 300, lineHeight: 1.2 }}>
        {project.title}
      </Typography>
    </Box>
  );
}

export { ProjectCaption };
