import { useState } from "react";
import { Box } from "@mui/material";
import { SectionLine } from "./SectionLine.jsx";
import { FlowPlayer } from "./FlowPlayer.jsx";
import { chip } from "./systemStyles.js";

// החלק של השרת. flows הם המסלולים שאפשר לעקוב אחריהם: הזמנה, או תמונה

function ArchitectureDiagram({ title, nodes, edges, flows }) {
  const [current, setCurrent] = useState(0);

  return (
    <Box component="section">
      <SectionLine title={title} />

      <Box sx={{ mt: 3, display: "flex", flexWrap: "wrap", gap: 1.5 }}>
        {flows.map((flow, index) => (
          <Box
            key={flow.title}
            component="button"
            type="button"
            aria-pressed={index === current}
            onClick={() => setCurrent(index)}
            sx={{ ...chip(index === current), fontSize: 15, px: 2.25 }}
          >
            {flow.title}
          </Box>
        ))}
      </Box>

      {/* key: מסלול חדש מתחיל מהשלב הראשון */}

      <FlowPlayer key={current} nodes={nodes} edges={edges} steps={flows[current].steps} />
    </Box>
  );
}

export { ArchitectureDiagram };
