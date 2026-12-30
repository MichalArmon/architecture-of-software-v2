import { useRef, useState } from "react";
import { Box } from "@mui/material";
import { settings } from "../../animation/portfolioTimeline.js";
import { useStackScroll } from "../../animation/useStackScroll.js";
import { SectionTitle } from "../ui/SectionTitle.jsx";
import { projects } from "./projectList.js";
import { ProjectPlane } from "./ProjectPlane.jsx";
import { ProjectCaption } from "./ProjectCaption.jsx";

// scrollPerProject: כמה גוללים לכל פרויקט, באחוזים מגובה המסך.
// spacing: המרחק בין הדפים, ביחס לרוחב של דף. tilt ו-turn: זוויות הערימה

const { scrollPerProject, spacing, desktop, mobile } = settings.projectStack;

// השוליים של התוכן, זהים לסרגל העליון ולשאר האזורים

const edge = "max(6vw, (100% - 1280px) / 2)";

const getRotation = ({ tilt, turn }) => `rotateX(${tilt}deg) rotateY(${turn}deg)`;

// הפרויקטים כערימה של דפים שנסוגה לעומק. הגלילה מקדמת את הערימה,
// ודף שעבר חוזר לסוף שלה. כך תמיד רואים את כל הפרויקטים

function ProjectStack() {
  const trackRef = useRef();

  // current: הדף הקדמי לפי הגלילה. active: הדף שהפרטים שלו מוצגים

  const current = useStackScroll(trackRef, projects.length);

  // הדף שהעכבר בחר תקף עד שהגלילה מביאה דף חדש לקדמה

  const [picked, setPicked] = useState({ index: 0, current: 0 });
  const active = picked.current === current ? picked.index : current;

  return (
    <Box
      ref={trackRef}
      component="section"
      id="projects"
      sx={{
        position: "relative",
        scrollSnapAlign: "start",
        height: `${100 + (projects.length - 1) * scrollPerProject}vh`,
      }}
    >
      {/* נקודות עצירה שקופות: מעבר עם Tab גולל אל הנקודה של הפרויקט */}

      {projects.map(({ id }, index) => (
        <Box
          key={id}
          id={id}
          sx={{
            position: "absolute",
            top: `${index * scrollPerProject}vh`,
            height: "100vh",
            width: "1px",
            pointerEvents: "none",
          }}
        />
      ))}

      {/* המסך נשאר במקום (sticky) בזמן שהגלילה מזיזה את הדפים */}

      <Box sx={{ position: "sticky", top: 0, height: "100vh", overflow: "clip" }}>
        <Box
          sx={{
            position: "absolute",
            top: { xs: 92, md: "max(12vh, 96px)" },
            left: { xs: 24, md: edge },
          }}
        >
          <SectionTitle accent="work">Selected</SectionTitle>
        </Box>

        <Box
          sx={{
            "--width": { xs: "70vw", md: "min(38vw, 66vh)" },
            "--count": projects.length,
            "--gap": `calc(var(--width) * ${spacing})`,
            position: "absolute",
            inset: 0,
            perspective: "calc(var(--width) * 4.5)",
            // נקודת מגוז נמוכה: הדפים הרחוקים נשארים מתחת לכותרת
            perspectiveOrigin: { xs: "50% 50%", md: "50% 95%" },
          }}
        >
          <Box
            sx={{
              position: "absolute",
              // הצד השמאלי של הדף הקדמי מיושר עם הכותרת
              left: { xs: "42%", md: `calc(${edge} + var(--width) * 0.373)` },
              top: { xs: "64%", md: "70%" },
              transformStyle: "preserve-3d",
              transform: { xs: getRotation(mobile), md: getRotation(desktop) },
            }}
          >
            {projects.map((project, index) => (
              <ProjectPlane
                key={project.id}
                project={project}
                index={index}
                isLifted={index === active && active !== current}
                onSelect={() => setPicked({ index, current })}
              />
            ))}
          </Box>
        </Box>

        <ProjectCaption project={projects[active]} index={active} count={projects.length} edge={edge} />
      </Box>
    </Box>
  );
}

export { ProjectStack };
