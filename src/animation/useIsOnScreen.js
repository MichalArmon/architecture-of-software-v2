import { useEffect, useState } from "react";

// האם האלמנט נמצא עכשיו על המסך. בלי אלמנט (תצוגות הבדיקה) התשובה תמיד כן

function useIsOnScreen(elementRef) {
  const [isOnScreen, setIsOnScreen] = useState(true);

  useEffect(() => {
    if (!elementRef?.current) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsOnScreen(entry.isIntersecting);
    });

    observer.observe(elementRef.current);

    return () => observer.disconnect();
  }, [elementRef]);

  return isOnScreen;
}

export { useIsOnScreen };
