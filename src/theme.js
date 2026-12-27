import { createTheme } from "@mui/material/styles";

// הטקסטים של MUI יורשים את הפונט של הדף.
// הפונט עצמו נבחר במקום אחד: font-family שב-index.css (ונטען ב-index.html)

const theme = createTheme({
  typography: { fontFamily: "inherit" },
});

export { theme };
