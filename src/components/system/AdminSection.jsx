import { useState } from "react";
import { Box, Typography } from "@mui/material";
import { ScreenStack } from "./ScreenStack.jsx";
import { SectionLine } from "./SectionLine.jsx";
import { Leaf } from "./Leaf.jsx";
import { plainButton } from "./systemStyles.js";

// מסך הניהול ולידו רשימת היכולות. בחירה ביכולת מחליפה את המסך.
// gridTemplateAreas קובע את הסידור: במחשב המסך משמאל, ובטלפון בין הכותרת לרשימה

function AdminSection({ title, items }) {
  const [current, setCurrent] = useState(0);

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        display: "grid",
        gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1.5fr) minmax(0, 1fr)" },
        gridTemplateAreas: { xs: '"title" "screen" "list"', md: '"screen title" "screen list"' },
        columnGap: 6,
        rowGap: 3,
        alignContent: "center",
      }}
    >
      <Leaf side="right" sx={{ bottom: "-170px", width: { xs: "24vw", md: "11vw" } }} />

      <Box
        sx={{
          gridArea: "screen",
          alignSelf: "center",
          position: "relative",
          p: { xs: "6px", md: "12px" },
          borderRadius: "16px",
          bgcolor: "#1D211C",
          border: "1px solid rgba(255, 255, 255, 0.22)",
          boxShadow: "0 40px 80px rgba(0, 0, 0, 0.6)",
        }}
      >
        <Box sx={{ overflow: "hidden", borderRadius: "8px" }}>
          <ScreenStack screens={items} current={current} />
        </Box>
      </Box>

      <Box sx={{ gridArea: "title", alignSelf: "end" }}>
        <SectionLine title={title} />
      </Box>

      <Box sx={{ gridArea: "list", position: "relative" }}>
        {items.map((item, index) => {
          const isActive = index === current;

          return (
            <Box
              key={item.title}
              component="button"
              type="button"
              aria-pressed={isActive}
              onClick={() => setCurrent(index)}
              sx={{
                ...plainButton,
                display: "flex",
                gap: 2,
                width: "100%",
                py: 1.75,
                opacity: isActive ? 1 : 0.66,
                transition: "opacity 0.3s",
                "&:hover": { opacity: 1 },
              }}
            >
              <Box component="span" sx={{ color: "var(--accent)", fontSize: 20, lineHeight: 1.3 }}>
                ✓
              </Box>

              <Box component="span">
                <Typography
                  component="span"
                  sx={{
                    display: "block",
                    fontSize: 20,
                    fontWeight: 500,
                    color: isActive ? "var(--accent)" : "inherit",
                  }}
                >
                  {item.title}
                </Typography>

                <Typography
                  component="span"
                  sx={{ display: "block", mt: 0.5, fontSize: 15, lineHeight: 1.55 }}
                >
                  {item.text}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

export { AdminSection };
