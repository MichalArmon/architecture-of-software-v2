import { useEffect, useState } from "react";

// הקשר בין הגלילה לערימת הפרויקטים.
// הגלילה בתוך האזור הופכת למספר: 0 = הפרויקט הראשון מקדימה, 1 = השני, וכן הלאה.
// המספר נכתב ל-CSS בתור --progress, וה-CSS מזיז לפיו את כל הדפים.
// מוחזר רק מספר הפרויקט הקדמי, ולכן React מתעדכן רק כשהוא מתחלף

// כמה מהמרחק ליעד עוברים בכל פריים. קטן יותר = תנועה רכה יותר

const softness = 0.14;

// כמה זמן בלי גלילה (באלפיות שנייה) נחשב לעצירה. אז הערימה מתיישרת על הדף הקרוב

const settleTime = 160;

function useStackScroll(trackRef, count) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let progress = 0;
    let frame = 0;
    let isScrolling = false;
    let settleTimer;

    function getTarget() {
      const { top, height } = track.getBoundingClientRect();
      const scrolled = -top / (height - window.innerHeight);

      const target = Math.min(Math.max(scrolled, 0), 1) * (count - 1);

      return isScrolling ? target : Math.round(target);
    }

    function update() {
      const target = getTarget();

      // הדרך הקצרה: מהפרויקט האחרון לראשון זה צעד אחד קדימה, ולא שבעה אחורה

      const difference = target - progress;
      const distance = difference - count * Math.round(difference / count);

      const isClose = Math.abs(distance) < 0.001 || reducedMotion.matches;

      progress += isClose ? distance : distance * softness;

      track.style.setProperty("--progress", progress);
      setCurrent(((Math.round(progress) % count) + count) % count);

      // ממשיכים רק עד שמגיעים ליעד. בלי גלילה אין חישובים

      frame = isClose ? 0 : requestAnimationFrame(update);
    }

    function start() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function handleScroll() {
      isScrolling = true;
      clearTimeout(settleTimer);

      settleTimer = setTimeout(() => {
        isScrolling = false;
        start();
      }, settleTime);

      start();
    }

    start();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", start);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settleTimer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", start);
    };
  }, [trackRef, count]);

  return current;
}

export { useStackScroll };
