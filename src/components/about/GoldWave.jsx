import { Box } from "@mui/material";
import { createGoldWave } from "../../geometry/createGoldWave.js";

// הצורה קבועה, ולכן מחושבת פעם אחת

const { viewBox, outlines, threads } = createGoldWave();

const fade = "linear-gradient(90deg, #000 70%, transparent)";

// הסרט הזהוב שעובר מעל התמונה. נמתח לגודל של האזור שהוא נמצא בו

function GoldWave() {
  return (
    <Box
      component="svg"
      viewBox={viewBox}
      preserveAspectRatio="none"
      aria-hidden="true"
      sx={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        fill: "none",
        stroke: "#E9B872",
        // עובי הקו נשאר אחיד גם כשהציור נמתח
        "& path": { vectorEffect: "non-scaling-stroke" },
        maskImage: fade,
        WebkitMaskImage: fade,
      }}
    >
      <g strokeWidth="0.9" opacity="0.6">
        {threads.map((path, index) => (
          <path key={index} d={path} />
        ))}
      </g>

      <g strokeWidth="1.6">
        {outlines.map((path) => (
          <path key={path} d={path} />
        ))}
      </g>
    </Box>
  );
}

export { GoldWave };
