import "./styles/Courses.css";
import { MdArrowOutward } from "react-icons/md";
import { courses } from "../data";

const courseId = (code: string) => "course-" + code.toLowerCase().replace(/\s+/g, "-");

const Courses = () => (
  <div className="courses-section section-container" id="courses">
    <h2>
      Courses <span>I Teach</span>
    </h2>
    <p className="courses-lead">
      Undergraduate courses I have taught at John Jay College. Descriptions are summarised from the college's 2026–2027
      Undergraduate Bulletin.
    </p>
    <div className="courses-grid">
      {courses.map((c, i) => (
        <article key={c.code} id={courseId(c.code)} className="course-card">
          <div className="course-top">
            <span className="course-num">0{i + 1}</span>
            <span className="course-code">{c.code}</span>
          </div>
          <h3>{c.title}</h3>
          <h5>{c.taught}</h5>
          <p>{c.text}</p>
          <p className="course-prereq">Prerequisites: {c.prereq}</p>
          <a href={c.href} target="_blank" rel="noopener noreferrer" data-cursor="disable" className="course-catalog">
            Official catalog <MdArrowOutward />
          </a>
        </article>
      ))}
    </div>
  </div>
);

export default Courses;
