import { useCallback, useRef, useState } from "react";
import { Box, GlobalStyles } from "@mui/material";

import { storyStops } from "../animation/scrollStory.js";
import { useIsOnScreen } from "../animation/useIsOnScreen.js";
import { useStepScroll } from "../animation/useStepScroll.js";
import { useProjectId } from "../animation/projectRoute.js";
import PortfolioScene from "./PortfolioScene.jsx";
import { LoadingScreen } from "./loading/LoadingScreen.jsx";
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

  // goNext מעבירה לתחנה הבאה, כמו גלילה אחת. הרמז SCROLL משתמש בה בלחיצה

  const goNext = useStepScroll(storyRef, overlayRef);

  const isStoryOnScreen = useIsOnScreen(storyRef);

  // מסך הטעינה מופיע רק בכניסה לדף הבית. קישור ישיר לפרויקט מדלג עליו

  const projectId = useProjectId();
  const [isLoading, setIsLoading] = useState(!projectId);

  // useCallback שומר על אותה פונקציה, כדי שהיציאה לא תתחיל מחדש ב-render

  const handleLoaded = useCallback(() => setIsLoading(false), []);

  return (
    <main id="top">
      <Navbar />

      {/* הדפדפן נצמד לתחנה אחת בכל גלילה, רק כשהסיפור על המסך.
          באזורים שמתחתיו הגלילה חופשית, ולא מושכת חזרה למעלה */}

      {isStoryOnScreen && <GlobalStyles styles={{ html: { scrollSnapType: "y mandatory" } }} />}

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

          <StoryOverlay overlayRef={overlayRef} onNext={isLoading ? null : goNext} />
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

      {isLoading && <LoadingScreen overlayRef={overlayRef} onDone={handleLoaded} />}
    </main>
  );
}

export { PortfolioPage };
