import { useEffect, useState } from "react";
import CountUp from "./CountUp.jsx";
import { profile, stats, asset } from "../data.js";

function useTyped(words, speed = 85, pause = 1600) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let t;
    if (!deleting && text === word)
      t = setTimeout(() => setDeleting(true), pause);
    else if (deleting && text === "") {
      setDeleting(false);
      setI((n) => n + 1);
    } else {
      t = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? speed / 2 : speed,
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, i, words, speed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTyped(profile.typedWords);

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-main">
          <div className="reveal">
            <p className="hero-status">Open to new opportunities</p>
            <h1 className="hero-title">Hi, I’m {profile.short}.</h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-typed">
              I build {typed}
              <span className="caret" aria-hidden="true" />
            </p>
            <p className="hero-lead">{profile.intro}</p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-accent">
                View my work
              </a>
              <a
                href={asset(profile.resume)}
                className="btn btn-line"
                download
              >
                <i className="bi bi-download me-2" /> Download CV
              </a>
            </div>

            <div className="hero-social">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin" />
              </a>
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <i className="bi bi-github" />
                </a>
              )}
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <i className="bi bi-envelope" />
              </a>
              <span>
                <i className="bi bi-geo-alt me-1" /> {profile.location}
              </span>
            </div>
          </div>

          <div className="hero-photo reveal">
            <img
              src={asset(profile.photo)}
              alt={profile.short}
              width="560"
              height="560"
            />
          </div>
        </div>

        <div className="hero-stats reveal">
          {stats.map((s) => (
            <div key={s.label} className="hero-stat">
              <CountUp value={s.value} />
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
