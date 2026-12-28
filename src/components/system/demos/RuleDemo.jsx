import { useRef, useState } from "react";
import { Box, Typography } from "@mui/material";
import { useIsOnScreen } from "../../../animation/useIsOnScreen.js";
import { plainButton } from "../systemStyles.js";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const grid = { display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: "5px" };

// חוק חוזר: בוחרים ימים בשבוע, והחודש מתמלא במפגשים.
// daysOfWeek הוא מערך מספרים כמו בשרת: 0 = ראשון, 6 = שבת

function RuleDemo({ year, month, monthName, hour, daysOfWeek: firstDays }) {
  const ref = useRef();
  const isOnScreen = useIsOnScreen(ref);
  const [daysOfWeek, setDaysOfWeek] = useState(firstDays);

  // יום 0 של החודש הבא הוא היום האחרון של החודש הזה

  const daysInMonth = new Date(year, month, 0).getDate();

  const dates = Array.from({ length: daysInMonth }, (_, index) => ({
    day: index + 1,
    weekday: new Date(year, month - 1, index + 1).getDay(),
  }));

  const sessions = dates.filter(({ weekday }) => daysOfWeek.includes(weekday));

  function toggleDay(weekday) {
    setDaysOfWeek(
      daysOfWeek.includes(weekday) ? daysOfWeek.filter((day) => day !== weekday) : [...daysOfWeek, weekday],
    );
  }

  return (
    <Box ref={ref} sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <Box sx={grid}>
        {weekdays.map((name, weekday) => {
          const isChosen = daysOfWeek.includes(weekday);

          return (
            <Box
              key={name}
              component="button"
              type="button"
              aria-pressed={isChosen}
              onClick={() => toggleDay(weekday)}
              sx={{
                ...plainButton,
                py: 0.75,
                fontSize: 13,
                textAlign: "center",
                borderRadius: "6px",
                border: "1px solid",
                borderColor: isChosen ? "var(--accent)" : "rgba(255, 255, 255, 0.25)",
                color: isChosen ? "var(--accent)" : "inherit",
              }}
            >
              {name}
            </Box>
          );
        })}
      </Box>

      <Box sx={{ ...grid, mt: 1.5 }}>
        {dates.map(({ day, weekday }) => {
          const hasSession = isOnScreen && daysOfWeek.includes(weekday);

          return (
            <Box
              key={day}
              sx={{
                // היום הראשון מתחיל בעמודה של היום שלו בשבוע
                gridColumnStart: day === 1 ? weekday + 1 : "auto",
                height: 31,
                fontSize: 13,
                lineHeight: "31px",
                textAlign: "center",
                borderRadius: "6px",
                bgcolor: hasSession ? "#5F8069" : "rgba(255, 255, 255, 0.06)",
                color: hasSession ? "#FFFFFF" : "rgba(255, 255, 255, 0.6)",
                transition: "background-color 0.4s",
                // כל יום נדלק קצת אחרי הקודם, כאילו השרת עובר יום אחרי יום
                transitionDelay: `${day * 25}ms`,
                "@media (prefers-reduced-motion: reduce)": { transition: "none" },
              }}
            >
              {day}
            </Box>
          );
        })}
      </Box>

      <Box sx={{ mt: "auto", display: "flex", justifyContent: "space-between", gap: 2 }}>
        <Typography sx={{ fontSize: 14, opacity: 0.8 }}>
          {monthName}, {hour}
        </Typography>

        <Typography aria-live="polite" sx={{ fontSize: 15, fontWeight: 600, color: "#9CC7A6" }}>
          {sessions.length} sessions created
        </Typography>
      </Box>
    </Box>
  );
}

export { RuleDemo };
