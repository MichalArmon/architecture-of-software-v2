import { Box } from "@mui/material";

// טלפון עם צילום מסך. המיקום והרוחב מגיעים מבחוץ דרך sx

function Phone({ src, alt, sx }) {
  return (
    <Box
      component="img"
      src={src}
      alt={alt}
      sx={{
        display: "block",
        aspectRatio: "390 / 800",
        objectFit: "cover",
        objectPosition: "top",
        border: { xs: "3px solid #2A2A2D", md: "6px solid #2A2A2D" },
        borderRadius: { xs: "12px", md: "24px" },
        outline: "1px solid rgba(255, 255, 255, 0.35)",
        boxShadow: "0 40px 80px rgba(0, 0, 0, 0.7)",
        ...sx,
      }}
    />
  );
}

export { Phone };
