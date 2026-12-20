import { Box } from "@mui/material";

// רמז לגלילה. מופיע כשקטע מסתיים והסיפור מחכה לגלילה הבאה

function ScrollHint() {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "absolute",
        left: "50%",
        bottom: 32,
        transform: "translateX(-50%)",
        px: 3,
        py: 1.25,
        border: "1px solid currentColor",
        borderRadius: "30px",
        bgcolor: "rgba(238, 238, 238, 0.9)",
        fontFamily: "Roboto, Helvetica, Arial, sans-serif",
        fontSize: 12,
        letterSpacing: 3,
        opacity: 0,
        transition: "opacity 0.6s",
        "[data-waiting='true'] &": { opacity: 1 },
        "[data-night='true'] &": { bgcolor: "rgba(11, 20, 36, 0.8)" },
      }}
    >
      SCROLL
    </Box>
  );
}

export { ScrollHint };
