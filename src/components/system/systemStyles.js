// עיצוב משותף לעמוד של Bān Tao. ‎--accent (הזהב) נקבע פעם אחת ב-SystemStudy

export const serif = '"Newsreader", Georgia, serif';

// תיבה כהה ירקרקה עם מסגרת זהב דקה: כרטיסי ההדגמות והתרשימים

export const panel = {
  border: "1px solid rgba(217, 180, 95, 0.28)",
  borderRadius: "12px",
  background: "linear-gradient(160deg, rgba(40, 58, 45, 0.55), rgba(20, 24, 20, 0.55))",
};

// כפתור בלי העיצוב הרגיל של הדפדפן

export const plainButton = {
  p: 0,
  border: 0,
  bgcolor: "transparent",
  color: "inherit",
  font: "inherit",
  textAlign: "inherit",
  cursor: "pointer",
  "&:focus-visible": { outline: "2px solid var(--accent)", outlineOffset: 4 },
};

// כפתור קטן לבחירה. isActive = הכפתור שנבחר עכשיו

export const chip = (isActive) => ({
  ...plainButton,
  px: 1.5,
  py: 0.75,
  fontSize: 13,
  borderRadius: "999px",
  border: "1px solid",
  borderColor: isActive ? "var(--accent)" : "rgba(255, 255, 255, 0.25)",
  bgcolor: isActive ? "var(--accent)" : "transparent",
  color: isActive ? "#11120F" : "inherit",
  transition: "background-color 0.3s, color 0.3s, border-color 0.3s",
});
