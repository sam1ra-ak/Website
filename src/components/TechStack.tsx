import TechBalls from "../three/TechBalls";
import Safe3D from "../three/Safe3D";
import { skills } from "../data";
import "./styles/Courses.css";

/** "My Techstack": skill balls you can push around with the cursor (falls back to a list without 3D). */
const TechStack = () => (
  <div className="techstack">
    <h2>My Techstack</h2>
    <Safe3D
      fallback={
        <div className="techstack-list section-container">
          {skills.map((s) => (
            <p key={s.group}>
              <strong>{s.group}:</strong> {s.items}
            </p>
          ))}
        </div>
      }
    >
      <TechBalls />
    </Safe3D>
  </div>
);

export default TechStack;
