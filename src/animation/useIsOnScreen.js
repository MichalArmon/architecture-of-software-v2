import { useEffect, useState } from "react";

// האם האלמנט נמצא עכשיו על המסך. בלי אלמנט (תצוגות הבדיקה) התשובה תמיד כן

// חלק קטן מאוד מהאלמנט צריך להיראות. אלמנט שרק נוגע בקצה המסך לא נחשב

const visiblePart = 0.0001;

function useIsOnScreen(elementRef) {
  const [isOnScreen, setIsOnScreen] = useState(true);

  useEffect(() => {
    if (!elementRef?.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsOnScreen(entry.intersectionRatio >= visiblePart),
      { threshold: visiblePart },
    );

    observer.observe(elementRef.current);

    return () => observer.disconnect();
  }, [elementRef]);

  return isOnScreen;
}

export { useIsOnScreen };
