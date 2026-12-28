import SectionHeading from "./SectionHeading.jsx";
import { services } from "../data.js";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeading title="How I can help" />
        <div className="services">
          {services.map((s, i) => (
            <div className="service fx-card reveal" key={s.title} style={{ "--d": `${(i % 2) * 0.12}s` }}>
              <i className={`bi ${s.icon}`} aria-hidden="true" />
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
