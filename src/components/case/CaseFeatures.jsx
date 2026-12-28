import { Box, Typography } from "@mui/material";
import { CaseTitle } from "./CaseTitle.jsx";
import { Slash } from "./Slash.jsx";
import { GalleryFeature } from "./features/GalleryFeature.jsx";
import { CarouselFeature } from "./features/CarouselFeature.jsx";
import { VideoFeature } from "./features/VideoFeature.jsx";
import { NavigationFeature } from "./features/NavigationFeature.jsx";

// type ב-JSON קובע איזו הדגמה חיה מופיעה בכרטיס

const demos = {
  gallery: GalleryFeature,
  carousel: CarouselFeature,
  video: VideoFeature,
  navigation: NavigationFeature,
};

function CaseFeatures({ features, logo }) {
  return (
    <Box component="section">
      <CaseTitle accent="features">Key</CaseTitle>

      <Box
        sx={{
          mt: { xs: 4, md: 5 },
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))", lg: "repeat(4, minmax(0, 1fr))" },
          columnGap: 3,
          rowGap: 5,
        }}
      >
        {features.map((feature) => (
          <Feature key={feature.type} {...feature} logo={logo} />
        ))}
      </Box>
    </Box>
  );
}

function Feature({ type, title, text, ...content }) {
  const Demo = demos[type];

  return (
    <Box>
      <Box
        sx={{
          position: "relative",
          aspectRatio: "3 / 2",
          overflow: "hidden",
          border: "1px solid rgba(255, 255, 255, 0.25)",
        }}
      >
        <Demo {...content} />
      </Box>

      <Typography component="h3" sx={{ mt: 2.5, fontSize: 20, fontWeight: 600 }}>
        <Slash />
        {title}
      </Typography>

      <Typography sx={{ mt: 1, fontSize: 15, lineHeight: 1.6, opacity: 0.75 }}>{text}</Typography>
    </Box>
  );
}

export { CaseFeatures };
