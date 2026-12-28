import { useState } from "react";
import { Box, Typography } from "@mui/material";
import { SectionLine } from "./SectionLine.jsx";
import { Diagram, DiagramNode } from "./Diagram.jsx";
import { panel, plainButton, serif } from "./systemStyles.js";

// עשרת המודלים. מעבר עם העכבר או לחיצה על מודל מדגישים את הקשרים שלו

function DataModels({ title, text, start, nodes, edges }) {
  const [activeId, setActiveId] = useState(start);

  const active = nodes.find((node) => node.id === activeId);

  const isLit = (from, to) => from === activeId || to === activeId;

  // המודלים שמחוברים למודל שנבחר

  const isRelated = (id) => edges.some((edge) => edge.includes(id) && edge.includes(activeId));

  return (
    <Box component="section">
      <SectionLine title={title} text={text} />

      <Box sx={{ ...panel, mt: { xs: 4, md: 5 }, p: { xs: 1.5, md: 4 } }}>
        <Diagram nodes={nodes} edges={edges} isLit={isLit} height={{ xs: 430, md: 400 }}>
          {nodes.map((node) => (
            <DiagramNode
              key={node.id}
              node={node}
              isActive={node.id === activeId}
              component="button"
              type="button"
              aria-pressed={node.id === activeId}
              onClick={() => setActiveId(node.id)}
              onFocus={() => setActiveId(node.id)}
              onMouseEnter={() => setActiveId(node.id)}
              sx={{
                ...plainButton,
                width: { xs: 100, md: "15.5%" },
                minHeight: { xs: 44, md: 48 },
                px: 0.5,
                fontSize: { xs: 13, md: 15 },
                lineHeight: 1.2,
                textAlign: "center",
                "& span": { opacity: node.id === activeId || isRelated(node.id) ? 1 : 0.6 },
              }}
            >
              <span>{node.title}</span>
            </DiagramNode>
          ))}
        </Diagram>

        <Box
          aria-live="polite"
          sx={{
            mt: { xs: 3, md: 4 },
            pt: 3,
            minHeight: { xs: 190, md: 100 },
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: { xs: 1.5, md: 5 },
            alignItems: { md: "baseline" },
            borderTop: "1px solid rgba(217, 180, 95, 0.28)",
          }}
        >
          <Typography
            component="h3"
            sx={{ flexShrink: 0, fontFamily: serif, fontSize: 26, color: "var(--accent)" }}
          >
            {active.title}
          </Typography>

          <Typography sx={{ flex: 1, fontSize: 16, lineHeight: 1.6 }}>{active.text}</Typography>

          <Box
            component="code"
            sx={{ flex: 1, fontFamily: "Consolas, monospace", fontSize: 14, lineHeight: 1.7, opacity: 0.8 }}
          >
            {active.fields.join(", ")}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export { DataModels };
