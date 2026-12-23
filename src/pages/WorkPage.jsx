import { useState } from 'react'
import { ContactSection } from '../components/ContactSection'
import { VisualArt } from '../components/Orb'
import { WORKS } from '../data/portfolio'

const CATEGORIES = ['Semua', 'Sales & People Dev', 'Digital Marketing', 'Video', 'Brand Activation']

export function WorkPage() {
  const [filter, setFilter] = useState('Semua')

  const filtered =
    filter === 'Semua'
      ? WORKS
      : WORKS.filter((item) => item.category === filter)

  return (
    <>
      <section className="page-hero page-hero--dark">
        <span className="m-text-6 page-hero__eyebrow">Portofolio</span>
        <h1 className="m-text-3">
          Karya pilihan<span className="m-dot">.</span>
        </h1>
        <p className="m-text-5 page-hero__lead">
          Kumpulan proyek desain grafis, produksi video, aktivasi brand, dan kampanye digital marketing.
        </p>

        <div className="filter-row" role="tablist" aria-label="Filter kategori karya">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              className={`m-badge filter-pill ${filter === cat ? 'is-active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="page-section page-section--dark">
        <div className="work-detail-list">
          {filtered.map((work) => (
            <article key={work.id} className="work-detail-card">
              <VisualArt
                palette={work.palette}
                badge={work.tag}
                image={work.image}
                video={work.video}
                alt={work.title}
                className="work-detail-card__art"
              />
              <div className="work-detail-card__body">
                <div className="work-detail-card__meta m-text-6">
                  <span>{work.year}</span>
                  <span>·</span>
                  <span>{work.role}</span>
                </div>
                <h2 className="m-text-4">{work.title}</h2>
                <p className="work-detail-card__summary">{work.summary}</p>
                <p className="work-detail-card__impact">
                  <strong>Dampak:</strong> {work.impact}
                </p>
                <div className="service-card__tags">
                  {work.deliverables.map((d) => (
                    <span key={d} className="m-badge">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ContactSection />
    </>
  )
}
