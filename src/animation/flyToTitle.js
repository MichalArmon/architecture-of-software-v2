// היציאה ממסך הטעינה: Michal נוסעת מהאמצע אל הכותרת הגדולה (id="story-title"),
// ושם מצטרפת אליה Armon. המילה שבכותרת מוסתרת עד אז, וכך רואים כל הזמן מילה אחת.
// מחזירה את האנימציה, כדי שנדע מתי היא נגמרה

function flyToTitle(logo, seconds) {
  const title = document.getElementById("story-title");
  const word = title.querySelector("[data-logo]");
  const lastName = title.querySelector("[data-last-name]");
  const duration = seconds * 1000;

  const from = logo.getBoundingClientRect();
  const to = word.getBoundingClientRect();

  const x = to.left - from.left;
  const y = to.top - from.top;
  const scale = to.width / from.width;

  word.animate([{ opacity: 0 }, { opacity: 0 }], { duration });

  // Armon והשורות שסביב הכותרת מופיעות רק כשהמילה כמעט הגיעה, כדי שלא תעבור מעליהן.
  // בלי צעד אחרון, הדפדפן חוזר בעצמו לשקיפות הרגילה של כל שורה

  const lines = [...title.parentElement.children].filter((line) => line !== title);

  [lastName, ...lines].forEach((element) =>
    element.animate([{ opacity: 0 }, { opacity: 0, offset: 0.75 }], { duration }),
  );

  return logo.animate(
    [{ transform: "none" }, { transform: `translate(${x}px, ${y}px) scale(${scale})` }],
    { duration, easing: "cubic-bezier(0.6, 0, 0.2, 1)", fill: "forwards" },
  );
}

export { flyToTitle };
