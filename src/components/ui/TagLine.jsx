import { Box } from "@mui/material";

// שורה של מילים קצרות עם נקודת זהב ביניהן. למשל: React • MUI • Node.js

function TagLine({ tags }) {
  return (
    <Box
      sx={{ display: "flex", flexWrap: "wrap", mt: 0.75, fontSize: 15, color: "rgba(255, 255, 255, 0.7)" }}
    >
      {tags.map((tag, index) => (
        <span key={tag}>
          {tag}
          {index < tags.length - 1 && (
            <Box component="span" sx={{ mx: 1.25, color: "#FFC875" }}>
              •
            </Box>
          )}
        </span>
      ))}
    </Box>
  );
}

export { TagLine };
