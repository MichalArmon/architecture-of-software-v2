import { ButtonBase, Box } from "@mui/material";

// רמז לגלילה: עכבר קטן שנקודה יורדת בתוכו, ומתחתיו המילה SCROLL.
// מופיע כשקטע מסתיים והסיפור מחכה. אפשר לגלול, ואפשר גם ללחוץ עליו

// כתם רך בצבע הקרקע (ובלילה בצבע השמיים), בלי קצוות, כדי שהרמז ייקרא גם מעל הצללים

const getGlow = (color) => `radial-gradient(closest-side, ${color} 55%, transparent)`;

function ScrollHint({ onNext }) {
  return (
    <ButtonBase
      disableRipple
      onClick={onNext}
      aria-label="Continue the story"
      sx={{
        position: "absolute",
        left: "50%",
        bottom: 0,
        transform: "translateX(-50%)",
        flexDirection: "column",
        gap: 0.75,
        width: 170,
        height: 104,
        color: "inherit",
        fontFamily: "inherit",
        fontSize: 12,
        fontWeight: 500,
        letterSpacing: 3,
        background: getGlow("rgba(203, 202, 200, 0.95)"),
        "[data-night='true'] &": { background: getGlow("rgba(11, 20, 36, 0.8)") },

        // מוסתר בזמן שקטע רץ, ואז גם אי אפשר ללחוץ עליו
        opacity: 0,
        visibility: "hidden",
        transition: "opacity 0.6s, visibility 0.6s",
        "[data-waiting='true'] &": {
          opacity: 1,
          visibility: "visible",
          pointerEvents: "auto",
        },
        "&:focus-visible": { outline: "2px solid currentColor" },
      }}
    >
      <Box
        component="span"
        sx={{
          position: "relative",
          width: 24,
          height: 38,
          border: "1.5px solid currentColor",
          borderRadius: "12px",
          "&::after": {
            content: '""',
            position: "absolute",
            left: "calc(50% - 2.5px)",
            top: 6,
            width: 5,
            height: 5,
            borderRadius: "50%",
            bgcolor: "currentColor",
            animation: "scrollDot 1.8s ease-in-out infinite",
          },
          "@keyframes scrollDot": {
            "0%": { transform: "translateY(0)", opacity: 0 },
            "25%": { opacity: 1 },
            "75%": { opacity: 1 },
            "100%": { transform: "translateY(18px)", opacity: 0 },
          },
          "@media (prefers-reduced-motion: reduce)": {
            "&::after": { animation: "none" },
          },
        }}
      />

      {/* הרווח שאחרי האות האחרונה מוזז, כדי שהמילה תשב בדיוק באמצע */}

      <Box component="span" sx={{ mr: "-3px" }}>
        SCROLL
      </Box>
    </ButtonBase>
  );
}

export { ScrollHint };
