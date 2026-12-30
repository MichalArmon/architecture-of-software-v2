import { Box } from "@mui/material";

// קו הזהב שעל הרצפה, באחוזים מגודל המסך: מתחיל למטה באמצע ועולה ימינה

const curve = "M36 100 C 62 93, 66 80, 78 74 S 94 69, 101 68";

// הרצפה: אור חלש מתחת לחלונות, וקו זהב שזורם עליה כמו הקווים של הפביליון

function ProjectFloor() {
  return (
    <Box sx={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <Box
        sx={{
          position: "absolute",
          inset: "calc(var(--floor) - 14vh) 0 0",
          background: "radial-gradient(70% 45% at 45% 45%, rgba(255, 226, 190, 0.1), transparent)",
        }}
      />

      <Box
        component="svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        sx={{
          display: { xs: "none", md: "block" },
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <defs>
          <linearGradient id="floor-gold">
            <stop offset="0" stopColor="#FFC875" stopOpacity="0" />
            <stop offset="0.5" stopColor="#FFC875" />
            <stop offset="1" stopColor="#FFC875" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* אותו קו שלוש פעמים: שניים רחבים וחלשים להילה, ואחד דק */}

        {[
          [22, 0.05],
          [8, 0.12],
          [1.5, 1],
        ].map(([width, opacity]) => (
          <path
            key={width}
            d={curve}
            fill="none"
            stroke="url(#floor-gold)"
            strokeWidth={width}
            opacity={opacity}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </Box>
    </Box>
  );
}

export { ProjectFloor };
