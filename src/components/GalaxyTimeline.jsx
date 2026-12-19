import { useState } from "react";
import { Box, Button, Slider, Stack, Typography } from "@mui/material";
import settings from "../presets/galaxy-settings.json" with { type: "json" };
import { getTimelineEnd } from "../animation/portfolioTimeline";

export default function GalaxyTimeline({ manualTimeRef }) {
  const [time, setTime] = useState(0);
  const end = getTimelineEnd();

  function seek(value) {
    manualTimeRef.current = value;
    setTime(value);
  }

  return (
    <Box sx={{
      position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)",
      width: "min(580px, calc(100% - 32px))", p: 2, borderRadius: 2,
      bgcolor: "rgba(11,20,36,.9)", border: "1px solid #66583e", color: "#ffe0a0",
    }}>
      <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", gap: 2 }}>
        <Typography variant="body2">Galaxy progression</Typography>
        <Typography variant="body2">{Math.round(time / end * 100)}%</Typography>
      </Stack>
      <Slider aria-label="Galaxy progression" min={0} max={end} step={0.01}
        value={time} onChange={(_, value) => seek(value)} sx={{ color: "#ffc875" }} />
      <Stack direction="row" sx={{ justifyContent: "space-between", gap: 1, flexWrap: "wrap" }}>
        <Button size="small" color="inherit" onClick={() => seek(0)}>Initial galaxy</Button>
        <Button size="small" color="inherit" onClick={() => seek(settings.timeline.galaxyMorph[1])}>Final galaxy</Button>
        <Button size="small" color="inherit" onClick={() => seek(end)}>Data network</Button>
      </Stack>
    </Box>
  );
}
