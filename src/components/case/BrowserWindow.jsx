import { Box } from "@mui/material";

const dots = ["#FF5F57", "#FEBC2E", "#28C840"];

// חלון דפדפן עם צילום מסך של אתר. המיקום וההטיה מגיעים מבחוץ דרך sx

function BrowserWindow({ src, alt, sx }) {
  return (
    <Box
      sx={{
        overflow: "hidden",
        borderRadius: "10px",
        border: "1px solid rgba(255, 255, 255, 0.35)",
        bgcolor: "#2A2A2D",
        boxShadow: "0 40px 80px rgba(0, 0, 0, 0.7)",
        ...sx,
      }}
    >
      <Box sx={{ display: "flex", gap: "6px", px: 1.5, py: "8px" }}>
        {dots.map((color) => (
          <Box key={color} sx={{ width: 7, height: 7, borderRadius: "50%", bgcolor: color }} />
        ))}
      </Box>

      <Box component="img" src={src} alt={alt} sx={{ display: "block", width: "100%", aspectRatio: "3 / 2" }} />
    </Box>
  );
}

export { BrowserWindow };
