import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export function installScroll() {
  const reveal = (el, extra = {}) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: "top 97%", once: true },
      y: 22,
      opacity: 0,
      duration: 0.6,
      ease: "power3.out",
      ...extra,
    });
  };
  gsap.utils
    .toArray(".heading,.work,.milestone,.photo-book,#contact .lake")
    .forEach((el) => reveal(el));
  gsap.utils.toArray(".skill-group").forEach((group) => {
    gsap.from(group.querySelectorAll("button"), {
      y: 10,
      opacity: 0,
      stagger: 0.05,
      duration: 0.38,
      scrollTrigger: { trigger: group, start: "top 98%", once: true },
    });
  });
  gsap.from(".timeline-line", {
    scaleY: 0,
    transformOrigin: "top",
    scrollTrigger: {
      trigger: ".timeline",
      start: "top 85%",
      end: "bottom 65%",
      scrub: true,
    },
  });
  if (document.querySelector(".print img"))
    gsap.fromTo(
      ".print img",
      { yPercent: -4 },
      {
        yPercent: 4,
        ease: "none",
        scrollTrigger: {
          trigger: ".print",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  gsap.from(".calendar svg", {
    opacity: 0,
    y: 6,
    duration: 0.58,
    scrollTrigger: { trigger: ".calendar", start: "top 96%", once: true },
  });
  const observer = new ResizeObserver(() => ScrollTrigger.refresh());
  observer.observe(document.querySelector("main"));
  return () => observer.disconnect();
}
