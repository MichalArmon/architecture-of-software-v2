import { useState } from "react";
import { Box } from "@mui/material";
import { scrollToSection } from "../../animation/scrollToSection.js";
import { useActiveSection } from "../../animation/useActiveSection.js";
import { ContactDialog } from "../contact/ContactDialog.jsx";
import { BracketMark } from "../loading/BracketMark.jsx";
import { MobileMenu } from "./MobileMenu.jsx";

// הקישורים, לפי סדר האזורים בדף. id הוא ה-id של האזור

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "What I do" },
  { id: "projects", label: "Work" },
  { id: "contact", label: "Contact" },
];

// במחשב הקישור Contact הוחלף בכפתור Let's talk. בתפריט של הטלפון הוא נשאר

const desktopLinks = links.filter(({ id }) => id !== "contact");

const sectionIds = links.map(({ id }) => id);

const buttonStyle = {
  p: 0,
  py: 1,
  border: 0,
  bgcolor: "transparent",
  color: "inherit",
  font: "inherit",
  cursor: "pointer",
};

// הסרגל העליון. מעל האנימציה הוא שקוף, והצבע שלו מתחלף יחד עם הרקע:
// data-night הוא הסימן ש-writeStoryState רושם. באזורים שמתחת יש לו רקע כהה

function Navbar() {
  const active = useActiveSection(sectionIds);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <Box
      component="header"
      // mui-fixed: הסרגל לא זז הצידה כשנפתח חלון מעל הדף
      className="mui-fixed"
      sx={{
        position: "fixed",
        inset: "0 0 auto",
        zIndex: 1100,
        px: { xs: 3, md: "6vw" },
        color: "#232323",
        transition: "color 0.8s, background-color 0.4s",
        "body:has([data-night='true']) &": { color: "#F3E6CC" },
        ...(active && {
          "&, body:has([data-night='true']) &": { color: "#FFFFFF" },
          bgcolor: "rgba(8, 8, 10, 0.72)",
          backdropFilter: "blur(12px)",
        }),
      }}
    >
      <Box
        component="nav"
        aria-label="Main"
        sx={{
          maxWidth: 1280,
          height: 60,
          mx: "auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 15,
        }}
      >
        {/* ה-M והשם. בפתיחה (data-text=0) הם מוסתרים, כי השם כבר כתוב בכותרת הגדולה */}

        <Box
          component="button"
          type="button"
          aria-label="Michal Armon, back to top"
          onClick={() => scrollToSection("top")}
          sx={{
            ...buttonStyle,
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            fontSize: 17,
            fontWeight: 500,
            transition: "opacity 0.5s, visibility 0.5s",
            ...(!active && {
              "body:has([data-text='0']) &": { opacity: 0, visibility: "hidden" },
            }),
          }}
        >
          <BracketMark fontSize={30} isStill isBold />

          {/* בטלפון צר מאוד אין מקום לשם, ונשאר רק הלוגו */}

          <Box component="span" sx={{ whiteSpace: "nowrap", "@media (max-width: 359px)": { display: "none" } }}>
            Michal Armon
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 2, md: 5 } }}>
          {desktopLinks.map(({ id, label }) => (
            <Box
              key={id}
              component="button"
              type="button"
              aria-current={active === id ? "true" : undefined}
              onClick={() => scrollToSection(id)}
              sx={{
                ...buttonStyle,
                display: { xs: "none", md: "block" },
                borderBottom: "2px solid transparent",
                transition: "border-color 0.3s",
                "&:hover, &[aria-current]": { borderColor: "#FFC875" },
              }}
            >
              {label}
            </Box>
          ))}

          <Box
            component="button"
            type="button"
            onClick={() => setIsContactOpen(true)}
            sx={{
              ...buttonStyle,
              px: { xs: 1.75, md: 2.5 },
              borderRadius: "30px",
              bgcolor: "#FFC875",
              color: "#08080A",
              fontWeight: 600,
              whiteSpace: "nowrap",
              transition: "background-color 0.3s",
              "&:hover": { bgcolor: "#FFFFFF" },
            }}
          >
            Let's talk
          </Box>

          <Box
            component="button"
            type="button"
            onClick={() => setIsMenuOpen(true)}
            sx={{ ...buttonStyle, display: { md: "none" } }}
          >
            Menu
          </Box>
        </Box>
      </Box>

      <MobileMenu
        links={links}
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />

      <ContactDialog isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </Box>
  );
}

export { Navbar };
