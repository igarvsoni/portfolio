import gsap from "gsap";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);
export function useMotion(paused) {
  const entered = useRef(false);
  useGSAP(
    () => {
      if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches)
        return;
      if (!entered.current && !location.hash) {
        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            onComplete: () => {
              entered.current = true;
            },
          })
          .from("#home .lake", { opacity: 0.25, duration: 0.4 }, 0)
          .from("#home .lake", { y: 14, scale: 1.05, duration: 0.65 }, 0.1)
          .from("h1 span", { yPercent: 103, duration: 0.58 }, 0.28)
          .from(
            ".intro h2,.intro p",
            { y: 15, opacity: 0.2, duration: 0.48 },
            0.44,
          )
          .from(".intro .actions", { y: 10, opacity: 0, duration: 0.42 }, 0.61)
          .from(".scene-caption", { opacity: 0, duration: 0.35 }, 0.78);
      }
      let disposed = false;
      let scroll;
      const task = setTimeout(() => {
        import("./scroll")
          .then(({ installScroll }) => {
            if (!disposed) scroll = gsap.context(installScroll);
          })
          .catch(() => {
            /* All sections are readable without scroll effects. */
          });
      }, 650);
      return () => {
        disposed = true;
        clearTimeout(task);
        scroll?.revert();
      };
    },
    { dependencies: [paused], revertOnUpdate: true },
  );
}
