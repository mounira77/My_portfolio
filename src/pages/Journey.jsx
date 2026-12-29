import Reveal from '../components/Reveal'
import { useLang } from '../i18n/LanguageContext'
import { useContent } from '../i18n/useLocalizedData'

export default function Journey() {
  const { t } = useLang()
  const { EDUCATION, EXPERIENCES } = useContent()

  return (
    <div className="container">
      <div className="page-header">
        <span className="eyebrow">{t.journey.eyebrow}</span>
        <h1 className="page-title">{t.journey.title}</h1>
        <p className="page-subtitle">{t.journey.subtitle}</p>
      </div>

      <div className="timeline-layout">
        <div>
          <h2 className="section-title" style={{ marginBottom: '1.25rem' }}>{t.journey.experience}</h2>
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
          <h2 className="section-title" style={{ marginBottom: '1.25rem' }}>{t.journey.education}</h2>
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
