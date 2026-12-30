import { Box } from "@mui/material";
import { getProjectUrl, openProject } from "../../animation/projectRoute.js";
import { ProjectEdge } from "./ProjectEdge.jsx";
import { ProjectWindow } from "./ProjectWindow.jsx";

// המקום של חלון אחד בשורה.
// --offset: 0 = מקדימה, 1 = הבא אחריו, וכן הלאה עד סוף השורה.
// --near: כמה הוא התרחק מהקדמה, עד 1. --far: כמה צעדים הוא אחרי החלון השני.
// --passed: כמה הוא כבר עבר את הקדמה, עד חצי

const place = {
  // mod הוא השארית מחילוק: חלון שעבר חצי צעד את הקדמה קופץ לסוף השורה
  "--offset": "calc(mod(var(--index) - var(--progress, 0) + 0.5, var(--count)) - 0.5)",
  "--near": "clamp(0, var(--offset), 1)",
  "--far": "max(0, var(--offset) - 1)",
  "--passed": "max(0, 0 - var(--offset))",
  "--x": "calc(var(--near) * var(--next-x) + var(--far) * var(--step-x) - var(--passed) * 1.3)",
  "--z": "calc(var(--near) * var(--next-z) + var(--far) * var(--step-z))",

  transform: `
    translate3d(calc(var(--x) * var(--width)), 0, calc(var(--z) * var(--width) * -1))
    rotateY(calc(var(--front-turn) + var(--near) * (var(--turn) - var(--front-turn))))
  `,

  // חלון שעובר נעלם, וחלון שחוזר לסוף השורה מופיע שם
  "--visible": `calc(
    clamp(0, 1 - var(--passed) * 2, 1)
    * clamp(0, (var(--count) - 0.5 - var(--offset)) * 2, 1)
  )`,
  // החלונות הרחוקים כהים יותר
  "--light": "clamp(0.4, 1.02 - var(--offset) * 0.09, 1)",
};

function ProjectPlane({ project, index, isFront, onSelect }) {
  const { id, title } = project;

  // לחיצה על החלון הקדמי פותחת את הפרויקט. לחיצה על חלון רחוק מביאה אותו קדימה

  function handleClick(event) {
    if (isFront) {
      openProject(event, id, event.currentTarget.querySelector("img"));
      return;
    }

    if (event.ctrlKey || event.metaKey || event.shiftKey) return;

    event.preventDefault();
    onSelect();
  }

  // מעבר עם Tab במקלדת מביא את החלון קדימה

  function handleKeyUp(event) {
    if (event.key === "Tab") onSelect();
  }

  return (
    <Box
      component="a"
      href={getProjectUrl(id)}
      aria-label={title}
      onClick={handleClick}
      onKeyUp={handleKeyUp}
      style={{ "--index": index }}
      sx={{
        ...place,
        position: "absolute",
        left: 0,
        bottom: 0,
        width: "var(--width)",
        // הציר הוא הפינה השמאלית שעל הרצפה
        transformOrigin: "0 100%",
        color: "inherit",
        outline: "none",
        // כדי שהעובי יהיה תלת-ממדי באמת. לכן גם הבהירות והשקיפות יושבות על החלקים שבפנים
        transformStyle: "preserve-3d",
        "& > *": { filter: "brightness(var(--light)) opacity(var(--visible))" },
        "&:hover": { "--light": 1 },
        "&:focus-visible [data-frame]": { outline: "2px solid #FFC875", outlineOffset: 4 },
      }}
    >
      <ProjectEdge isFront={isFront} />

      <ProjectWindow project={project} isFront={isFront} />
    </Box>
  );
}

export { ProjectPlane };
