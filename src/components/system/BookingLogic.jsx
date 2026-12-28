import { Box, Link, Typography } from "@mui/material";
import { SectionLine } from "./SectionLine.jsx";
import { AvailabilityDemo } from "./demos/AvailabilityDemo.jsx";
import { HoldDemo } from "./demos/HoldDemo.jsx";
import { RuleDemo } from "./demos/RuleDemo.jsx";
import { panel, serif } from "./systemStyles.js";

// type ב-JSON קובע איזו הדגמה חיה מופיעה בכרטיס

const demos = {
  availability: AvailabilityDemo,
  hold: HoldDemo,
  rule: RuleDemo,
};

function BookingLogic({ title, text, demos: items }) {
  return (
    <Box component="section">
      <SectionLine title={title} text={text} />

      <Box
        sx={{
          mt: { xs: 4, md: 6 },
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "repeat(3, minmax(0, 1fr))" },
          columnGap: 3,
          rowGap: 7,
        }}
      >
        {items.map((item) => (
          <LogicCard key={item.type} {...item} />
        ))}
      </Box>
    </Box>
  );
}

function LogicCard({ type, title, text, code, source, ...content }) {
  const Demo = demos[type];

  return (
    <Box>
      <Box sx={{ ...panel, height: 350, p: { xs: 2, sm: 3 }, display: "flex", flexDirection: "column" }}>
        <Demo {...content} />
      </Box>

      <Typography component="h3" sx={{ mt: 3, fontFamily: serif, fontSize: 27, lineHeight: 1.2 }}>
        {title}
      </Typography>

      <Typography sx={{ mt: 1.5, fontSize: 16, lineHeight: 1.65, opacity: 0.8 }}>{text}</Typography>

      {/* השורה מהקוד שעושה את זה, וקישור לקובץ האמיתי */}

      <Box
        component="code"
        sx={{
          display: "block",
          mt: 2,
          fontFamily: "Consolas, monospace",
          fontSize: 14,
          color: "var(--accent)",
        }}
      >
        {code}
      </Box>

      <Link
        href={source.href}
        target="_blank"
        rel="noreferrer"
        color="inherit"
        sx={{
          display: "inline-block",
          mt: 1,
          fontSize: 14,
          opacity: 0.75,
          textDecorationColor: "rgba(255, 255, 255, 0.4)",
        }}
      >
        See it in {source.label} ↗
      </Link>
    </Box>
  );
}

export { BookingLogic };
