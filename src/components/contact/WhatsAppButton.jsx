import { Button } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import contact from "../../presets/contact.json" with { type: "json" };
import { contactButtonStyle } from "./contactButtonStyle.js";

// המספר וההודעה המוכנה מגיעים מ-contact.json.
// encodeURIComponent מתרגמת רווחים וסימנים, כדי שאפשר יהיה לשים אותם בתוך קישור

const { number, message } = contact.whatsapp;

const href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

function WhatsAppButton() {
  return (
    <Button
      href={href}
      target="_blank"
      rel="noreferrer"
      startIcon={<WhatsAppIcon />}
      sx={contactButtonStyle}
    >
      Chat on WhatsApp
    </Button>
  );
}

export { WhatsAppButton };
