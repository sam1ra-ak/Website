import "./styles/Work.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DocKey, demoMailto, openDoc } from "./utils/docs";
import { shots } from "../shots";
import { useEffect } from "react";
import { MdArrowOutward } from "react-icons/md";
import { logos, profile, projects } from "../data";

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
  useEffect(() => {
    if (window.innerWidth <= 768) return;
    let translateX = 0;
    function setTranslateX() {
      translateX = 0;
      const box = document.getElementsByClassName("work-box");
      if (box.length === 0) return;
      const rectLeft = document.querySelector(".work-container")!.getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      const padding = parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = Math.max(0, rect.width * box.length - (rectLeft + parentWidth) + padding);
      return translateX;
    }
    setTranslateX();
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: () => `+=${setTranslateX()}`,
        scrub: 1,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        id: "work",
        invalidateOnRefresh: true,
      },
    });
    timeline.to(".work-flex", { x: () => -translateX, ease: "none" });
    ScrollTrigger.refresh();
    // re-measure once fonts, images and the intro have settled, so the pinned area never overlaps the next section
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    const late = setTimeout(refresh, 2500);
    return () => {
      window.removeEventListener("load", refresh);
      clearTimeout(late);
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((p, i) => {
            const logo = logos[p.org];
            return (
              <div className="work-box" key={p.title}>
                <div className="work-info">
                  <div className="work-title">
                    <h3>0{i + 1}</h3>
                    <div>
                      <h4>{p.title}</h4>
                      <p>{p.tag}</p>
                    </div>
                  </div>
                  <h4>Tools and features</h4>
                  <p>{p.tools}</p>
                  {"doc" in p && p.doc && (
                    <div className="proj-btns">
                      <button type="button" className="proj-btn" onClick={() => openDoc(p.doc as DocKey)} data-cursor="disable">
                        Read more
                      </button>
                      <a className="proj-btn" href={demoMailto(p.title)} data-cursor="disable">
                        Request live demo
                      </a>
                    </div>
                  )}
                  {"highlights" in p && p.highlights && (
                    <ul className="work-highlights">
                      {p.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="work-image">
                  {"doc" in p && p.doc && shots[p.doc as string] ? (
                    <button
                      type="button"
                      className="work-shot"
                      onClick={() => openDoc(p.doc as DocKey)}
                      data-cursor="disable"
                      aria-label={`See screenshots of ${p.title}`}
                    >
                      <img className="work-shot-img" src={shots[p.doc as string][0].src} alt={`${p.title}: ${shots[p.doc as string][0].caption}`} loading="lazy" />
                      <span className="work-shot-badge">
                        {logo?.img ? <img src={logo.img} alt="" /> : <span className="work-cover-mono">{logo?.text ?? p.title[0]}</span>}
                      </span>
                      <span className="work-shot-hint">View screenshots</span>
                    </button>
                  ) : (
                    <div className="work-cover">
                      {logo?.img ? <img src={logo.img} alt="" /> : <span className="work-cover-mono">{logo?.text ?? p.title[0]}</span>}
                      <p>{p.text}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          <div className="work-box work-box-cta">
            <div className="see-all-works">
              <h3>Want to see more?</h3>
              <p>Find more of my code and projects on GitHub.</p>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="see-all-btn" data-cursor="disable">
                GitHub <MdArrowOutward />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
