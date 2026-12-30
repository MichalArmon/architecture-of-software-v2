import { useRef } from "react";
import { Box } from "@mui/material";
import { settings } from "../../animation/portfolioTimeline.js";
import { useStackScroll } from "../../animation/useStackScroll.js";
import { SectionTitle } from "../ui/SectionTitle.jsx";
import { projects } from "./projectList.js";
import { ProjectPlane } from "./ProjectPlane.jsx";
import { ProjectFloor } from "./ProjectFloor.jsx";
import { ProjectCaption } from "./ProjectCaption.jsx";
import { ProjectArrows } from "./ProjectArrows.jsx";

// scrollPerProject: כמה גוללים לכל פרויקט, באחוזים מגובה המסך.
// thickness: העובי של כל חלון, ביחס לרוחב שלו.
// frontTurn: הזווית של החלון הקדמי. turn: הזווית של כל השאר.
// next: המקום של החלון השני [ימינה, לעומק]. step: המרחק מכל חלון לבא אחריו.
// המרחקים נמדדים ברוחב של חלון: 1 = חלון אחד.
// shortScreen: מסך מחשב נמוך. החלון שם קטן יותר, ולכן השורה פרוסה יותר לרוחב

const { scrollPerProject, thickness, desktop, shortScreen, mobile } = settings.projectStack;

// המספרים מה-JSON הופכים למשתני CSS, ו-ProjectPlane מחשב מהם את המקום של כל חלון

const getLayout = ({ frontTurn, turn, next, step }) => ({
  "--front-turn": `${frontTurn}deg`,
  "--turn": `${turn}deg`,
  "--next-x": next[0],
  "--next-z": next[1],
  "--step-x": step[0],
  "--step-z": step[1],
});

// השוליים של התוכן, זהים לסרגל העליון ולשאר האזורים

const edge = { xs: "24px", md: "max(6vw, (100% - 1280px) / 2)" };

// טלפון שוכב: אין גובה, ולכן החלון עובר לצד ימין והמידע נשאר משמאל

const lyingPhone = "@media (max-height: 500px) and (orientation: landscape)";

// גלילה אל הנקודה של הפרויקט. החלונות עצמם זזים ברכות (useStackScroll)

const goTo = (index) => document.getElementById(projects[index].id).scrollIntoView({ behavior: "instant" });

// הפרויקטים כשורה של חלונות שעומדים על רצפה. הגלילה או החצים מקדמים את השורה,
// והחלון שעבר חוזר לסוף שלה

function ProjectStack() {
  const trackRef = useRef();

  // מספר הפרויקט שעומד עכשיו מקדימה

  const current = useStackScroll(trackRef, projects.length);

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
      {/* נקודות עצירה שקופות: goTo גולל אל הנקודה של הפרויקט */}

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

      {/* המסך נשאר במקום (sticky) בזמן שהגלילה מזיזה את החלונות */}

      <Box
        sx={{
          // --floor: הגובה שבו החלונות עומדים. --width: הרוחב של החלון הקדמי
          "--floor": { xs: "52vh", md: "min(100vh - max(212px, 23vh), 34vw + 330px)" },
          "--width": {
            xs: "min(78vw, (52vh - 150px) * 1.48)",
            md: "min(50vw, (var(--floor) - 190px) * 1.48, 820px)",
          },
          [lyingPhone]: { "--floor": "78vh", "--width": "min(40vw, (78vh - 70px) * 1.48)" },
          "--thickness": `calc(var(--width) * ${thickness})`,
          "--radius": "calc(var(--width) * 0.02)",
          "--count": projects.length,
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "clip",
        }}
      >
        <ProjectFloor />

        <Box sx={{ position: "absolute", top: { xs: 84, md: "max(11vh, 84px)" }, left: edge }}>
          <SectionTitle accent="work">Selected</SectionTitle>
        </Box>

        <Box
          sx={{
            ...getLayout(mobile),
            "@media (min-width: 900px)": getLayout(desktop),
            "@media (min-width: 900px) and (max-height: 720px)": getLayout(shortScreen),
            position: "absolute",
            top: "var(--floor)",
            left: edge,
            [lyingPhone]: { left: "50%" },
            width: "var(--width)",
            perspective: "calc(var(--width) * 2)",
            // נקודת המגוז: קצת מעל הרצפה, כמו גובה עיניים של מי שמתכופף
            perspectiveOrigin: "50% calc(var(--width) * -0.2)",
          }}
        >
          {projects.map((project, index) => (
            <ProjectPlane
              key={project.id}
              project={project}
              index={index}
              isFront={index === current}
              onSelect={() => goTo(index)}
            />
          ))}
        </Box>

        <ProjectCaption key={current} project={projects[current]} edge={edge} lyingPhone={lyingPhone} />

        <ProjectArrows index={current} count={projects.length} edge={edge} onSelect={goTo} />
      </Box>
    </Box>
  );
}

export { ProjectStack };
