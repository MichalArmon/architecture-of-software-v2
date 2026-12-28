import { Box } from "@mui/material";

// כמה צילומי מסך זה על זה, ורק הנוכחי גלוי. כך המעבר ביניהם רך

function ScreenStack({ screens, current }) {
  return (
    <Box sx={{ position: "relative", aspectRatio: "3 / 2" }}>
      {screens.map(({ src, alt }, index) => (
        <Box
          key={src}
          component="img"
          src={src}
          alt={alt}
          loading="lazy"
          aria-hidden={index !== current}
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: index === current ? 1 : 0,
            transition: "opacity 0.7s",
          }}
        />
      ))}
    </Box>
  );
}

export { ScreenStack };
