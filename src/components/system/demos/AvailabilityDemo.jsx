import { useRef } from "react";
import { Box, Typography } from "@mui/material";
import { useSteps } from "../../../animation/useSteps.js";
import { chip } from "../systemStyles.js";

const units = [0, 1];

// לוח של כמה לילות. בכל שלב יש חיפוש (search) והזמנות (bookings), כל אחד [הגעה, עזיבה].
// זה אותו חישוב כמו בשרת: כל הזמנה שחופפת לחיפוש תופסת יחידה אחת

function AvailabilityDemo({ firstDay, days, steps }) {
  const ref = useRef();
  const [step, selectStep] = useSteps(ref, steps.length, 3);

  const { search, bookings } = steps[step];
  const [start, end] = search;

  const busyUnits = bookings.filter(([checkIn, checkOut]) => checkIn < end && checkOut > start);
  const freeUnits = units.length - busyUnits.length;

  // תאריך הופך לאחוז מרוחב הלוח

  const place = ([from, to]) => ({
    left: `${((from - firstDay) / days) * 100}%`,
    width: `${((to - from) / days) * 100}%`,
  });

  return (
    <Box ref={ref} sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <Box sx={{ position: "relative", pb: 1.5 }}>
        {/* החיפוש: מסגרת זהב שיורדת על כל השורות */}

        <Box
          style={place(search)}
          sx={{
            position: "absolute",
            top: 0,
            bottom: 0,
            border: "1px solid var(--accent)",
            borderRadius: "6px",
            bgcolor: "rgba(217, 180, 95, 0.14)",
            transition: "left 0.7s, width 0.7s",
          }}
        />

        <Box sx={{ display: "flex", py: 1 }}>
          {Array.from({ length: days }, (_, index) => (
            <Box key={index} sx={{ flex: 1, textAlign: "center", fontSize: 13, opacity: 0.8 }}>
              {firstDay + index}
            </Box>
          ))}
        </Box>

        {units.map((unit) => (
          <Box
            key={unit}
            sx={{
              position: "relative",
              height: 40,
              mt: 1,
              borderRadius: "6px",
              bgcolor: "rgba(255, 255, 255, 0.06)",
            }}
          >
            <Typography sx={{ pl: 1, fontSize: 12, lineHeight: "40px", opacity: 0.6 }}>
              Unit {unit + 1}
            </Typography>

            {bookings[unit] && (
              <Box
                style={place(bookings[unit])}
                sx={{
                  position: "absolute",
                  top: 6,
                  bottom: 6,
                  borderRadius: "5px",
                  bgcolor: "#5F8069",
                  color: "#FFFFFF",
                  fontSize: 12,
                  lineHeight: "28px",
                  textAlign: "center",
                  animation: "bookingIn 0.6s",
                  "@keyframes bookingIn": { from: { opacity: 0, transform: "scaleX(0.4)" } },
                  "@media (prefers-reduced-motion: reduce)": { animation: "none" },
                }}
              >
                Booked
              </Box>
            )}
          </Box>
        ))}
      </Box>

      <Box sx={{ mt: 2, display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 2 }}>
        <Typography sx={{ fontSize: 14, opacity: 0.8 }}>
          Search: {start}–{end} March
        </Typography>

        <Typography sx={{ fontSize: 15, fontWeight: 600, color: freeUnits ? "#9CC7A6" : "#F0A08A" }}>
          {freeUnits ? `${freeUnits} of ${units.length} free` : "Hidden from search"}
        </Typography>
      </Box>

      <Box sx={{ mt: "auto", display: "flex", flexWrap: "wrap", gap: 1 }}>
        {steps.map(({ label }, index) => (
          <Box
            key={label}
            component="button"
            type="button"
            aria-pressed={index === step}
            onClick={() => selectStep(index)}
            sx={chip(index === step)}
          >
            {label}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export { AvailabilityDemo };
