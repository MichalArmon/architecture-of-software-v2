import { Box } from "@mui/material";
import { TechIcon } from "../system/TechIcon.jsx";

// שורת אייקונים קטנים, והשם מתחת לכל אחד. הרשימה מגיעה מ-tools שב-about.json.
// להוסיף אחד: שורה ב-JSON, וקובץ svg באותו שם ב-public/images/tech

function SkillTools({ tools }) {
  return (
    <Box
      component="ul"
      sx={{
        mt: 2.5,
        mb: 0,
        p: 0,
        listStyle: "none",
        display: "flex",
        flexWrap: "wrap",
        rowGap: 1.75,
        columnGap: "clamp(9px, 1vw, 16px)",
      }}
    >
      {tools.map(({ name, icon }) => (
        <Box
          key={name}
          component="li"
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0.75,
            fontSize: 11.5,
            color: "rgba(255, 255, 255, 0.72)",
            transition: "color 0.3s",
            "&:hover": { color: "#FFC875" },
          }}
        >
          {/* currentColor: האייקון מקבל את צבע הטקסט, ולכן שניהם נצבעים יחד */}

          <TechIcon icon={icon} color="currentColor" size={24} />
          {name}
        </Box>
      ))}
    </Box>
  );
}

export { SkillTools };
