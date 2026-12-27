import { Box } from "@mui/material";

// התמונה בשחור-לבן. הקצוות מוחשכים, כדי שהרקע ייעלם והמבט יישאר על הפנים

const shade =
  "radial-gradient(ellipse 62% 75% at 52% 45%, transparent 45%, rgba(8, 8, 10, 0.92) 100%)";

function AboutPortrait({ image }) {
  return (
    <Box
      sx={{
        position: "relative",
        aspectRatio: "1 / 1",
        overflow: "hidden",
        borderRadius: "24px",
        "&::after": { content: '""', position: "absolute", inset: 0, background: shade },
      }}
    >
      <Box
        component="img"
        src={image.src}
        alt={image.alt}
        loading="lazy"
        sx={{
          display: "block",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "grayscale(1) contrast(1.08) brightness(0.92)",
        }}
      />
    </Box>
  );
}

export { AboutPortrait };
