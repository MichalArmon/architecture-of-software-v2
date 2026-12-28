import { useRef, useState } from "react";
import { Box, Typography } from "@mui/material";
import { useSteps } from "../../animation/useSteps.js";
import { Lightbox } from "../case/Lightbox.jsx";
import { SectionLine } from "./SectionLine.jsx";
import { ScreenStack } from "./ScreenStack.jsx";
import { plainButton, serif } from "./systemStyles.js";

// שלושה כרטיסים עם מסכים אמיתיים מהאתר. לחיצה על מסך פותחת אותו בגדול

function CustomerExperience({ title, text, cards }) {
  const [opened, setOpened] = useState(null);

  return (
    <Box component="section">
      <SectionLine title={title} text={text} />

      <Box
        sx={{
          mt: { xs: 4, md: 6 },
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(3, minmax(0, 1fr))" },
          gap: { xs: 6, md: 3 },
        }}
      >
        {cards.map((card) => (
          <ExperienceCard key={card.caption} {...card} onOpen={setOpened} />
        ))}
      </Box>

      {opened && (
        <Lightbox label={opened.alt} onClose={() => setOpened(null)}>
          <Box
            component="img"
            src={opened.src}
            alt={opened.alt}
            sx={{
              maxWidth: "100%",
              maxHeight: "100%",
              minHeight: 0,
              objectFit: "contain",
              borderRadius: "10px",
            }}
          />
        </Lightbox>
      )}
    </Box>
  );
}

function ExperienceCard({ caption, screens, onOpen }) {
  const ref = useRef();
  const [step, selectStep] = useSteps(ref, screens.length, 3.5);

  return (
    <Box ref={ref} sx={{ position: "relative", textAlign: "center" }}>
      <Box
        component="button"
        type="button"
        aria-label={`Enlarge: ${screens[step].alt}`}
        onClick={() => onOpen(screens[step])}
        sx={{
          ...plainButton,
          display: "block",
          width: "100%",
          overflow: "hidden",
          borderRadius: "10px",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.55)",
          transition: "transform 0.5s",
          "&:hover": { transform: "translateY(-6px)" },
        }}
      >
        <ScreenStack screens={screens} current={step} />
      </Box>

      <Typography component="h3" sx={{ mt: 2.5, fontFamily: serif, fontSize: 26, fontStyle: "italic" }}>
        {caption}
      </Typography>

      {/* השלבים: לחיצה על שם עוצרת עליו */}

      {screens.length > 1 && (
        <Box sx={{ mt: 1, display: "flex", justifyContent: "center", gap: 2.5 }}>
          {screens.map(({ label }, index) => (
            <Box
              key={label}
              component="button"
              type="button"
              aria-pressed={index === step}
              onClick={() => selectStep(index)}
              sx={{
                ...plainButton,
                py: 0.5,
                fontSize: 14,
                borderBottom: "1px solid",
                borderColor: index === step ? "var(--accent)" : "transparent",
                opacity: index === step ? 1 : 0.65,
                transition: "opacity 0.3s, border-color 0.3s",
              }}
            >
              {label}
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}

export { CustomerExperience };
