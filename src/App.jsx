import { Box } from "@mui/material";
import { Leva } from "leva";

import Scene from "./components/Scene";
import PortfolioScene from "./components/PortfolioScene";

function App() {
  const params = new URLSearchParams(window.location.search);

  const isEditor = params.get("edit") === "1";

  return (
    <Box sx={{ width: "100vw", height: "100vh" }}>
      <Leva hidden={!isEditor} />

      {isEditor ? <Scene /> : <PortfolioScene />}
    </Box>
  );
}

export default App;
