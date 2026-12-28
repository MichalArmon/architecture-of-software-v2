import { useState } from "react";
import { Box } from "@mui/material";
import { LogoFrame } from "../LogoFrame.jsx";
import { cover, plainButton } from "./featureStyles.js";

// טלפון קטן עם תפריט אמיתי: לחיצה על ההמבורגר פותחת וסוגרת אותו

function NavigationFeature({ image, links, logo }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Box sx={{ ...cover, display: "flex", justifyContent: "center", pt: "8%", bgcolor: "#1B1B1E" }}>
      <Box sx={{ position: "relative", width: "78%", overflow: "hidden", borderRadius: "14px 14px 0 0", bgcolor: "#FFFFFF" }}>
        <Box
          component="button"
          type="button"
          aria-label={isOpen ? "Close the menu" : "Open the menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          sx={{
            ...plainButton,
            width: "100%",
            height: 48,
            px: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: "#222222",
          }}
        >
          <Box sx={{ width: 92 }}>
            <LogoFrame {...logo} progress={1} />
          </Box>

          <Burger isOpen={isOpen} />
        </Box>

        <Box sx={{ position: "relative", height: "calc(100% - 48px)" }}>
          <Box component="img" src={image.src} alt={image.alt} loading="lazy" sx={cover} />

          <Box
            sx={{
              position: "absolute",
              inset: 0,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              alignContent: "center",
              gap: 1.5,
              px: 2.5,
              bgcolor: "#FFFFFF",
              color: "#222222",
              fontSize: 13,
              fontWeight: 500,
              textTransform: "uppercase",
              visibility: isOpen ? "visible" : "hidden",
              transform: isOpen ? "none" : "translateY(-100%)",
              transition: "transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1), visibility 0.45s",
            }}
          >
            {links.map((link) => (
              <span key={link}>{link}</span>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

// שלושה קווים שהופכים ל-X

function Burger({ isOpen }) {
  const lines = isOpen
    ? ["translateY(6px) rotate(45deg)", "scaleX(0)", "translateY(-6px) rotate(-45deg)"]
    : ["none", "none", "none"];

  return (
    <Box sx={{ display: "grid", gap: "4px" }}>
      {lines.map((transform, index) => (
        <Box key={index} style={{ transform }} sx={{ width: 20, height: 2, bgcolor: "currentColor", transition: "transform 0.3s" }} />
      ))}
    </Box>
  );
}

export { NavigationFeature };
