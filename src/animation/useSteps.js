import { useEffect, useState } from "react";
import { useIsOnScreen } from "./useIsOnScreen.js";

// שלבים שמתחלפים לבד כל כמה שניות, רק כש-ref נמצא על המסך.
// אחרי שהמבקרת בוחרת שלב בעצמה, הוא נשאר ולא ממשיך לבד

function useSteps(ref, count, seconds) {
  const [step, setStep] = useState(0);
  const [isAuto, setIsAuto] = useState(true);
  const isOnScreen = useIsOnScreen(ref);

  useEffect(() => {
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isAuto || !isOnScreen || isReduced || count < 2) return;

    // אחרי השלב האחרון חוזרים לראשון (% הוא השארית מהחילוק)

    const timer = setTimeout(() => setStep((step + 1) % count), seconds * 1000);

    return () => clearTimeout(timer);
  }, [step, isAuto, isOnScreen, count, seconds]);

  function selectStep(index) {
    setIsAuto(false);
    setStep(index);
  }

  return [step, selectStep];
}

export { useSteps };
