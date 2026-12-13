import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { rig } from "../Character/rig";

gsap.registerPlugin(ScrollTrigger);

/** Scroll animations for the 3D avatar: turn, pull back to reveal the desk, then slide away. */
export function setCharTimeline() {
  if (window.innerWidth <= 1024) {
    gsap.timeline({
      scrollTrigger: { trigger: ".what-box-in", start: "top 70%", end: "bottom top" },
    }).to(".what-box-in", { display: "flex", duration: 0.1 }, 0);
    return;
  }

  const tl1 = gsap.timeline({
    scrollTrigger: { trigger: ".landing-section", start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
  });
  const tl2 = gsap.timeline({
    scrollTrigger: { trigger: ".about-section", start: "center 55%", end: "bottom top", scrub: true, invalidateOnRefresh: true },
  });
  const tl3 = gsap.timeline({
    scrollTrigger: { trigger: ".whatIDO", start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
  });

  tl1
    .fromTo(rig, { rotY: 0 }, { rotY: 0.55, duration: 1 }, 0)
    .to(rig, { camZ: 3.9, duration: 1 }, 0)
    .fromTo(".character-model", { x: 0 }, { x: "-25%", duration: 1 }, 0)
    .to(".landing-container", { opacity: 0, duration: 0.4 }, 0)
    .to(".landing-container", { y: "40%", duration: 0.8 }, 0)
    .fromTo(".about-me", { y: "-50%" }, { y: "0%" }, 0);

  tl2
    .to(rig, { camZ: 6.6, camY: 1.5, lookY: 0.8, duration: 6, delay: 2, ease: "power3.inOut" }, 0)
    .to(".about-section", { y: "30%", duration: 6 }, 0)
    .to(".about-section", { opacity: 0, delay: 3, duration: 2 }, 0)
    .fromTo(".character-model", { pointerEvents: "inherit" }, { pointerEvents: "none", x: "-12%", delay: 2, duration: 5 }, 0)
    .to(rig, { rotY: 0.75, rotX: 0.08, delay: 3, duration: 3 }, 0)
    .to(rig, { desk: 1, duration: 3, delay: 1.5 }, 0)
    .fromTo(".what-box-in", { display: "none" }, { display: "flex", duration: 0.1, delay: 6 }, 0)
    .fromTo(".character-rim", { opacity: 1, scaleX: 1.4 }, { opacity: 0, scale: 0, y: "-70%", duration: 5, delay: 2 }, 0.3);

  tl3
    .fromTo(".character-model", { y: "0%" }, { y: "-100%", duration: 4, ease: "none", delay: 1 }, 0)
    .fromTo(".whatIDO", { y: 0 }, { y: "15%", duration: 2 }, 0)
    .to(rig, { rotX: -0.04, duration: 2, delay: 1 }, 0);
}

/** The career timeline line that grows as you scroll. */
export function setAllTimeline() {
  const careerTimeline = gsap.timeline({
    scrollTrigger: { trigger: ".career-section", start: "top 50%", end: "bottom 30%", scrub: 1.5, invalidateOnRefresh: true },
  });
  careerTimeline
    .fromTo(".career-timeline", { maxHeight: "0%" }, { maxHeight: "100%", duration: 1, ease: "none" }, 0)
    .fromTo(".career-timeline", { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0)
    .fromTo(".career-info-box", { opacity: 0 }, { opacity: 1, stagger: 0.1, duration: 0.5 }, 0)
    .fromTo(".career-dot", { animationIterationCount: "infinite" }, { animationIterationCount: "1", delay: 0.3, duration: 0.1 }, 0);
}
