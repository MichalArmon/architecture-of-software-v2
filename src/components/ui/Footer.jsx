import { Box, Link } from "@mui/material";
import contact from "../../presets/contact.json" with { type: "json" };
import { scrollToSection } from "../../animation/scrollToSection.js";

const year = new Date().getFullYear();

const hover = { "&:hover": { color: "#FFC875" } };

// השורה שסוגרת את הדף. הקישורים מגיעים מ-contact.json

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        // הדפדפן יכול להיעצר גם בסוף הדף, ולא רק בתחילת האזור האחרון
        scrollSnapAlign: "end",
        px: { xs: 3, md: "6vw" },
        fontSize: 14,
      }}
    >
      <Box
        sx={{
          maxWidth: 1280,
          mx: "auto",
          py: 4,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: 3,
          borderTop: "1px solid rgba(255, 255, 255, 0.15)",
        }}
      >
        <Box sx={{ opacity: 0.7 }}>
          © {year} Michal Armon. Designed and built with React and Three.js.
        </Box>

        <Box sx={{ display: "flex", gap: 4 }}>
          {contact.links.map(({ label, href }) => (
            <Link key={label} href={href} target="_blank" rel="noreferrer" color="inherit" underline="none" sx={hover}>
              {label} ↗
            </Link>
          ))}

          <Link component="button" type="button" onClick={() => scrollToSection("top")} color="inherit" underline="none" sx={{ font: "inherit", ...hover }}>
            Back to top ↑
          </Link>
        </Box>
      </Box>
    </Box>
  );
}

export { Footer };
