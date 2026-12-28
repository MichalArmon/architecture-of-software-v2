import { Box } from "@mui/material";

// תרשים: תיבות (nodes) וקווים ביניהן (edges).
// at הוא מרכז התיבה באחוזים [מצד שמאל, מלמעלה], ו-atMobile הוא המקום שלה בטלפון

const position = ({ at, atMobile }) => ({
  left: { xs: `${atMobile[0]}%`, md: `${at[0]}%` },
  top: { xs: `${atMobile[1]}%`, md: `${at[1]}%` },
});

const slowMove = {
  transition: "left 0.9s ease-in-out, top 0.9s ease-in-out",
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
};

function Diagram({ nodes, edges, isLit, dotAt, height, children }) {
  const find = (id) => nodes.find((node) => node.id === id);

  // קווים למחשב ולטלפון: אותם חיבורים, במיקומים אחרים

  const drawLines = (key) =>
    edges.map(([from, to]) => {
      const [x1, y1] = find(from)[key];
      const [x2, y2] = find(to)[key];
      const lit = isLit(from, to);

      return (
        <line
          key={from + to}
          {...{ x1, y1, x2, y2 }}
          stroke="var(--accent)"
          strokeWidth={lit ? 2 : 1}
          opacity={lit ? 1 : 0.22}
          vectorEffect="non-scaling-stroke"
          style={{ transition: "opacity 0.3s" }}
        />
      );
    });

  return (
    <Box sx={{ position: "relative", height }}>
      {[
        ["at", { xs: "none", md: "block" }],
        ["atMobile", { xs: "block", md: "none" }],
      ].map(([key, display]) => (
        <Box
          key={key}
          component="svg"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", display }}
        >
          {drawLines(key)}
        </Box>
      ))}

      {/* הנקודה שנוסעת. כשהיא מגיעה לתיבה היא נעלמת מאחוריה */}

      {dotAt && (
        <Box
          sx={{
            ...position(find(dotAt)),
            ...slowMove,
            position: "absolute",
            width: 14,
            height: 14,
            m: "-7px",
            borderRadius: "50%",
            bgcolor: "var(--accent)",
            boxShadow: "0 0 18px 4px rgba(217, 180, 95, 0.7)",
          }}
        />
      )}

      {children}
    </Box>
  );
}

// תיבה אחת בתרשים. כל מה שלא כתוב כאן (onClick, sx) עובר ל-Box

function DiagramNode({ node, isActive, sx, children, ...props }) {
  return (
    <Box
      {...props}
      sx={{
        ...sx,
        ...position(node),
        position: "absolute",
        transform: "translate(-50%, -50%)",
        borderRadius: "10px",
        border: "1px solid",
        borderColor: isActive ? "var(--accent)" : "rgba(217, 180, 95, 0.35)",
        bgcolor: isActive ? "#34483D" : "#1B211C",
        color: "#F1EBDD",
        transition: "background-color 0.4s, border-color 0.4s, opacity 0.3s",
      }}
    >
      {children}
    </Box>
  );
}

export { Diagram, DiagramNode };
