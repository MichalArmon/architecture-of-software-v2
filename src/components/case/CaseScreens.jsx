import { Box } from "@mui/material";
import { CaseTitle } from "./CaseTitle.jsx";
import { BrowserWindow } from "./BrowserWindow.jsx";

// אותו עמוד באתר, במחשב ובטלפון

function CaseScreens({ desktop, mobile }) {
  return (
    <Box component="section">
      <CaseTitle accent="screens">Selected</CaseTitle>

      <Box
        sx={{
          mt: { xs: 4, md: 5 },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: { xs: 2, md: 8 },
        }}
      >
        <BrowserWindow {...desktop} sx={{ flex: "0 1 860px", minWidth: 0 }} />

        <Box
          component="img"
          src={mobile.src}
          alt={mobile.alt}
          loading="lazy"
          sx={{
            display: "block",
            width: { xs: "27%", md: 250 },
            aspectRatio: "390 / 800",
            border: { xs: "3px solid #2A2A2D", md: "8px solid #2A2A2D" },
            borderRadius: { xs: "12px", md: "30px" },
            outline: "1px solid rgba(255, 255, 255, 0.35)",
            boxShadow: "0 40px 80px rgba(0, 0, 0, 0.7)",
          }}
        />
      </Box>
    </Box>
  );
}

export { CaseScreens };
