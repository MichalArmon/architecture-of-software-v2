import { Box } from "@mui/material";

// גרעיניות עדינה כמו טיח. feTurbulence הוא מחולל רעש שמובנה ב-SVG

const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.09 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

// הרקע של כל העמוד: המרקם, וכתמי אור רכים בירוק ובזהב לאורך הגלילה.
// בכל כתם: רוחב וגובה, ואז המיקום באחוזים מהעמוד

const lights = [
  "radial-gradient(60vw 480px at 100% 26%, rgba(52, 72, 61, 0.5), transparent)",
  "radial-gradient(50vw 460px at 10% 42%, rgba(120, 98, 56, 0.2), transparent)",
  "radial-gradient(60vw 560px at 0% 62%, rgba(52, 72, 61, 0.5), transparent)",
  "radial-gradient(50vw 460px at 90% 78%, rgba(120, 98, 56, 0.2), transparent)",
];

function PageTexture() {
  return (
    <Box
      sx={{
        position: "absolute",
        // עד הקצוות של ProjectPage
        inset: { xs: "-90px -24px", md: "-110px -6vw" },
        pointerEvents: "none",
        backgroundImage: [grain, ...lights].join(),
      }}
    />
  );
}

export { PageTexture };
