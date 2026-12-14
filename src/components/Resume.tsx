import { MdArrowOutward, MdOutlineDescription } from "react-icons/md";
import { FaLinkedinIn } from "react-icons/fa6";
import { profile } from "../data";
import { openDoc } from "./utils/docs";
import photo from "../assets/samira-photo.jpg";
import "./styles/Courses.css";

/** Resume card: Samira's photo, one button to view & download the resume, and LinkedIn. */
const Resume = () => (
  <div className="resume-section section-container" id="resume">
    <div className="resume-card">
      <div className="resume-photo">
        <img src={photo} alt="Samira Akram" loading="lazy" />
      </div>
      <div className="resume-text">
        <h2>
          My <span>Resume</span>
        </h2>
        <p className="resume-note">Teaching, development and cybersecurity experience, in one page.</p>
        <div className="resume-actions">
          <a
            href={profile.resume}
            className="resume-btn primary"
            data-cursor="disable"
            onClick={(e) => {
              e.preventDefault();
              openDoc("resume");
            }}
          >
            <MdOutlineDescription /> View &amp; download resume
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="resume-btn" data-cursor="disable">
            <FaLinkedinIn /> Connect on LinkedIn <MdArrowOutward />
          </a>
        </div>
      </div>
    </div>
  </div>
);

export default Resume;
