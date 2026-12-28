import { useRef } from "react";
import { Box, Slider } from "@mui/material";
import { usePlayback } from "../../animation/usePlayback.js";
import { CaseTitle, CaseHeading } from "./CaseTitle.jsx";
import { LogoFrame } from "./LogoFrame.jsx";
import { PlayIcon } from "./features/VideoFeature.jsx";
import { plainButton } from "./features/featureStyles.js";

const frames = [0, 1, 2, 3];

const formatTime = (seconds) => `0:${String(Math.floor(seconds)).padStart(2, "0")}`;

// הלוגו נבנה בארבע מסגרות, מעל ציר זמן אחד.
// כל מסגרת אחראית לרבע מהזמן: היא ממשיכה מהמקום שבו הקודמת נעצרה

function LogoMotion({ text, seconds, ...logo }) {
  const ref = useRef();

  const { progress, isPlaying, toggle, seek } = usePlayback(ref, seconds);

  return (
    <Box
      component="section"
      sx={{
        mx: { xs: -3, md: "-6vw" },
        px: { xs: 3, md: "6vw" },
        py: { xs: 6, md: 7 },
        borderBlock: "1px solid rgba(255, 255, 255, 0.16)",
        background: "linear-gradient(200deg, #2A2A2E, #0E0E11 55%)",
      }}
    >
      <CaseHeading title={<CaseTitle accent="motion">Logo in</CaseTitle>} text={text} />

      <Box
        ref={ref}
        sx={{
          mt: { xs: 4, md: 5 },
          display: "grid",
          gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
          gap: { xs: 1.5, md: 2 },
        }}
      >
        {frames.map((index) => (
          <Box
            key={index}
            sx={{
              aspectRatio: "2.1 / 1",
              display: "grid",
              alignItems: "center",
              px: "6%",
              border: "1px solid",
              borderColor: Math.floor(progress * 3.999) === index ? "var(--accent)" : "rgba(255, 255, 255, 0.3)",
              bgcolor: "#000000",
              transition: "border-color 0.3s",
            }}
          >
            {progress > index / 4 && (
              <LogoFrame {...logo} progress={Math.min(progress, (index + 1) / 4)} />
            )}
          </Box>
        ))}
      </Box>

      <Box sx={{ mt: 2.5, display: "flex", alignItems: "center", gap: 2.5, fontSize: 14 }}>
        <Box
          component="button"
          type="button"
          aria-label={isPlaying ? "Pause" : "Play"}
          onClick={toggle}
          sx={{ ...plainButton, width: 36, height: 36, display: "grid", placeItems: "center", "&:hover": { color: "var(--accent)" } }}
        >
          {isPlaying ? <PauseIcon /> : <PlayIcon />}
        </Box>

        {formatTime(progress * seconds)}

        <Slider
          aria-label="Animation time"
          value={progress}
          min={0}
          max={1}
          step={0.005}
          onChange={(event, value) => seek(value)}
          sx={{
            color: "var(--accent)",
            "& .MuiSlider-track, & .MuiSlider-thumb": { transition: "none" },
            "& .MuiSlider-rail": { bgcolor: "#FFFFFF" },
            "& .MuiSlider-thumb": { width: 14, height: 14, bgcolor: "#FFFFFF", "&:hover, &.Mui-focusVisible, &.Mui-active": { boxShadow: "0 0 0 6px rgba(255, 255, 255, 0.2)" } },
          }}
        />

        {formatTime(seconds)}
      </Box>
    </Box>
  );
}

function PauseIcon() {
  return (
    <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true">
      <path d="M3 1 H7 V19 H3 Z M11 1 H15 V19 H11 Z" fill="currentColor" />
    </svg>
  );
}

export { LogoMotion };
