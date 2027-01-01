import { Box, Dialog, Typography } from "@mui/material";
import contact from "../../presets/contact.json" with { type: "json" };
import { settings } from "../../animation/portfolioTimeline.js";
import { SectionTitle } from "../ui/SectionTitle.jsx";
import { ContactForm } from "./ContactForm.jsx";
import { LinkedInButton } from "./LinkedInButton.jsx";
import { WhatsAppButton } from "./WhatsAppButton.jsx";

const { background, text } = settings.sections;

// החלון שנפתח מהכפתור Let's talk שבתפריט: וואטסאפ ולינקדין, ומתחתיהם אותו טופס של אזור Contact.
// Dialog של MUI מטפל ב-Esc, במקלדת ובנעילת הגלילה שמאחור

function ContactDialog({ isOpen, onClose }) {
  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      aria-label="Let's talk"
      // הגלילה בתוך החלון לא מפעילה את הסיפור שמאחוריו
      onWheel={(event) => event.stopPropagation()}
      slotProps={{
        paper: {
          sx: {
            m: 2,
            width: "calc(100% - 32px)",
            p: { xs: 3, md: 5 },
            border: "1px solid rgba(255, 255, 255, 0.18)",
            borderRadius: "20px",
            bgcolor: background,
            backgroundImage: "none",
            color: text,
          },
        },
      }}
    >
      <Box
        component="button"
        type="button"
        onClick={onClose}
        sx={{
          alignSelf: "flex-end",
          p: 1,
          m: -1,
          border: 0,
          bgcolor: "transparent",
          color: "inherit",
          font: "inherit",
          fontSize: 15,
          cursor: "pointer",
          "&:hover": { color: "#FFC875" },
        }}
      >
        Close
      </Box>

      <SectionTitle accent="talk">Let's</SectionTitle>

      <Typography sx={{ mt: 2, mb: 3, fontSize: 17, lineHeight: 1.6, opacity: 0.85 }}>
        {contact.text}
      </Typography>

      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
        <WhatsAppButton />
        <LinkedInButton />
      </Box>

      <Typography sx={{ mt: 4, mb: 2, fontSize: 15, opacity: 0.7 }}>
        Or leave a message here
      </Typography>

      <ContactForm endpoint={contact.endpoint} />
    </Dialog>
  );
}

export { ContactDialog };
