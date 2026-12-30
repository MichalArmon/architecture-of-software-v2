import { useEffect, useRef, useState } from "react";
import { Box, Typography } from "@mui/material";
import { useProgress } from "@react-three/drei";
import { intro, settings } from "../../animation/portfolioTimeline.js";
import { flyToTitle } from "../../animation/flyToTitle.js";
import { useSceneReady } from "../../animation/useSceneReady.js";
import { titleFont } from "../ui/titleFont.js";
import { BracketLogo } from "./BracketLogo.jsx";

// minSeconds: זמן מינימלי, כדי שהלוגו יסיים להיבנות גם כשהכול כבר טעון.
// maxSeconds: אחריו נכנסים גם אם הטעינה נתקעה. exitSeconds: אורך היציאה

const { minSeconds, maxSeconds, exitSeconds } = settings.loading;

const fadeIn = {
  "@keyframes loadingIn": { from: { opacity: 0, transform: "translateY(12px)" } },
  "@media (prefers-reduced-motion: reduce)": { animation: "none" },
};

// מסך הטעינה. הרקע שלו הוא צבע הפתיחה של הסצנה, ולכן המבנה נחשף מתוכו.
// onDone נקראת בסוף היציאה, ואז PortfolioPage מוריד את המסך

function LoadingScreen({ overlayRef, onDone }) {
  const screenRef = useRef();
  const logoRef = useRef();
  const lineRef = useRef();

  const isReady = useSceneReady(overlayRef, maxSeconds);
  const [isLogoDone, setIsLogoDone] = useState(false);

  const isLeaving = isReady && isLogoDone;

  useEffect(() => {
    const timer = setTimeout(() => setIsLogoDone(true), minSeconds * 1000);

    return () => clearTimeout(timer);
  }, []);

  // useProgress של Drei סופר את הקבצים שנטענו (0 עד 100), והקו מתמלא בהתאם

  useEffect(() => {
    let filled = 0;

    const fillLine = ({ progress }) => {
      filled = Math.max(filled, progress);
      lineRef.current.style.transform = `scaleX(${filled / 100})`;
    };

    fillLine(useProgress.getState());

    return useProgress.subscribe(fillLine);
  }, []);

  // כל עוד המסך הזה למעלה, הגלגלת לא מפעילה את הסיפור שמאחוריו

  useEffect(() => {
    const screen = screenRef.current;

    const stopWheel = (event) => {
      event.preventDefault();
      event.stopPropagation();
    };

    screen.addEventListener("wheel", stopWheel, { passive: false });

    return () => screen.removeEventListener("wheel", stopWheel);
  }, []);

  // היציאה: הכול מתפוגג, והלוגו נוסע אל הכותרת. מי שביקשה פחות תנועה רואה רק התפוגגות

  useEffect(() => {
    if (!isLeaving) return;

    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const exit = isReduced
      ? logoRef.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" })
      : flyToTitle(logoRef.current, exitSeconds);

    exit.onfinish = onDone;

    return () => exit.cancel();
  }, [isLeaving, onDone]);

  return (
    <Box
      ref={screenRef}
      role="status"
      aria-label="Loading the portfolio"
      style={{ backgroundColor: isLeaving ? "transparent" : intro.background.startColor }}
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 1200,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "#232323",
        touchAction: "none",
        transition: `background-color ${exitSeconds}s`,
      }}
    >
      <Box sx={titleFont}>
        <BracketLogo ref={logoRef} />
      </Box>

      <Box
        style={{ opacity: isLeaving ? 0 : 1 }}
        sx={{ display: "flex", flexDirection: "column", alignItems: "center", transition: "opacity 0.35s" }}
      >
        {/* הקו: מסלול חיוור, ועליו המילוי שנפתח מהאמצע */}

        <Box
          sx={{
            ...fadeIn,
            width: { xs: 180, md: 240 },
            height: "2px",
            mt: 3.5,
            bgcolor: "rgba(35, 35, 35, 0.15)",
            animation: "loadingIn 0.8s ease 1.2s backwards",
          }}
        >
          <Box
            ref={lineRef}
            sx={{
              height: "100%",
              bgcolor: "#232323",
              transform: "scaleX(0)",
              transition: "transform 0.8s ease-out",
              // נשימה עדינה, כדי שהקו לא ייראה תקוע בזמן שקובץ גדול יורד
              animation: "lineBreath 1.8s ease-in-out infinite",
              "@keyframes lineBreath": { "50%": { opacity: 0.35 } },
              "@media (prefers-reduced-motion: reduce)": { animation: "none" },
            }}
          />
        </Box>

        <Typography
          sx={{
            ...fadeIn,
            mt: 3,
            fontSize: { xs: 13, md: 14 },
            letterSpacing: 3,
            textTransform: "uppercase",
            animation: "loadingIn 0.9s ease 1.7s backwards",
          }}
        >
          Architect{" "}
          <Box component="span" sx={{ color: "#96681A" }}>
            →
          </Box>{" "}
          Developer
        </Typography>
      </Box>
    </Box>
  );
}

export { LoadingScreen };
