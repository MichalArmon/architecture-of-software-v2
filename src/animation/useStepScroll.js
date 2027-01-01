import { useCallback, useEffect } from "react";
import { storyStops } from "./scrollStory.js";

// גלגלת או משטח מגע: כל תנועה אחת מעבירה תחנה אחת בדיוק.
// גם בטלפון: כל החלקה, אפילו קצרה, מעבירה תחנה אחת.
// מקלדת נעצרת בתחנות בעזרת scroll-snap שב-PortfolioPage

// הפסקה קצרה (באלפיות שנייה) שאחריה גלילה נחשבת לתנועה חדשה

const gesturePause = 150;

// כמה פיקסלים האצבע צריכה לזוז כדי שזו תיחשב החלקה, ולא נגיעה

const minSwipe = 30;

function useStepScroll(storyRef, overlayRef) {
  // מעבר של תחנה אחת: 1 קדימה, מינוס 1 אחורה. from: המקום בדף שממנו יוצאים

  const goToStep = useCallback(
    (direction, from = window.scrollY) => {
      const screenHeight = storyRef.current.offsetHeight / storyStops.length;
      const nextStop = Math.round(from / screenHeight) + direction;

      window.scrollTo({ top: nextStop * screenHeight, behavior: "smooth" });

      // הסיפור יוצא לדרך כבר עכשיו (getStopIndex), לא רק כשהדף מגיע לחצי הדרך.
      // בתחנה האחרונה הגלילה ממשיכה אל ה-About, ולכן אין שם יעד לסיפור

      if (nextStop >= 0 && nextStop < storyStops.length) {
        storyRef.current.dataset.target = nextStop;
        storyRef.current.dataset.targetTime = performance.now();
      }
    },
    [storyRef],
  );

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

      goToStep(direction);
    }

    // passive: false מאפשר לעצור את הגלילה הרגילה של הדפדפן

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => window.removeEventListener("wheel", handleWheel);
  }, [storyRef, overlayRef, goToStep]);

  // החלקה באצבע. בלי זה הדפדפן מחזיר החלקה קצרה למקום, וצריך להחליק שוב

  useEffect(() => {
    const story = storyRef.current;
    let start = null;

    function handleTouchStart(event) {
      const isWaiting = overlayRef.current.dataset.waiting === "true";
      const { clientX, clientY } = event.touches[0];

      // שתי אצבעות הן זום, ובזמן שקטע רץ לא מתחילים קטע חדש

      const isSwipe = event.touches.length === 1 && isWaiting;

      start = isSwipe ? { x: clientX, y: clientY, scrollY: window.scrollY } : null;
    }

    function handleTouchEnd(event) {
      if (!start) return;

      const { clientX, clientY } = event.changedTouches[0];
      const moveX = start.x - clientX;
      const moveY = start.y - clientY;

      // תנועה הצידה מסובבת את הרשת, ולא גוללת

      if (Math.abs(moveY) > minSwipe && Math.abs(moveY) > Math.abs(moveX)) {
        goToStep(Math.sign(moveY), start.scrollY);
      }

      start = null;
    }

    story.addEventListener("touchstart", handleTouchStart, { passive: true });
    story.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      story.removeEventListener("touchstart", handleTouchStart);
      story.removeEventListener("touchend", handleTouchEnd);
    };
  }, [storyRef, overlayRef, goToStep]);

  return useCallback(() => goToStep(1), [goToStep]);
}

export { useStepScroll };
