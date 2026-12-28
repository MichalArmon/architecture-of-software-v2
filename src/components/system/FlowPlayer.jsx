import { useRef } from "react";
import { Box, Typography } from "@mui/material";
import { useSteps } from "../../animation/useSteps.js";
import { Diagram, DiagramNode } from "./Diagram.jsx";
import { TechIcon } from "./TechIcon.jsx";
import { panel, plainButton } from "./systemStyles.js";

// מסלול אחד: הנקודה נוסעת בתרשים, והשלב שלה מודגש ברשימה.
// בכל שלב at הוא התיבה שבה הבקשה נמצאת עכשיו

function FlowPlayer({ nodes, edges, steps }) {
  const ref = useRef();
  const [step, selectStep] = useSteps(ref, steps.length, 3.5);

  const current = steps[step].at;
  const previous = steps[Math.max(step - 1, 0)].at;

  // הקו שהבקשה עברה בו הרגע

  const isLit = (from, to) =>
    from !== to && [from, to].includes(current) && [from, to].includes(previous) && current !== previous;

  return (
    <Box
      ref={ref}
      sx={{
        mt: 3,
        display: "grid",
        gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "minmax(0, 1.5fr) minmax(0, 1fr)" },
        gap: { xs: 4, lg: 6 },
        alignItems: "center",
      }}
    >
      <Box sx={{ ...panel, p: { xs: 2, md: 4 } }}>
        <Diagram nodes={nodes} edges={edges} isLit={isLit} dotAt={current} height={{ xs: 380, md: 340 }}>
          {nodes.map((node) => (
            <DiagramNode
              key={node.id}
              node={node}
              isActive={node.id === current}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                p: { xs: 1.25, md: 2 },
                width: { xs: 138, md: 200 },
              }}
            >
              <TechIcon icon={node.icon} color={node.color} />

              <Box>
                <Typography sx={{ fontSize: { xs: 13, md: 16 }, fontWeight: 500, lineHeight: 1.25 }}>
                  {node.title}
                </Typography>
                <Typography sx={{ fontSize: 13, opacity: 0.7 }}>{node.text}</Typography>
              </Box>
            </DiagramNode>
          ))}
        </Diagram>
      </Box>

      <Box component="ol" sx={{ m: 0, p: 0, listStyle: "none" }}>
        {steps.map(({ text }, index) => (
          <li key={text}>
            <Box
              component="button"
              type="button"
              aria-current={index === step ? "step" : undefined}
              onClick={() => selectStep(index)}
              sx={{
                ...plainButton,
                display: "flex",
                gap: 2,
                width: "100%",
                py: 1,
                fontSize: 16,
                lineHeight: 1.5,
                opacity: index === step ? 1 : 0.6,
                transition: "opacity 0.4s",
                "&:hover": { opacity: 1 },
              }}
            >
              <Box component="span" sx={{ minWidth: 14, color: "var(--accent)" }}>
                {index + 1}
              </Box>
              {text}
            </Box>
          </li>
        ))}
      </Box>
    </Box>
  );
}

export { FlowPlayer };
