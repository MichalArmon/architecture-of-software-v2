import { Button } from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import contact from "../../presets/contact.json" with { type: "json" };
import { contactButtonStyle } from "./contactButtonStyle.js";

// אותו קישור מופיע גם בתחתית הדף, ולכן הוא נמצא ברשימה links שב-contact.json

const { href } = contact.links.find(({ label }) => label === "LinkedIn");

function LinkedInButton() {
  return (
    <Button href={href} target="_blank" rel="noreferrer" startIcon={<LinkedInIcon />} sx={contactButtonStyle}>
      LinkedIn
    </Button>
  );
}

export { LinkedInButton };
