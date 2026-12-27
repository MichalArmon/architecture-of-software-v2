import { useEffect } from "react";
import { storyStops } from "./scrollStory.js";

// גלגלת או משטח מגע: כל תנועה אחת מעבירה תחנה אחת בדיוק.
// מקלדת ומגע בטלפון נעצרים בתחנות בעזרת scroll-snap שב-PortfolioPage

// הפסקה קצרה (באלפיות שנייה) שאחריה גלילה נחשבת לתנועה חדשה

const gesturePause = 150;

function useStepScroll(storyRef, overlayRef) {
  useEffect(() => {
    // אחרי רענון מתחילים מהפתיחה, ולא רצים לבד למקום הקודם

    window.history.scrollRestoration = "manual";

    let lastWheelTime = -Infinity;
    let lastDirection = 0;

    function handleWheel(event) {
      // Ctrl + גלגלת הוא זום של הדפדפן

      if (event.ctrlKey || event.deltaY === 0) return;

      const isNewGesture = event.timeStamp - lastWheelTime > gesturePause;

      lastWheelTime = event.timeStamp;

      const storyHeight = storyRef.current.offsetHeight;
      const screenHeight = storyHeight / storyStops.length;
      const direction = Math.sign(event.deltaY);

      // באזורים שמתחת לסיפור הגלילה רגילה, חוץ מחזרה למעלה אל הסיפור

      const isBelowStory =
        window.scrollY > storyHeight + 1 ||
        (window.scrollY > storyHeight - 1 && direction > 0);

      if (isBelowStory) return;

      event.preventDefault();

      // בזמן שקטע רץ, או שהמודלים עוד נטענים, אפשר רק להפוך כיוון.
      // כך "זנב" של משטח מגע לא מפעיל את הקטע הבא

      const isWaiting = overlayRef.current.dataset.waiting === "true";
      const isReversing = lastDirection !== 0 && direction !== lastDirection;

      if (!isReversing && !(isNewGesture && isWaiting)) return;

      lastDirection = direction;

      const nextStop = Math.round(window.scrollY / screenHeight) + direction;

      window.scrollTo({ top: nextStop * screenHeight, behavior: "smooth" });

      // הסיפור יוצא לדרך כבר עכשיו (getStopIndex), לא רק כשהדף מגיע לחצי הדרך.
      // בתחנה האחרונה הגלילה ממשיכה אל ה-About, ולכן אין שם יעד לסיפור

      if (nextStop >= 0 && nextStop < storyStops.length) {
        storyRef.current.dataset.target = nextStop;
        storyRef.current.dataset.targetTime = performance.now();
      }
    }

    // passive: false מאפשר לעצור את הגלילה הרגילה של הדפדפן

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => window.removeEventListener("wheel", handleWheel);
  }, [storyRef, overlayRef]);
}

export { useStepScroll };
