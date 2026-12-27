import { useEffect, useState } from "react";

// הקשר בין הגלילה לערימת הפרויקטים.
// הגלילה בתוך האזור הופכת למספר: 0 = הפרויקט הראשון מקדימה, 1 = השני, וכן הלאה.
// המספר נכתב ל-CSS בתור --progress, וה-CSS מזיז לפיו את כל הדפים.
// מוחזר רק מספר הפרויקט הקדמי, ולכן React מתעדכן רק כשהוא מתחלף

// כמה מהמרחק ליעד עוברים בכל פריים. קטן יותר = תנועה רכה יותר

const softness = 0.14;

function useStackScroll(trackRef, count) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let progress = 0;
    let frame = 0;

    function getTarget() {
      const { top, height } = track.getBoundingClientRect();
      const scrolled = -top / (height - window.innerHeight);

      return Math.min(Math.max(scrolled, 0), 1) * (count - 1);
    }

    function update() {
      const target = getTarget();
      const distance = target - progress;
      const isClose = Math.abs(distance) < 0.001 || reducedMotion.matches;

      progress = isClose ? target : progress + distance * softness;

      track.style.setProperty("--progress", progress);
      setCurrent(Math.round(progress));

      // ממשיכים רק עד שמגיעים ליעד. בלי גלילה אין חישובים

      frame = isClose ? 0 : requestAnimationFrame(update);
    }

    function start() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    start();

    window.addEventListener("scroll", start, { passive: true });
    window.addEventListener("resize", start);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", start);
      window.removeEventListener("resize", start);
    };
  }, [trackRef, count]);

  return current;
}

export { useStackScroll };
