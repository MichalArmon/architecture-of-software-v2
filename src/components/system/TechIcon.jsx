import { Box } from "@mui/material";

// לוגו של טכנולוגיה. ה-SVG משמש כמסכה, והצבע מגיע מ-color ב-JSON

function TechIcon({ icon, color, size = 28 }) {
  return (
    <Box
      component="span"
      style={{ maskImage: `url(/images/tech/${icon}.svg)`, backgroundColor: color }}
      sx={{
        display: "inline-block",
        flexShrink: 0,
        width: size,
        height: size,
        maskSize: "contain",
        maskRepeat: "no-repeat",
        maskPosition: "center",
      }}
    />
  );
}

export { TechIcon };
