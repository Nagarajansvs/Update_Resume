import SectionHeading from './SectionHeading.jsx'
import { skillGroups } from '../data.js'

const steps = { Basic: 1, Intermediate: 2, Advanced: 3 }

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionHeading
          title="My toolkit"
          text="Strong on the frontend, growing on the backend — here’s an honest look at where I am today."
        />
        <div className="skill-bento">
        {skillGroups.map((g) => (
          <div className="skill-group fx-card reveal" key={g.title}>
            <h3>
              <i className={`bi ${g.icon}`} aria-hidden="true" />
              {g.title}
            </h3>
            <ul className="skill-list">
              {g.skills.map((s, i) => (
                <li key={s.name} style={{ '--i': i }}>
                  <span className="skill-name">{s.name}</span>
                  <span className="meter" aria-hidden="true">
                    {[1, 2, 3].map((n) => (
                      <i key={n} className={n <= steps[s.level] ? 'on' : ''} />
                    ))}
                  </span>
                  <span className="skill-level">{s.level}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        </div>
      </div>
    </section>
  )
}
