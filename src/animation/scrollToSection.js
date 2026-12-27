// גלילה חלקה אל אזור בדף לפי ה-id שלו.
// הכתובת לא משתנה, ולכן "אחורה" בדפדפן לא עובר בין אזורים

function scrollToSection(id) {
  const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: isReduced ? "auto" : "smooth" });
}

export { scrollToSection };
