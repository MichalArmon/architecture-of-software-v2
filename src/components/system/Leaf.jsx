import { Box } from "@mui/material";

// עלה דקורטיבי בקצה המסך. המסכה מטשטשת את שולי התמונה אל תוך הרקע.
// side: "left" או "right"

function Leaf({ side, sx }) {
  const mask = `radial-gradient(100% 62% at ${side === "left" ? "0%" : "100%"} 50%, #000 45%, transparent 95%)`;

  return (
    <Box
      component="img"
      src={`/images/projects/ban-tao/leaf-${side}.webp`}
      alt=""
      sx={{
        position: "absolute",
        // 6vw הם השוליים של ProjectPage, וכך העלה מגיע עד קצה המסך
        [side]: { xs: "-24px", md: "-6vw" },
        pointerEvents: "none",
        mixBlendMode: "lighten",
        maskImage: mask,
        ...sx,
      }}
    />
  );
}

export { Leaf };
