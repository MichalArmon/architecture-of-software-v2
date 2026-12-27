import { Box } from "@mui/material";
import { createPavilionMark } from "../../geometry/createPavilionMark.js";

const lineWidth = 9;

// הגיאומטריה קבועה, ולכן מחושבת פעם אחת

const { lines, viewBox } = createPavilionMark(lineWidth / 2);

// הסימן הזהוב: צלעות הפביליון כציור גרפי

function PavilionMark() {
  return (
    <Box
      component="svg"
      viewBox={viewBox}
      aria-hidden="true"
      sx={{
        display: "block",
        width: "100%",
        fill: "none",
        stroke: "#FFC875",
        strokeWidth: lineWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }}
    >
      {lines.map((points, index) => (
        <polyline key={index} points={points} />
      ))}
    </Box>
  );
}

export { PavilionMark };
