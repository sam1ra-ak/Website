import "./styles/Courses.css";
import { awards, coursework, education, languages, stats } from "../data";

const Education = () => (
  <div className="edu-section section-container" id="education">
    <div className="edu-stats">
      {stats.map((s) => (
        <div key={s.label}>
          <h3>{s.value}</h3>
          <p>{s.label}</p>
        </div>
      ))}
    </div>
    <h2>
      Education <span>&</span> Honors
    </h2>
    <div className="edu-grid">
      <div className="edu-col">
        {education.map((e) => (
          <div key={e.degree} className="edu-item">
            <h4>
              {e.degree} <span>· {e.year}</span>
            </h4>
            <h5>{e.field}</h5>
            <p>
              {e.school}
              {e.note && <> · {e.note}</>}
            </p>
          </div>
        ))}
        <h6>Selected coursework</h6>
        <div className="edu-tags">
          {coursework.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      </div>
      <div className="edu-col">
        <h6>Awards & leadership</h6>
        <ul className="edu-list">
          {awards.map((a) => (
            <li key={a.title}>
              <span>
                <strong>{a.title}</strong> · {a.org}
              </span>
              <em>{a.date}</em>
            </li>
          ))}
        </ul>
        <h6>Languages</h6>
        <ul className="edu-list">
          {languages.map((l) => (
            <li key={l.name}>
              <strong>{l.name}</strong>
              <em>{l.level}</em>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

export default Education;
