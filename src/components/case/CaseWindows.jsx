import { useLayoutEffect, useRef } from "react";
import { Box } from "@mui/material";
import { getOpenedFrom } from "../../animation/projectRoute.js";
import { growFrom } from "../../animation/growFrom.js";
import { BrowserWindow } from "./BrowserWindow.jsx";
import { Phone } from "./Phone.jsx";

// שני חלונות דפדפן בזווית, שמסתובבים מעט אחרי העכבר. אפשר להוסיף גם טלפון (phone).
// ‎--x ו---y הם מקום העכבר: 0 = אמצע, 0.5 ומינוס 0.5 = הקצוות

const windowStyle = {
  position: "absolute",
  transition: "transform 0.4s ease-out",
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
};

function CaseWindows({ front, back, phone }) {
  const ref = useRef();

  // בכניסה החלונות גדלים מהמקום של הכרטיס שלחצו עליו

  useLayoutEffect(() => growFrom(ref.current, getOpenedFrom()), []);

  function setTilt(x, y) {
    ref.current.style.setProperty("--x", x);
    ref.current.style.setProperty("--y", y);
  }

  function handlePointerMove({ pointerType, clientX, clientY }) {
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (pointerType !== "mouse" || isReduced) return;

    const { left, top, width, height } = ref.current.getBoundingClientRect();

    setTilt((clientX - left) / width - 0.5, (clientY - top) / height - 0.5);
  }

  return (
    <Box
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt(0, 0)}
      sx={{ position: "relative", aspectRatio: "1.45 / 1", perspective: "1600px" }}
    >
      {/* אור על הרצפה, ואור חלש מאחורי החלונות */}

      <Box
        sx={{
          position: "absolute",
          inset: "0 -20px",
          background: [
            "radial-gradient(50% 13% at 52% 87%, rgba(255, 255, 255, 0.34), transparent)",
            "radial-gradient(50% 50% at 62% 42%, rgba(255, 255, 255, 0.09), transparent)",
          ].join(),
        }}
      />

      <BrowserWindow
        {...back}
        sx={{
          ...windowStyle,
          top: "3%",
          right: 0,
          width: "62%",
          transform:
            "rotateX(calc(var(--y, 0) * -6deg)) rotateY(calc(-14deg + var(--x, 0) * 8deg))",
        }}
      />

      <BrowserWindow
        {...front}
        sx={{
          ...windowStyle,
          bottom: "5%",
          // כשיש טלפון, החלון זז ימינה ומפנה לו מקום
          left: phone ? "11%" : 0,
          width: "70%",
          transform:
            "translateZ(60px) rotateX(calc(var(--y, 0) * -8deg)) rotateY(calc(12deg + var(--x, 0) * 12deg))",
        }}
      />

      {phone && (
        <Phone
          {...phone}
          sx={{
            ...windowStyle,
            bottom: 0,
            left: { xs: "4%", md: 0 },
            width: "19%",
            transform:
              "translateZ(110px) rotateX(calc(var(--y, 0) * -10deg)) rotateY(calc(14deg + var(--x, 0) * 16deg))",
          }}
        />
      )}
    </Box>
  );
}

export { CaseWindows };
