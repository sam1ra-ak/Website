import { ScrollTrigger } from "gsap/ScrollTrigger";
import { lenis } from "../Navbar";

function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y);
  else window.scrollTo({ top: y, behavior: "smooth" });
}

/** Scrolls to an element by id (an experience entry, a section…). */
export function jumpTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 110;
  scrollToY(Math.max(0, y));
  el.classList.remove("jump-flash");
  void el.offsetWidth;
  el.classList.add("jump-flash");
}

/** Scrolls the pinned Projects strip until project number `index` (0-based) is in view. */
export function jumpToProject(index: number) {
  const boxes = document.querySelectorAll<HTMLElement>(".work-flex .work-box");
  const box = boxes[index];
  if (!box) return;
  const st = ScrollTrigger.getById("work");
  if (!st) {
    // phones: no pinned strip, the cards are stacked
    scrollToY(box.getBoundingClientRect().top + window.scrollY - 90);
  } else {
    const distance = Math.min(st.end - st.start, Math.max(0, box.offsetLeft - boxes[0].offsetLeft));
    scrollToY(st.start + distance + 2);
  }
  box.classList.remove("jump-flash");
  void box.offsetWidth;
  box.classList.add("jump-flash");
}
