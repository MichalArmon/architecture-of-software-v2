import { useEffect, useState } from "react";

// באיזה אזור המבקר נמצא עכשיו: ה-id שלו, או null בזמן האנימציה.
// אזור נחשב פעיל כשהחלק העליון שלו עבר את אמצע המסך

function useActiveSection(ids) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    function update() {
      const middle = window.innerHeight / 2;

      const passed = ids.filter(
        (id) => document.getElementById(id)?.getBoundingClientRect().top < middle,
      );

      setActive(passed.at(-1) ?? null);
    }

    update();

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids]);

  return active;
}

export { useActiveSection };
