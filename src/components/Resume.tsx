import { MdOutlineFileDownload, MdOutlineVisibility } from "react-icons/md";
import { profile } from "../data";
import { downloadResume, openDoc } from "./utils/docs";
import "./styles/Courses.css";

/** Resume: view it in the page reader, or download the PDF. */
const Resume = () => (
  <div className="resume-section section-container" id="resume">
    <h2>
      My <span>Resume</span>
    </h2>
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
        <MdOutlineVisibility /> View resume
      </a>
      <a
        href={profile.resume}
        download="Samira-Akram-Resume.pdf"
        className="resume-btn"
        data-cursor="disable"
        onClick={(e) => {
          e.preventDefault();
          downloadResume();
        }}
      >
        <MdOutlineFileDownload /> Download PDF
      </a>
    </div>
    <p className="resume-note">Teaching, development and cybersecurity experience, in one page.</p>
  </div>
);

export default Resume;
