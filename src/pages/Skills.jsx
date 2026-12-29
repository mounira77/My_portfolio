import Icon from '../components/Icons'
import Reveal from '../components/Reveal'
import { useLang } from '../i18n/LanguageContext'
import { useContent } from '../i18n/useLocalizedData'

export default function Skills() {
  const { t } = useLang()
  const { LANGUAGES, SKILLS } = useContent()

  return (
    <div className="container">
      <div className="page-header">
        <span className="eyebrow">{t.skills.eyebrow}</span>
        <h1 className="page-title">{t.skills.title}</h1>
        <p className="page-subtitle">{t.skills.subtitle}</p>
      </div>

      <div className="skills-grid">
        {SKILLS.map((skill) => (
          <Reveal as="article" className="skill-card" key={skill.title}>
            <div className="skill-head">
              <div className="skill-icon" aria-hidden="true"><Icon name={skill.icon} /></div>
              <h2 className="skill-title">{skill.title}</h2>
            </div>
            <p className="skill-desc">{skill.desc}</p>
            <div className="skill-meter-list">
              {skill.meters.map(([label, pct]) => (
                <div key={label}>
                  <div className="skill-meter-top"><span>{label}</span><span>{pct}%</span></div>
                  <div className="skill-bar"><div className="skill-fill" style={{ width: `${pct}%` }} /></div>
                </div>
              ))}
            </div>
            <div className="tag-list">
              {skill.tags.map((tag) => (
                <span className="tag" key={tag}>{tag}</span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <div className="section-block">
        <h2 className="section-title" style={{ marginBottom: '1rem' }}>{t.skills.languages}</h2>
        <div className="lang-strip">
          {LANGUAGES.map((lang) => (
            <Reveal className="lang-card" key={lang.name}>
              <span className="lang-name">{lang.name}</span>
              <span className="lang-level">{lang.level}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}
