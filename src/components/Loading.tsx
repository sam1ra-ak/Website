import { useEffect, useMemo, useRef, useState } from "react";
import "./styles/Intro.css";
import { useLoading } from "../context/LoadingProvider";

const NAME = "Samira Akram";
const GLYPHS = "01ABCDEF#$%&@<>/\\{}[]=+*";
const LINES: { at: number; cmd: string; out: string }[] = [
  { at: 5, cmd: "whoami", out: "samira akram — educator · developer · forensics" },
  { at: 30, cmd: "load ./courses --john-jay", out: "C++ · architecture · algorithms · math  ✓" },
  { at: 55, cmd: "scan ./projects --ctf --phishing-sim", out: "challenges, labs & tools found  ✓" },
  { at: 80, cmd: "sha256sum portfolio.tar", out: "hash verified · integrity ok  ✓" },
];

function scramble(progress: number, tick: number) {
  // letters lock in from left to right as loading progresses
  const solved = Math.floor((progress / 100) * NAME.length);
  return NAME.split("")
    .map((ch, i) => {
      if (ch === " " || i < solved) return ch;
      return GLYPHS[(i * 7 + tick * 3) % GLYPHS.length];
    })
    .join("");
}

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [tick, setTick] = useState(0);
  const [granted, setGranted] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const done = useRef(false);
  const p = Math.min(100, Math.max(0, percent));

  useEffect(() => {
    const t = setInterval(() => setTick((n) => n + 1), 70);
    return () => clearInterval(t);
  }, []);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    setGranted(true);
    setTimeout(() => setLeaving(true), 900);
    setTimeout(() => {
      import("./utils/initialFX").then((m) => {
        m.initialFX?.();
        setIsLoading(false);
      });
    }, 1700);
  };

  useEffect(() => {
    if (p >= 100) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p]);

  const columns = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        left: `${(i / 14) * 100 + 3}%`,
        delay: `${(i * 0.73) % 5}s`,
        dur: `${7 + ((i * 1.9) % 6)}s`,
        text: Array.from({ length: 24 }, (_, j) => ((i * 31 + j * 17) % 3 === 0 ? "1" : "0")).join(""),
      })),
    []
  );

  const R = 64;
  const C = 2 * Math.PI * R;
  const name = granted ? NAME : scramble(p, tick);

  return (
    <div className={`intro ${leaving ? "intro-leaving" : ""}`} role="status" aria-label={`Loading ${p}%`}>
      <div className="intro-grid" />
      <div className="intro-orb intro-orb-a" />
      <div className="intro-orb intro-orb-b" />
      <div className="intro-orb intro-orb-c" />
      <div className="intro-rain" aria-hidden>
        {columns.map((c, i) => (
          <span key={i} style={{ left: c.left, animationDelay: c.delay, animationDuration: c.dur }}>
            {c.text}
          </span>
        ))}
      </div>

      <div className="intro-top">
        <span className="intro-mark">SA</span>
        <button className="intro-skip" onClick={finish} data-cursor="disable">
          skip intro ›
        </button>
      </div>

      <div className="intro-center">
        <div className={`intro-ring ${granted ? "is-granted" : ""}`}>
          <svg viewBox="0 0 160 160" aria-hidden>
            <defs>
              <linearGradient id="introGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ff7ac6" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
            <circle cx="80" cy="80" r={R} className="intro-ring-track" />
            <circle
              cx="80"
              cy="80"
              r={R}
              className="intro-ring-bar"
              strokeDasharray={C}
              strokeDashoffset={C * (1 - p / 100)}
            />
          </svg>
          <div className="intro-lock" aria-hidden>
            <svg viewBox="0 0 48 48">
              <path className="intro-shackle" d="M15 22v-6a9 9 0 0 1 18 0v6" />
              <rect x="10" y="22" width="28" height="20" rx="5" />
              <circle cx="24" cy="31" r="2.6" className="intro-keyhole" />
              <path d="M24 33v4" className="intro-keyhole-line" />
            </svg>
          </div>
          <div className="intro-pct">{p}%</div>
        </div>

        <h1 className="intro-name" aria-label={NAME}>
          {name.split("").map((ch, i) => (
            <span key={i} className={ch === NAME[i] ? "ok" : "enc"}>
              {ch === " " ? " " : ch}
            </span>
          ))}
        </h1>
        <p className="intro-sub">
          {granted ? (
            <span className="intro-welcome">access granted · welcome in</span>
          ) : (
            "decrypting portfolio…"
          )}
        </p>
      </div>

      <div className="intro-term" aria-hidden>
        <div className="intro-term-bar">
          <i /> <i /> <i />
          <span>samira@portfolio: ~</span>
        </div>
        <div className="intro-term-body">
          {LINES.filter((l) => p >= l.at).map((l, i) => (
            <div key={i} className="intro-term-line">
              <div>
                <b>›</b> {l.cmd}
              </div>
              <div className="intro-term-out">{l.out}</div>
            </div>
          ))}
          <div className="intro-term-line">
            <b>›</b> <span className="intro-caret" />
          </div>
        </div>
      </div>

      <div className="intro-wipe" />
    </div>
  );
};

export default Loading;
