import { Fragment, ReactNode, useEffect, useState } from "react";
import { MdClose, MdOutlineFileDownload, MdMailOutline } from "react-icons/md";
import { lenis } from "./Navbar";
import { DocKey, demoMailto, downloadResume } from "./utils/docs";
import resumePage from "../assets/resume-page.jpg";
import secureExamMd from "../content/secure-exam-sessions.md?raw";
import ctfMd from "../content/ctf-dashboard.md?raw";
import phishMd from "../content/phishing-simulation.md?raw";
import { shots } from "../shots";
import "./styles/DocModal.css";

const WRITEUPS: Record<Exclude<DocKey, "resume">, { md: string; project: string }> = {
  "secure-exam": { md: secureExamMd, project: "Secure Exam Sessions" },
  "ctf-dashboard": { md: ctfMd, project: "CTF Challenge Suite & Dashboard" },
  phishing: { md: phishMd, project: "Phishing Simulation" },
};

/** Inline markdown: **bold**, `code`, [text](url). */
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*.+?\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const t = m[0];
    if (t.startsWith("**")) out.push(<strong key={k++}>{inline(t.slice(2, -2))}</strong>);
    else if (t.startsWith("`")) out.push(<code key={k++}>{t.slice(1, -1)}</code>);
    else {
      const mm = /\[([^\]]+)\]\(([^)]+)\)/.exec(t)!;
      out.push(
        <a key={k++} href={mm[2]} target="_blank" rel="noopener noreferrer">
          {mm[1]}
        </a>
      );
    }
    last = m.index + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Small markdown renderer for the write-ups: headings, lists and paragraphs. */
function Markdown({ md }: { md: string }) {
  const blocks: ReactNode[] = [];
  const lines = md.replace(/\r/g, "").split("\n");
  let list: string[] = [];
  let para: string[] = [];
  const flush = () => {
    if (para.length) blocks.push(<p key={blocks.length}>{inline(para.join(" "))}</p>);
    if (list.length)
      blocks.push(
        <ul key={blocks.length}>
          {list.map((li, i) => (
            <li key={i}>{inline(li)}</li>
          ))}
        </ul>
      );
    para = [];
    list = [];
  };
  for (const line of lines) {
    const h = /^(#{1,3})\s+(.*)$/.exec(line);
    if (h) {
      flush();
      const level = h[1].length;
      blocks.push(
        level === 1 ? <h1 key={blocks.length}>{inline(h[2])}</h1> : level === 2 ? <h2 key={blocks.length}>{inline(h[2])}</h2> : <h3 key={blocks.length}>{inline(h[2])}</h3>
      );
    } else if (/^\s*[-*]\s+/.test(line)) {
      if (para.length) flush();
      list.push(line.replace(/^\s*[-*]\s+/, ""));
    } else if (!line.trim()) flush();
    else {
      if (list.length) flush();
      para.push(line.trim());
    }
  }
  flush();
  return <Fragment>{blocks}</Fragment>;
}

/** One reader overlay for the whole page: project write-ups and the resume. */
/** Screenshot viewer: a large image with clickable thumbnails. */
function Gallery({ k }: { k: string }) {
  const list = shots[k];
  const [i, setI] = useState(0);
  if (!list?.length) return null;
  return (
    <figure className="doc-gallery">
      <div className="doc-gallery-main">
        <img src={list[i].src} alt={list[i].caption} />
      </div>
      <figcaption>{list[i].caption}</figcaption>
      <div className="doc-thumbs" role="tablist" aria-label="Screenshots">
        {list.map((s, n) => (
          <button key={s.src} type="button" role="tab" aria-selected={n === i} className={n === i ? "on" : ""} onClick={() => setI(n)} data-cursor="disable">
            <img src={s.src} alt={s.caption} />
          </button>
        ))}
      </div>
    </figure>
  );
}

const DocModal = () => {
  const [doc, setDoc] = useState<DocKey | null>(null);

  useEffect(() => {
    const onOpen = (e: Event) => setDoc((e as CustomEvent<DocKey>).detail);
    window.addEventListener("open-doc", onOpen);
    return () => window.removeEventListener("open-doc", onOpen);
  }, []);

  useEffect(() => {
    if (!doc) return;
    lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDoc(null);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      lenis?.start();
    };
  }, [doc]);

  if (!doc) return null;
  const isResume = doc === "resume";
  const w = isResume ? null : WRITEUPS[doc];

  return (
    <div className="doc-overlay" onClick={() => setDoc(null)} role="dialog" aria-modal="true" aria-label={isResume ? "Resume" : w!.project}>
      <div className={`doc-panel ${isResume ? "doc-panel-resume" : ""}`} onClick={(e) => e.stopPropagation()} data-lenis-prevent>
        <div className="doc-bar">
          <span className="doc-bar-title">{isResume ? "Samira Akram · Resume" : w!.project}</span>
          <div className="doc-bar-actions">
            {isResume ? (
              <button className="doc-btn primary" onClick={downloadResume} data-cursor="disable">
                <MdOutlineFileDownload /> Download PDF
              </button>
            ) : (
              <a className="doc-btn primary" href={demoMailto(w!.project)} data-cursor="disable">
                <MdMailOutline /> Request live demo
              </a>
            )}
            <button className="doc-close" onClick={() => setDoc(null)} aria-label="Close" data-cursor="disable">
              <MdClose />
            </button>
          </div>
        </div>
        <div className="doc-body">
          {isResume ? (
            <img src={resumePage} alt="Samira Akram's resume" className="doc-resume-img" />
          ) : (
            <article className="doc-md">
              {(() => {
                // title + introduction first, then the screenshots, then the rest
                const cut = w!.md.search(/\n##\s/);
                const intro = cut === -1 ? w!.md : w!.md.slice(0, cut);
                const rest = cut === -1 ? "" : w!.md.slice(cut);
                return (
                  <>
                    <Markdown md={intro} />
                    <Gallery key={doc} k={doc} />
                    <Markdown md={rest} />
                  </>
                );
              })()}
              <div className="doc-cta">
                <p>Interested? I'm happy to walk you through a live demo.</p>
                <a className="doc-btn primary" href={demoMailto(w!.project)} data-cursor="disable">
                  <MdMailOutline /> Request live demo
                </a>
              </div>
            </article>
          )}
        </div>
      </div>
    </div>
  );
};

export default DocModal;
