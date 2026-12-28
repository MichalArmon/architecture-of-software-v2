import { Box, Dialog } from "@mui/material";

// חלון כהה במסך מלא, לתמונות גדולות ולסרטון. Esc או Close סוגרים אותו

function Lightbox({ label, onClose, onKeyDown, children }) {
  return (
    <Dialog
      open
      fullScreen
      onClose={onClose}
      onKeyDown={onKeyDown}
      slotProps={{
        paper: {
          "aria-label": label,
          sx: { bgcolor: "rgba(8, 8, 10, 0.96)", backgroundImage: "none", color: "#FFFFFF" },
        },
      }}
    >
      <Box
        component="button"
        type="button"
        onClick={onClose}
        sx={{
          position: "absolute",
          top: 20,
          right: { xs: 20, md: 40 },
          p: 1,
          border: 0,
          bgcolor: "transparent",
          color: "inherit",
          font: "inherit",
          cursor: "pointer",
        }}
      >
        Close ✕
      </Box>

      <Box
        sx={{
          flex: 1,
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
          px: { xs: 2, md: 8 },
          pt: 8,
          pb: 3,
        }}
      >
        {children}
      </Box>
    </Dialog>
  );
}

export { Lightbox };
