import { useId, useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";

const gold = "#FFC875";

const fields = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "message", label: "Message", multiline: true, minRows: 4 },
];

// שדה עם קו תחתון בלבד, בצבעים של הרקע הכהה

const fieldStyle = {
  "& .MuiInputBase-root": { color: "inherit", fontSize: 17 },
  "& .MuiInputLabel-root": { color: "rgba(255, 255, 255, 0.65)" },
  "& .MuiInputLabel-root.Mui-focused": { color: gold },
  "& .MuiInput-root::before": { borderColor: "rgba(255, 255, 255, 0.35)" },
  "& .MuiInput-root:hover:not(.Mui-disabled)::before": { borderColor: "#FFFFFF" },
  "& .MuiInput-root::after": { borderColor: gold },
  "& .MuiFormLabel-asterisk": { display: "none" },
  "& input:-webkit-autofill": {
    WebkitTextFillColor: "#FFFFFF",
    transition: "background-color 9999s",
  },
};

// status: idle = ממתין, sending = בשליחה, sent = נשלח,
// badEmail = השירות דחה את כתובת המייל, error = נכשל

const messages = {
  sent: "Thank you! Your message is on its way.",
  badEmail: "This email address doesn't look complete. Please check it and send again.",
  error: "Something went wrong and the message was not sent. Please try again.",
};

function ContactForm({ endpoint }) {
  const [status, setStatus] = useState("idle");

  // הטופס מופיע פעמיים: באזור Contact ובחלון. useId נותן לכל אחד מזהים משלו

  const formId = useId();

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;

    setStatus("sending");

    try {
      if (!endpoint) throw new Error("contact.json: endpoint is empty");

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });

      // 422 = השירות קיבל את הפנייה, אבל אחד השדות לא תקין

      if (response.status === 422) {
        const { errors = [] } = await response.json();

        if (errors.some((error) => error.field === "email")) {
          setStatus("badEmail");
          return;
        }
      }

      if (!response.ok) throw new Error(`Form service answered ${response.status}`);

      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  const failed = status === "error" || status === "badEmail";

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ display: "flex", flexDirection: "column", gap: 4 }}
    >
      {fields.map((field) => (
        <TextField key={field.name} {...field} id={`${formId}-${field.name}`} variant="standard" required fullWidth sx={fieldStyle} />
      ))}

      {/* מלכודת לרובוטים: אדם לא רואה את השדה, והשירות מסנן הודעות שמילאו אותו */}

      <Box component="input" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" sx={{ display: "none" }} />

      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 3 }}>
        <Button
          type="submit"
          loading={status === "sending"}
          sx={{
            px: 4,
            py: 1.5,
            borderRadius: "30px",
            bgcolor: gold,
            color: "#08080A",
            fontSize: 16,
            fontWeight: 700,
            textTransform: "none",
            "&:hover": { bgcolor: "#FFFFFF" },
          }}
        >
          Send message
        </Button>

        <Typography role="status" sx={{ flex: "1 1 200px", color: failed ? "#FF9D8A" : gold }}>
          {messages[status]}
        </Typography>
      </Box>
    </Box>
  );
}

export { ContactForm };
