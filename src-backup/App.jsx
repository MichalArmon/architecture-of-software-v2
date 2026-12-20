import { Box } from "@mui/material";
import { Leva } from "leva";
import { useRef } from "react";
import GalaxyTimeline from "./components/GalaxyTimeline";

import Scene from "./components/Scene";
import PortfolioScene from "./components/PortfolioScene";

function App() {
  const params = new URLSearchParams(window.location.search);

  const isEditor = params.get("edit") === "1";
  const isManual = !isEditor && params.get("galaxy") === "1" && params.get("manual") === "1";
  const manualTimeRef = useRef(0);

  return (
    <Box sx={{ width: "100vw", height: "100vh" }}>
      <Leva hidden={!isEditor} />

      {isEditor ? <Scene /> : <PortfolioScene manualTimeRef={isManual ? manualTimeRef : null} />}
      {isManual && <GalaxyTimeline manualTimeRef={manualTimeRef} />}
    </Box>
  );
}

export default App;
