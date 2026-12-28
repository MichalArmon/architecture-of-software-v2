import { useState } from "react";
import { Box } from "@mui/material";
import { Lightbox } from "../Lightbox.jsx";
import { cover, plainButton } from "./featureStyles.js";

// לחיצה על התמונה פותחת גלריה במסך מלא. index = null כשהיא סגורה

function GalleryFeature({ images }) {
  const [index, setIndex] = useState(null);

  const step = (amount) => setIndex((index + amount + images.length) % images.length);

  function handleKeyDown({ key }) {
    if (key === "ArrowRight") step(1);
    if (key === "ArrowLeft") step(-1);
  }

  return (
    <>
      <Box
        component="button"
        type="button"
        aria-label="Open the gallery"
        onClick={() => setIndex(0)}
        sx={{
          ...plainButton,
          ...cover,
          "& img": { transition: "transform 0.8s" },
          "&:hover img": { transform: "scale(1.06)" },
        }}
      >
        <Box component="img" src={images[0].src} alt={images[0].alt} loading="lazy" sx={cover} />

        <Box component="span" sx={{ position: "absolute", right: 12, bottom: 10, fontSize: 13, textShadow: "0 0 8px #000" }}>
          1 / {images.length} ⤢
        </Box>
      </Box>

      {index !== null && (
        <Lightbox label="Project gallery" onClose={() => setIndex(null)} onKeyDown={handleKeyDown}>
          <Box
            component="img"
            src={images[index].src}
            alt={images[index].alt}
            sx={{ maxWidth: "100%", maxHeight: "76vh", objectFit: "contain" }}
          />

          <Box sx={{ display: "flex", alignItems: "center", gap: 4 }}>
            <Box component="button" type="button" aria-label="Previous image" onClick={() => step(-1)} sx={{ ...plainButton, p: 1, fontSize: 22 }}>
              ←
            </Box>

            {index + 1} / {images.length}

            <Box component="button" type="button" aria-label="Next image" onClick={() => step(1)} sx={{ ...plainButton, p: 1, fontSize: 22 }}>
              →
            </Box>
          </Box>
        </Lightbox>
      )}
    </>
  );
}

export { GalleryFeature };
