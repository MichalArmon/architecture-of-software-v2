import { useState } from "react";
import { Box } from "@mui/material";
import { Lightbox } from "../Lightbox.jsx";
import { cover, plainButton } from "./featureStyles.js";

// בכרטיס יש רק תמונה. הסרטון נטען מ-YouTube אחרי הלחיצה, ולכן העמוד נשאר קל

function VideoFeature({ image, videoId }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Box
        component="button"
        type="button"
        aria-label="Play the animation"
        onClick={() => setIsOpen(true)}
        sx={{ ...plainButton, ...cover, "&:hover .play": { bgcolor: "var(--accent)", borderColor: "var(--accent)" } }}
      >
        <Box component="img" src={image.src} alt={image.alt} loading="lazy" sx={cover} />

        <Box
          className="play"
          sx={{
            position: "absolute",
            inset: 0,
            m: "auto",
            width: 58,
            height: 58,
            display: "grid",
            placeItems: "center",
            border: "2px solid #FFFFFF",
            borderRadius: "50%",
            bgcolor: "rgba(0, 0, 0, 0.35)",
            transition: "background-color 0.3s, border-color 0.3s",
          }}
        >
          <PlayIcon />
        </Box>
      </Box>

      {isOpen && (
        <Lightbox label="Animation" onClose={() => setIsOpen(false)}>
          <Box
            component="iframe"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={image.alt}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            sx={{ width: "min(100%, 136vh)", aspectRatio: "16 / 9", border: 0 }}
          />
        </Lightbox>
      )}
    </>
  );
}

function PlayIcon() {
  return (
    <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true">
      <path d="M2 1 L17 10 L2 19 Z" fill="currentColor" />
    </svg>
  );
}

export { VideoFeature, PlayIcon };
