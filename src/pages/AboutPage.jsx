import { ContactSection } from '../components/ContactSection'
import {
  CERTIFICATIONS,
  EXPERIENCES,
  ORGANIZATIONS,
  PROFILE,
  SKILLS,
  STATS,
} from '../data/portfolio'

export function AboutPage() {
  return (
    <>
      <section className="page-hero page-hero--light">
        <span className="m-text-6 page-hero__eyebrow">Tentang</span>
        <h1 className="m-text-3">
          Sendi Pratama<span className="m-dot">.</span>
        </h1>
        <p className="m-text-5 page-hero__lead">{PROFILE.aboutSummary}</p>
      </section>

      <section className="page-section page-section--light">
        <dl className="stats-grid">
          {STATS.map((stat) => (
            <div key={stat.label} className="stat-item">
              <dt className="m-text-3">{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>

        <div className="exp-block">
          <h2 className="m-text-4 exp-block__title">
            Pengalaman kerja & magang<span className="m-dot">.</span>
          </h2>
          <ol className="exp-list">
            {EXPERIENCES.map((exp) => (
              <li key={exp.place} className="exp-item">
                <span className="m-text-6 exp-item__period">{exp.period}</span>
                <div className="exp-item__body">
                  <h3 className="m-text-7">{exp.role}</h3>
                  <p className="m-text-6 exp-item__place">{exp.place}</p>
                  <p className="exp-item__desc">{exp.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="exp-block">
          <h2 className="m-text-4 exp-block__title">
            Pengalaman organisasi<span className="m-dot">.</span>
          </h2>
          <ol className="exp-list">
            {ORGANIZATIONS.map((org) => (
              <li key={org.place} className="exp-item">
                <span className="m-text-6 exp-item__period">{org.period}</span>
                <div className="exp-item__body">
                  <h3 className="m-text-7">{org.role}</h3>
                  <p className="m-text-6 exp-item__place">{org.place}</p>
                  <p className="exp-item__desc">{org.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="exp-block">
          <h2 className="m-text-4 exp-block__title">
            Keahlian & sertifikasi<span className="m-dot">.</span>
          </h2>
          <div className="exp-list">
            <div className="exp-item">
              <span className="m-text-6 exp-item__period">Hard Skills</span>
              <div className="service-card__tags" style={{ marginTop: 0 }}>
                {SKILLS.hard.map((s) => (
                  <span key={s} className="m-badge">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="exp-item">
              <span className="m-text-6 exp-item__period">Soft Skills</span>
              <div className="service-card__tags" style={{ marginTop: 0 }}>
                {SKILLS.soft.map((s) => (
                  <span key={s} className="m-badge">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="exp-item">
              <span className="m-text-6 exp-item__period">Sertifikasi</span>
              <ul className="footer__list">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
