import Reveal from '../components/Reveal'
import { EDUCATION, EXPERIENCES } from '../data/content'

export default function Journey() {
  return (
    <div className="container">
      <div className="page-header">
        <span className="eyebrow">Expériences &amp; Formation</span>
        <h1 className="page-title">Mon parcours professionnel</h1>
        <p className="page-subtitle">
          Une double culture terrain : plus de 10 ans en administration systèmes, réseaux et support utilisateurs, complétés par une reconversion réussie en développement web et des certifications Google récentes.
        </p>
      </div>

      <div className="timeline-layout">
        <div>
          <h2 className="section-title" style={{ marginBottom: '1.25rem' }}>Expériences professionnelles</h2>
          <div className="timeline">
            {EXPERIENCES.map((exp) => (
              <Reveal as="article" className="timeline-item" key={exp.period + exp.role}>
                <div className="timeline-period">{exp.period}</div>
                <h3 className="timeline-role">{exp.role}</h3>
                <div className="timeline-org">{exp.org}</div>
                <ul className="timeline-points">
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <h2 className="section-title" style={{ marginBottom: '1.25rem' }}>Diplômes &amp; Certifications</h2>
          <div className="edu-stack">
            {EDUCATION.map((edu) => (
              <Reveal as="article" className="edu-card" key={edu.title}>
                <div className="edu-year">{edu.year}</div>
                <h3 className="edu-title">{edu.title}</h3>
                <p className="edu-school">{edu.school}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
