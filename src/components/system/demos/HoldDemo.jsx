import { useRef, useState } from "react";
import { Box, Typography } from "@mui/material";
import { usePlayback } from "../../../animation/usePlayback.js";
import { chip, serif } from "../systemStyles.js";

// ההמתנה של 10 הדקות, מהר יותר: minutes דקות עוברות ב-seconds שניות.
// progress הולך מ-0 (ההזמנה נוצרה) עד 1 (הזמן נגמר)

function HoldDemo({ minutes, seconds }) {
  const ref = useRef();
  const { progress, toggle, seek } = usePlayback(ref, seconds);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const secondsLeft = Math.ceil((1 - progress) * minutes * 60);
  const clock = `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, "0")}`;
  const isExpired = progress === 1 && !isConfirmed;

  let status = "pending";
  let message = "The place is held for this guest";

  if (isConfirmed) {
    status = "confirmed";
    message = "The place is booked and an Order is created";
  } else if (isExpired) {
    status = "expired";
    message = "The place is free for other guests";
  }

  function confirm() {
    // seek עוצר את השעון במקום שבו הוא נמצא

    seek(progress);
    setIsConfirmed(true);
  }

  function restart() {
    setIsConfirmed(false);
    seek(0);
    toggle();
  }

  const color = { pending: "var(--accent)", confirmed: "#9CC7A6", expired: "#F0A08A" }[status];

  return (
    <Box
      ref={ref}
      sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}
    >
      <Typography sx={{ mt: 2, fontSize: 14, color }}>status: {status}</Typography>

      <Typography
        sx={{ mt: 1, fontFamily: serif, fontSize: 92, lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}
      >
        {clock}
      </Typography>

      <Box sx={{ mt: 2, width: "80%", height: 3, borderRadius: 2, bgcolor: "rgba(255, 255, 255, 0.15)" }}>
        <Box
          style={{ width: `${(1 - progress) * 100}%` }}
          sx={{ height: "100%", borderRadius: 2, bgcolor: color }}
        />
      </Box>

      <Typography sx={{ mt: 2.5, fontSize: 15, opacity: 0.85 }}>{message}</Typography>

      <Box sx={{ mt: "auto" }}>
        {status === "pending" ? (
          <Box component="button" type="button" onClick={confirm} sx={chip(true)}>
            Confirm in time
          </Box>
        ) : (
          <Box component="button" type="button" onClick={restart} sx={chip(false)}>
            Book again
          </Box>
        )}
      </Box>
    </Box>
  );
}

export { HoldDemo };
