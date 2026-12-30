import { Box } from "@mui/material";

const twoDigits = (number) => String(number).padStart(2, "0");

// החצים והמספר. אחרי הפרויקט האחרון חוזרים לראשון

function ProjectArrows({ index, count, edge, onSelect }) {
  return (
    <Box
      sx={{
        position: "absolute",
        right: edge,
        bottom: { xs: 28, md: 56 },
        display: "flex",
        alignItems: "center",
        gap: 3,
        fontSize: 16,
        letterSpacing: "0.08em",
        fontVariantNumeric: "tabular-nums",
      }}
    >
      <Arrow label="Previous project" onClick={() => onSelect((index - 1 + count) % count)}>
        <path d="M19 12H5M11 6l-6 6 6 6" />
      </Arrow>

      <span>
        {twoDigits(index + 1)} / {twoDigits(count)}
      </span>

      <Arrow label="Next project" onClick={() => onSelect((index + 1) % count)}>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </Arrow>
    </Box>
  );
}

function Arrow({ label, onClick, children }) {
  return (
    <Box
      component="button"
      type="button"
      aria-label={label}
      onClick={onClick}
      sx={{
        width: 46,
        height: 46,
        p: 0,
        display: "grid",
        placeItems: "center",
        borderRadius: "50%",
        border: "1px solid rgba(255, 255, 255, 0.4)",
        bgcolor: "transparent",
        color: "inherit",
        cursor: "pointer",
        transition: "border-color 0.3s, color 0.3s",
        "&:hover, &:focus-visible": { borderColor: "#FFC875", color: "#FFC875", outline: "none" },
      }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        {children}
      </svg>
    </Box>
  );
}

export { ProjectArrows };
