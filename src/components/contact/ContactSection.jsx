import { Box, Typography } from "@mui/material";
import contact from "../../presets/contact.json" with { type: "json" };
import { SectionTitle } from "../ui/SectionTitle.jsx";
import { ContactForm } from "./ContactForm.jsx";
import { LinkedInButton } from "./LinkedInButton.jsx";
import { WhatsAppButton } from "./WhatsAppButton.jsx";

// אזור יצירת הקשר: כותרת, משפט וכפתורים לוואטסאפ ולינקדין בצד אחד, הטופס בצד השני.
// הטקסט וכתובת השליחה (endpoint) מגיעים מ-contact.json

function ContactSection() {
  return (
    <Box
      component="section"
      id="contact"
      sx={{
        scrollSnapAlign: "start",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        px: { xs: 3, md: "6vw" },
        py: { xs: 12, md: 12 },
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 1280,
          mx: "auto",
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(2, minmax(0, 1fr))" },
          gap: { xs: 6, md: 10 },
        }}
      >
        <Box>
          <SectionTitle accent="talk">Let's</SectionTitle>

          <Typography sx={{ mt: 3, maxWidth: 400, fontSize: 18, lineHeight: 1.7, opacity: 0.85 }}>
            {contact.text}
          </Typography>

          <Box sx={{ mt: 4, display: "flex", flexWrap: "wrap", gap: 2 }}>
            <WhatsAppButton />
            <LinkedInButton />
          </Box>
        </Box>

        <ContactForm endpoint={contact.endpoint} />
      </Box>
    </Box>
  );
}

export { ContactSection };
