import { ContactSection } from '../components/ContactSection'
import { VisualArt } from '../components/Orb'
import { SERVICES } from '../data/portfolio'

export function ServicesPage() {
  return (
    <>
      <section className="page-hero page-hero--dark">
        <span className="m-text-6 page-hero__eyebrow">Layanan</span>
        <h1 className="m-text-3">
          Apa yang dikerjakan<span className="m-dot">.</span>
        </h1>
        <p className="m-text-5 page-hero__lead">
          Enam keahlian lintas kreatif, pemasaran digital, dan pengembangan SDM—dirancang agar mudah dipadukan sesuai kebutuhan tim atau bisnismu.
        </p>
      </section>

      <section className="page-section page-section--dark">
        <div className="surface-stack">
          {SERVICES.map((service, idx) => (
            <article
              key={service.num}
              className="m-surface service-card service-card--sticky"
              style={{ '--card-i': idx }}
              data-scroll-progress
            >
              <div className="service-card__copy">
                <span className="m-text-6 service-card__num">{service.num}</span>
                <h2 className="m-text-4">{service.title}</h2>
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

      <ContactSection />
    </>
  )
}
