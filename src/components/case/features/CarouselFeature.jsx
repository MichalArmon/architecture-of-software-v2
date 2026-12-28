import { useState } from "react";
import { Box } from "@mui/material";
import { cover, plainButton } from "./featureStyles.js";

// קרוסלה: כל התמונות זו על זו, ורק הנוכחית גלויה. כך המעבר ביניהן רך

function CarouselFeature({ images }) {
  const [current, setCurrent] = useState(0);

  const step = (amount) => setCurrent((current + amount + images.length) % images.length);

  const arrow = { ...plainButton, position: "absolute", top: 0, bottom: 0, width: 52, fontSize: 30 };

  return (
    <>
      {images.map((image, index) => (
        <Box
          key={image.src}
          component="img"
          src={image.src}
          alt={image.alt}
          loading="lazy"
          aria-hidden={index !== current}
          sx={{ ...cover, opacity: index === current ? 1 : 0, transition: "opacity 0.8s" }}
        />
      ))}

      <Box component="button" type="button" aria-label="Previous slide" onClick={() => step(-1)} sx={{ ...arrow, left: 0 }}>
        ‹
      </Box>

      <Box component="button" type="button" aria-label="Next slide" onClick={() => step(1)} sx={{ ...arrow, right: 0 }}>
        ›
      </Box>

      <Box sx={{ position: "absolute", bottom: 6, left: "50%", display: "flex", transform: "translateX(-50%)" }}>
        {images.map((image, index) => (
          <Box
            key={image.src}
            component="button"
            type="button"
            aria-label={`Slide ${index + 1}`}
            aria-current={index === current}
            onClick={() => setCurrent(index)}
            sx={{ ...plainButton, p: 1 }}
          >
            <Box sx={{ width: 8, height: 8, borderRadius: "50%", border: "1px solid #FFFFFF", bgcolor: index === current ? "#FFFFFF" : "transparent" }} />
          </Box>
        ))}
      </Box>
    </>
  );
}

export { CarouselFeature };
