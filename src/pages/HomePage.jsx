import { ContactSection } from '../components/ContactSection'
import { HeroGlobe, VisualArt } from '../components/Orb'
import {
  PROFILE,
  SERVICES,
  STATS,
  STEPS,
  WORKS,
} from '../data/portfolio'
import { Link } from '../router'

const PAGE_INDEX = [
  { label: 'Lihat karya', to: '/work' },
  { label: 'Apa yang dikerjakan', to: '/services' },
  { label: 'Cara kerja', to: '/approach' },
  { label: 'Tentang Sendi', to: '/about' },
  { label: 'Catatan & jurnal', to: '/journal' },
  { label: 'Mulai proyek', to: '/contact' },
]

export function HomePage() {
  return (
    <>
      <section id="hero" className="hero">
        <div className="hero__top">
          <p className="m-text-5 hero__intro">{PROFILE.headline}</p>
          <Link to="/work" className="m-link-2 hero__cta">
            <span>Lihat karya</span>
            <span className="m-link-2__arrow" aria-hidden="true">→</span>
          </Link>
        </div>

        <h1 className="m-text-2 hero__title" style={{ '--len': 5 }}>
          <span className="hero__word">
            <span className="hero__mask">
              <span className="hero__glyphs">Hello</span>
            </span>
          </span>
          <HeroGlobe />
        </h1>
      </section>

      <section id="statement" className="statement" data-scroll-progress>
        <h2 className="statement__heading">
          <span>{PROFILE.statementTitle[0]}</span>
          <span>
            {PROFILE.statementTitle[1]}
            <span className="m-dot statement__dot">.</span>
          </span>
        </h2>

        <div className="statement__grid">
          <p className="statement__body">
            {PROFILE.statementBody.split(' ').map((word, idx, arr) => (
              <span
                key={idx}
                className="ink-word"
                style={{ '--word-i': (idx / arr.length).toFixed(3) }}
              >
                {word}{' '}
              </span>
            ))}
          </p>
          <nav className="statement__index" aria-label="Jelajahi halaman" data-reveal>
            <span className="m-text-6 statement__index-label">Jelajahi halaman</span>
            <ul>
              {PAGE_INDEX.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="m-link-2">
                    <span>{item.label}</span>
                    <span className="m-link-2__arrow" aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className="work-band" data-scroll-progress>
        <div className="section-head" data-reveal>
          <h2 className="m-text-3">
            Karya pilihan<span className="m-dot">.</span>
          </h2>
          <div className="section-head__aside">
            <p className="m-text-5 section-head__muted">
              Empat proyek desain, video, brand activation, dan digital marketing yang paling merepresentasikan cara saya bekerja.
            </p>
            <Link to="/work" className="m-link-2 section-head__link">
              <span>Semua karya</span>
              <span className="m-link-2__arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="work-grid">
          {WORKS.map((work) => (
            <Link key={work.id} to="/work" className="work-card">
              <VisualArt
                palette={work.palette}
                badge={work.tag}
                image={work.image}
                video={work.video}
                alt={work.title}
                className="work-card__art"
              />
              <div className="work-card__overlay">
                <span className="m-text-6 work-card__year">{work.year}</span>
                <h3 className="m-text-4">{work.title}</h3>
                <p className="work-card__summary">{work.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="services-band">
        <div className="section-head">
          <h2 className="m-text-3">
            Yang dikerjakan<span className="m-dot">.</span>
          </h2>
          <div className="section-head__aside">
            <p className="m-text-5 section-head__muted">
              Enam keahlian dalam satu orang. Pakai satu, atau gabungkan semuanya.
            </p>
            <Link to="/services" className="m-link-2 section-head__link">
              <span>Detail layanan</span>
              <span className="m-link-2__arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="surface-stack">
          {SERVICES.slice(0, 4).map((service, idx) => (
            <article
              key={service.num}
              className="m-surface service-card service-card--sticky"
              style={{ '--card-i': idx }}
              data-scroll-progress
            >
              <div className="service-card__copy">
                <span className="m-text-6 service-card__num">{service.num}</span>
                <h3 className="m-text-4">{service.title}</h3>
                <p className="service-card__desc">{service.desc}</p>
                <div className="service-card__tags">
                  {service.tags.map((tag) => (
                    <span key={tag} className="m-badge">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <VisualArt
                palette={service.palette}
                image={service.image}
                video={service.video}
                alt={service.title}
                className="service-card__art"
              />
            </article>
          ))}
        </div>
      </section>

      <section className="method-band" data-scroll-progress>
        <div className="section-head section-head--light" data-reveal>
          <h2 className="m-text-3">
            Cara kerja<span className="m-dot">.</span>
          </h2>
          <div className="section-head__aside">
            <p className="m-text-5 section-head__muted-dark">
              Setiap proyek mengikuti alur empat tahap yang jelas, terukur, dan bebas drama.
            </p>
            <Link to="/approach" className="m-link-2">
              <span>Lihat proses & FAQ</span>
              <span className="m-link-2__arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="method-layout">
          <div className="method-orbit" aria-hidden="true">
            <svg viewBox="0 0 320 320" className="method-orbit__svg">
              <circle
                cx="160"
                cy="160"
                r="116"
                fill="none"
                stroke="rgba(13, 12, 17, 0.14)"
                strokeWidth="1.5"
              />
              <circle
                cx="160"
                cy="160"
                r="116"
                fill="none"
                stroke="#6c3cff"
                strokeWidth="3"
                strokeDasharray="185 545"
                strokeLinecap="round"
              />
              <circle cx="160" cy="44" r="6" fill="#6c3cff" />
              <circle cx="276" cy="160" r="6" fill="#6c3cff" />
              <circle cx="160" cy="276" r="6" fill="#6c3cff" />
              <circle cx="44" cy="160" r="6" fill="#6c3cff" />
            </svg>
            <span className="m-text-6 method-orbit__center">Siklus 5 Minggu</span>
          </div>

          <ol className="method-steps">
            {STEPS.map((step) => (
              <li key={step.num} className="method-step" data-reveal>
                <span className="m-text-6 method-step__meta">
                  {step.num} / {step.time}
                </span>
                <h3 className="m-text-4">{step.title}</h3>
                <p>{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-band">
        <div className="section-head section-head--light">
          <h2 className="m-text-3">
            Tentang<span className="m-dot">.</span>
          </h2>
          <div className="section-head__aside">
            <p className="m-text-5 section-head__muted-dark">{PROFILE.aboutSummary}</p>
            <Link to="/about" className="m-link-2">
              <span>Profil lengkap</span>
              <span className="m-link-2__arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <dl className="stats-grid">
          {STATS.map((stat) => (
            <div key={stat.label} className="stat-item">
              <dt className="m-text-3">{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ContactSection />
    </>
  )
}
