import { Box, Typography } from "@mui/material";
import { SectionLine } from "./SectionLine.jsx";
import { TechIcon } from "./TechIcon.jsx";

// הטכנולוגיות של הפרויקט. להוסיף אחת: שורה ב-JSON וקובץ svg ב-public/images/tech

function TechStack({ title, items, more }) {
  return (
    <Box component="section">
      <SectionLine title={title} />

      <Box sx={{ mt: 4, display: "flex", flexWrap: "wrap", columnGap: { xs: 3.5, md: 5 }, rowGap: 3 }}>
        {items.map(({ name, icon, color }) => (
          <Box key={name} sx={{ display: "flex", alignItems: "center", gap: 1.5, fontSize: 17 }}>
            <TechIcon icon={icon} color={color} />
            {name}
          </Box>
        ))}
      </Box>

      <Typography sx={{ mt: 3, fontSize: 15, opacity: 0.7 }}>{more}</Typography>
    </Box>
  );
}

export { TechStack };
