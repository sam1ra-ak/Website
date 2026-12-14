import "./styles/Career.css";
import { courses, experience, logos, projects, volunteering } from "../data";
import { jumpToProject } from "./utils/jump";

type Job = (typeof experience)[number];

/** "Aug 2024 – Aug 2026" -> "2024"; anything ending in Present -> "NOW". */
const displayYear = (date: string) => (date.includes("Present") ? "NOW" : (date.match(/\d{4}/) ?? [date])[0]);

const courseId = (code: string) => "course-" + code.toLowerCase().replace(/\s+/g, "-");
const taught = new Set(courses.map((c) => c.code));

/** Links each "Course Name (CODE)" in a line to that course's card in Courses I Teach. */
function withCourseLinks(text: string) {
  const out: React.ReactNode[] = [];
  const re = /([A-Z][A-Za-z+&' ]*?)\s*\(((?:CSCI|MAT) \d{3})\)/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (!taught.has(m[2])) continue;
    const at = m.index ?? 0;
    out.push(text.slice(last, at));
    out.push(
      <a key={at} className="course-link" href={"#" + courseId(m[2])} data-cursor="disable">
        {m[1].trim()} ({m[2]})
      </a>
    );
    last = at + m[0].length;
  }
  out.push(text.slice(last));
  return out;
}

function Logo({ org }: { org: string }) {
  const logo = logos[org];
  return (
    <div className="career-logo" style={logo ? { background: logo.bg, color: logo.fg } : undefined} aria-hidden="true">
      {logo?.img ? <img src={logo.img} alt="" /> : <span>{logo?.text ?? org[0]}</span>}
    </div>
  );
}

function Timeline({ title, jobs, id }: { title: React.ReactNode; jobs: Job[]; id?: string }) {
  return (
    <div className="career-section section-container" id={id}>
      <div className="career-container">
        <h2>{title}</h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {jobs.map((job) => (
            <div key={job.role + job.date} className="career-info-box" id={job.id}>
              <div className="career-info-in">
                <div className="career-role">
                  <Logo org={job.org} />
                  <h4>
                    {job.role}
                    {job.type && <span className="career-type"> · {job.type}</span>}
                  </h4>
                  <h5>{job.org}</h5>
                  <h6>
                    {job.date}
                    {job.place && <> · {job.place}</>}
                  </h6>
                </div>
                <h3>{displayYear(job.date)}</h3>
              </div>
              <div className="career-details">
                {job.category && <p className="career-cat">{job.category}</p>}
                <p>{job.text}</p>
                {job.bullets && (
                  <ul>
                    {job.bullets.map((b) => (
                      <li key={b}>{withCourseLinks(b)}</li>
                    ))}
                  </ul>
                )}
                {job.id &&
                  projects
                    .map((p, i) => ({ p, i }))
                    .filter(({ p }) => "exp" in p && p.exp === job.id)
                    .map(({ p, i }) => (
                      <a
                        key={p.title}
                        className="career-ext career-proj"
                        href="#work"
                        data-cursor="disable"
                        onClick={(e) => {
                          e.preventDefault();
                          jumpToProject(i);
                        }}
                      >
                        Project: {p.title} →
                      </a>
                    ))}
                {job.links?.map((l) => (
                  <a key={l.href} className="career-ext" href={l.href} target="_blank" rel="noopener noreferrer" data-cursor="disable">
                    {l.label} ↗
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const Career = () => (
  <>
    <Timeline
      id="experience"
      jobs={experience}
      title={
        <>
          My career <span>&</span>
          <br /> experience
        </>
      }
    />
    <Timeline jobs={volunteering} title={<>Volunteering</>} />
  </>
);

export default Career;
