// התמונה יוצאת מהמקום של הדף בערימה (from) וגדלה למקום שלה בעמוד

function growFrom(element, from) {
  const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!from || isReduced) return;

  const to = element.getBoundingClientRect();

  const x = from.left - to.left;
  const y = from.top - to.top;
  const scale = from.width / to.width;

  element.animate(
    [
      { transformOrigin: "0 0", transform: `translate(${x}px, ${y}px) scale(${scale})` },
      { transformOrigin: "0 0", transform: "none" },
    ],
    { duration: 700, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" },
  );
}

export { growFrom };
