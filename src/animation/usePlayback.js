import { useEffect, useRef, useState } from "react";

// נגן קטן: progress הולך מ-0 עד 1 במשך seconds.
// מתחיל לבד בפעם הראשונה ש-ref נכנס למסך. עד אז מוצגת התמונה הסופית

function usePlayback(ref, seconds) {
  const [progress, setProgress] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();
        setProgress(0);
        setIsPlaying(true);
      },
      { threshold: 0.6 },
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [ref]);

  // המקום הנוכחי, כדי ש-Play ימשיך מהנקודה שבה עצרו

  const position = useRef(1);

  useEffect(() => {
    position.current = progress;
  }, [progress]);

  useEffect(() => {
    if (!isPlaying) return;

    const from = position.current;

    let start;
    let frame = requestAnimationFrame(function tick(time) {
      start ??= time;

      const next = Math.min(from + (time - start) / 1000 / seconds, 1);

      setProgress(next);

      if (next < 1) frame = requestAnimationFrame(tick);
      else setIsPlaying(false);
    });

    return () => cancelAnimationFrame(frame);
  }, [isPlaying, seconds]);

  function toggle() {
    // בסוף, Play מתחיל מהתחלה

    if (!isPlaying && progress === 1) {
      position.current = 0;
      setProgress(0);
    }

    setIsPlaying(!isPlaying);
  }

  function seek(value) {
    setIsPlaying(false);
    setProgress(value);
  }

  return { progress, isPlaying, toggle, seek };
}

export { usePlayback };
