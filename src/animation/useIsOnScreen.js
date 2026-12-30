import { useEffect, useState } from "react";

// האם האלמנט נמצא עכשיו על המסך. בלי אלמנט (תצוגות הבדיקה) התשובה תמיד כן

// visiblePart: איזה חלק מהאלמנט צריך להיראות (1 = כולו). ברירת המחדל קטנה מאוד,
// ורק אלמנט שנוגע בקצה המסך לא נחשב

function useIsOnScreen(elementRef, visiblePart = 0.0001) {
  const [isOnScreen, setIsOnScreen] = useState(true);

  useEffect(() => {
    if (!elementRef?.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsOnScreen(entry.intersectionRatio >= visiblePart),
      { threshold: visiblePart },
    );

    observer.observe(elementRef.current);

    return () => observer.disconnect();
  }, [elementRef, visiblePart]);

  return isOnScreen;
}

export { useIsOnScreen };
