import SectionHeading from "./SectionHeading.jsx";
import { profile, about, education } from "../data.js";

const facts = [
  {
    label: "Name",
    value: `${profile.firstName} ${profile.lastName}`,
  },
  { label: "Location", value: profile.location },
  { label: "Languages", value: profile.languages },
  { label: "Freelance", value: profile.freelance },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-5">
            <div className="sticky-lg">
              <SectionHeading title="From pixel-perfect pages to full stack apps." />
            </div>
          </div>

          <div className="col-lg-7">
            <div className="reveal">
              {about.map((p, i) => (
                <p key={i} className="lead-text">
                  {p}
                </p>
              ))}
            </div>

            <dl className="facts fx-card reveal">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>

            <div>
              <h3 className="sub-title reveal">Education</h3>
              {education.map((e) => (
                <div className="edu fx-card reveal" key={e.degree}>
                  <span className="edu-years">{e.years}</span>
                  <div>
                    <h4>{e.degree}</h4>
                    <p>{e.school}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
