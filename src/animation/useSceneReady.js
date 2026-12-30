import { useEffect, useState } from "react";

// האם הסצנה כבר מצוירת. הסיפור מתחיל לרוץ רק אחרי שהמודלים נטענו,
// ואז writeStoryState רושם data-waiting על overlayRef. לזה אנחנו מחכים.
// אם משהו השתבש בטעינה, אחרי maxSeconds ממשיכים בכל מקרה

function useSceneReady(overlayRef, maxSeconds) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const overlay = overlayRef.current;

    const check = () => {
      if (overlay.dataset.waiting !== undefined) setIsReady(true);
    };

    // MutationObserver קורא ל-check בכל פעם שהמאפיין הזה משתנה

    const observer = new MutationObserver(check);

    observer.observe(overlay, { attributeFilter: ["data-waiting"] });
    check();

    const timer = setTimeout(() => setIsReady(true), maxSeconds * 1000);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [overlayRef, maxSeconds]);

  return isReady;
}

export { useSceneReady };
