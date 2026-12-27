import { useRef } from "react";
import { Box, GlobalStyles } from "@mui/material";

import { storyStops } from "../animation/scrollStory.js";
import { useStepScroll } from "../animation/useStepScroll.js";
import PortfolioScene from "./PortfolioScene.jsx";
import { StoryOverlay } from "./ui/StoryOverlay.jsx";
import { PageSections } from "./ui/PageSections.jsx";
import { Navbar } from "./ui/Navbar.jsx";
import { Footer } from "./ui/Footer.jsx";
import { AboutSection } from "./about/AboutSection.jsx";
import { SkillsSection } from "./skills/SkillsSection.jsx";
import { ProjectStack } from "./projects/ProjectStack.jsx";
import { ProjectPage } from "./projects/ProjectPage.jsx";
import { ContactSection } from "./contact/ContactSection.jsx";

// מבנה הדף: סיפור תלת-ממדי בארבע גלילות, ומתחתיו About, Skills, Projects ו-Contact

function PortfolioPage() {
  const storyRef = useRef();
  const overlayRef = useRef();

  useStepScroll(storyRef, overlayRef);

  return (
    <main id="top">
      <Navbar />

      {/* הדפדפן נצמד לתחנה אחת בכל גלילה */}

      <GlobalStyles styles={{ html: { scrollSnapType: "y mandatory" } }} />

      <Box
        ref={storyRef}
        sx={{ position: "relative", height: `${storyStops.length * 100}vh` }}
      >
        {/* התחנות: אזורים שקופים שהגלילה נעצרת בהם */}

        {storyStops.map((time, index) => (
          <Box
            key={time}
            sx={{
              position: "absolute",
              top: `${index * 100}vh`,
              width: "100%",
              height: "100vh",
              scrollSnapAlign: "start",
              scrollSnapStop: "always",
            }}
          />
        ))}

        {/* הסצנה נשארת דבוקה למסך (sticky) לאורך כל התחנות */}

        <Box sx={{ position: "sticky", top: 0, height: "100vh" }}>
          <PortfolioScene storyRef={storyRef} overlayRef={overlayRef} />

          <StoryOverlay overlayRef={overlayRef} />
        </Box>
      </Box>

      <PageSections>
        <AboutSection />

        <SkillsSection />

        <ProjectStack />

        <ContactSection />

        <Footer />
      </PageSections>

      <ProjectPage />
    </main>
  );
}

export { PortfolioPage };
