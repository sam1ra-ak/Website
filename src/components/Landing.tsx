import { PropsWithChildren, useEffect, useState } from "react";
import "./styles/Landing.css";
import { hero, profile } from "../data";
import avatar from "../assets/avatar.png";

/** Shows one word at a time and slides the next one in, so words never overlap. */
const Rotator = ({ words, index }: { words: string[]; index: number }) => (
  <span className="rotator">
    <span key={index} className="rotator-word">
      {words[index % words.length]}
    </span>
  </span>
);

const Landing = ({ children }: PropsWithChildren) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => v + 1), 3800);
    return () => clearInterval(t);
  }, []);
  return (
  <div className="landing-section" id="landingDiv">
    <div className="landing-container">
      <div className="landing-intro">
        <h2>{hero.greeting}</h2>
        <h1>
          {profile.firstName.toUpperCase()}{" "}
          <br />
          <span>{profile.lastName.toUpperCase()}</span>
        </h1>
      </div>
      <div className="landing-info">
        <h3>{hero.article}</h3>
        <h2 className="landing-info-h2">
          <div className="landing-h2-1">
            <Rotator words={hero.topWords} index={i} />
          </div>
        </h2>
        <h2>
          <div className="landing-h2-info">
            <Rotator words={hero.bottomWords} index={i} />
          </div>
        </h2>
      </div>
      {/* On phones the 3D scene is replaced by a still image of the avatar */}
      <div className="mobile-photo">
        <img src={avatar} alt="3D avatar of Samira Akram" loading="eager" decoding="async" />
      </div>
    </div>
    {children}
  </div>
  );
};

export default Landing;
