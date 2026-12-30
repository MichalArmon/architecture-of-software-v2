import { Box } from "@mui/material";

// העובי של החלון: כמה שכבות זהות, אחת מאחורי השנייה, כמו ערימה של דפים.
// ביחד הן נראות כמו לוח אחד, והדופן עוטפת גם את הפינות העגולות.
// --thickness ו---radius מגיעים מ-ProjectStack

const layers = [5, 4, 3, 2, 1];

// כשהחלון עובר ונעלם העובי נעלם ראשון, אחרת רואים את השכבות דרך החלון השקוף

const opacity = "clamp(0, 1 - var(--passed) * 10, 1)";

function ProjectEdge({ isFront }) {
  return layers.map((layer) => (
    <Box
      key={layer}
      sx={{
        position: "absolute",
        inset: 0,
        opacity,
        borderRadius: "var(--radius)",
        bgcolor: isFront ? "#8A6430" : "#34343A",
        transform: `translateZ(calc(var(--thickness) * ${-layer / layers.length}))`,
        transition: "background-color 0.5s",
      }}
    />
  ));
}

export { ProjectEdge };
