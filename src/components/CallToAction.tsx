import { profile } from "../data";
import { downloadResume } from "./utils/docs";
import "./styles/CallToAction.css";

const CallToAction = () => (
  <div className="cta-section">
    <div className="cta-buttons">
      <a
        href={profile.resume}
        onClick={(e) => {
          e.preventDefault();
          downloadResume();
        }}
        className="cta-btn cta-btn-play"
        data-cursor="disable"
      >
        Download Resume →
      </a>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="cta-btn cta-btn-hire"
        data-cursor="disable"
      >
        Connect on LinkedIn →
      </a>
    </div>
  </div>
);

export default CallToAction;
