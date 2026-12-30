import { Box } from "@mui/material";
import { getProjectUrl, openProject } from "../../animation/projectRoute.js";

// דף אחד בערימה.
// --offset הוא המקום שלו: 0 = מקדימה, 1 = אחד מאחור, וכן הלאה עד סוף הערימה.
// isLifted = העכבר עליו, ולכן הוא מתרומם מהערימה

function ProjectPlane({ project, index, isLifted, onSelect }) {
  const { id, title, image } = project;

  // רק תנועה אמיתית של העכבר בוחרת דף, ולא דף שהגלילה העבירה מתחתיו

  function handlePointerMove(event) {
    if (event.movementX !== 0 || event.movementY !== 0) onSelect();
  }

  // מעבר עם Tab במקלדת מביא את הדף לקדמת הערימה

  function handleKeyUp(event) {
    if (event.key === "Tab") {
      document.getElementById(id).scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <Box
      component="a"
      href={getProjectUrl(id)}
      onClick={(event) => openProject(event, id, event.currentTarget.firstChild)}
      onPointerMove={handlePointerMove}
      onKeyUp={handleKeyUp}
      style={{ "--index": index }}
      sx={{
        // mod הוא השארית מחילוק: דף שעבר חצי צעד את הקדמה קופץ לסוף הערימה.
        // לכן המקום תמיד בין מינוס חצי לבין count פחות חצי
        "--offset": "calc(mod(var(--index) - var(--progress, 0) + 0.5, var(--count)) - 0.5)",
        // כמה הדף כבר עבר את הקדמה, עד חצי. 0 כל עוד הוא בערימה
        "--passed": "max(0, 0 - var(--offset))",
        position: "absolute",
        width: "var(--width)",
        aspectRatio: "16 / 10",
        left: "calc(var(--width) / -2)",
        top: "calc(var(--width) * -0.3125)",
        transformStyle: "preserve-3d",
        // הדפים מסודרים לעומק, ודף שעובר מחליק גם הצידה ולא מסתיר את הבא
        transform:
          "translate3d(calc(var(--passed) * var(--width) * -0.8), 0, calc(var(--offset) * var(--gap) * -1))",
        outline: "none",
        "&:focus-visible img": { outline: "2px solid #FFC875" },
      }}
    >
      <Box
        component="img"
        src={image}
        alt={title}
        loading="lazy"
        sx={{
          display: "block",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "top",
          border: "1px solid rgba(255, 255, 255, 0.25)",
          // שני מספרים שמוכפלים: דף שעובר נעלם, ודף שחוזר לסוף הערימה מופיע
          opacity: `calc(
            clamp(0, 1 - var(--passed) * 2, 1)
            * clamp(0, (var(--count) - 0.5 - var(--offset)) * 2, 1)
          )`,
          // הדפים הרחוקים כהים יותר, אבל לא שקופים, ולכן לא רואים אחד דרך השני
          filter: "brightness(clamp(0.45, 1.2 - var(--offset) * 0.11, 1))",
          transform: isLifted ? "translateY(-16%)" : "none",
          transition: "transform 0.5s cubic-bezier(0.2, 0.7, 0.2, 1)",
        }}
      />
    </Box>
  );
}

export { ProjectPlane };
