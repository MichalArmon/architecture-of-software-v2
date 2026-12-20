import { Box } from "@mui/material";
import { Leva } from "leva";
import { useRef } from "react";
import GalaxyTimeline from "./components/GalaxyTimeline";

import Scene from "./components/Scene";
import PortfolioScene from "./components/PortfolioScene";
import { PortfolioPage } from "./components/PortfolioPage";

function App() {
  const params = new URLSearchParams(window.location.search);

  const isEditor = params.get("edit") === "1";
  const isGalaxy = params.get("galaxy") === "1";
  const isManual = !isEditor && isGalaxy && params.get("manual") === "1";

  // תצוגות בדיקה: מסך אחד בלי גלילה

  const isPreview = isGalaxy || params.has("time");

  const manualTimeRef = useRef(0);

  // האתר עצמו: הדף שנגלל

  if (!isEditor && !isPreview) return <PortfolioPage />;

  return (
    <Box sx={{ width: "100vw", height: "100vh" }}>
      <Leva hidden={!isEditor} />

      {isEditor ? <Scene /> : <PortfolioScene manualTimeRef={isManual ? manualTimeRef : null} />}
      {isManual && <GalaxyTimeline manualTimeRef={manualTimeRef} />}
    </Box>
  );
}

export default App;
