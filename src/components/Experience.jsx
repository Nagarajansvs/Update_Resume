import SectionHeading from './SectionHeading.jsx'
import { experience } from '../data.js'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading
          title="Where I’ve worked"
          text="10+ years with product companies and agencies in Chennai — crypto, NFT, real estate, education and marketing."
        />
        <div className="jobs-wrap">
          <div className="jobs-rail" aria-hidden="true">
            <i />
          </div>
          <ol className="jobs">
            {experience.map((job) => (
              <li className="job" key={job.company + job.period}>
                <div className="period reveal">{job.period}</div>
                <div className="job-card fx-card reveal">
                  <h3>{job.role}</h3>
                  <p className="company">
                    {job.company} <span>· {job.place}</span>
                  </p>
                  <ul className="job-points">
                    {job.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <ul className="job-tags">
                    {job.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
