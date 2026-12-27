import { useRef } from "react";
import { Box, Dialog } from "@mui/material";
import { settings } from "../../animation/portfolioTimeline.js";
import { scrollToSection } from "../../animation/scrollToSection.js";

const { background, text } = settings.sections;

const buttonStyle = {
  p: 0,
  border: 0,
  bgcolor: "transparent",
  color: "inherit",
  font: "inherit",
  cursor: "pointer",
};

// התפריט בטלפון: מסך מלא עם קישורים גדולים

function MobileMenu({ links, isOpen, onClose }) {
  // הדף נעול לגלילה כל עוד התפריט פתוח, ולכן גוללים רק אחרי שהוא נסגר

  const targetRef = useRef(null);

  function handleSelect(id) {
    targetRef.current = id;
    onClose();
  }

  function handleExited() {
    if (targetRef.current) scrollToSection(targetRef.current);

    targetRef.current = null;
  }

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      fullScreen
      disableRestoreFocus
      aria-label="Menu"
      slotProps={{
        transition: { onExited: handleExited },
        paper: { sx: { bgcolor: background, backgroundImage: "none", color: text, px: 3 } },
      }}
    >
      <Box sx={{ height: 60, display: "flex", alignItems: "center", justifyContent: "flex-end" }}>
        <Box component="button" type="button" onClick={onClose} sx={{ ...buttonStyle, py: 1, fontSize: 15 }}>
          Close
        </Box>
      </Box>

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 3 }}>
        {links.map(({ id, label }) => (
          <Box
            key={id}
            component="button"
            type="button"
            onClick={() => handleSelect(id)}
            sx={{ ...buttonStyle, textAlign: "left", fontSize: 40, fontWeight: 800, textTransform: "uppercase" }}
          >
            {label}
          </Box>
        ))}
      </Box>
    </Dialog>
  );
}

export { MobileMenu };
