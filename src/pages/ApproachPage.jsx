import { ContactSection } from '../components/ContactSection'
import { FAQS, STEPS } from '../data/portfolio'

export function ApproachPage() {
  return (
    <>
      <section className="page-hero page-hero--light">
        <span className="m-text-6 page-hero__eyebrow">Pendekatan</span>
        <h1 className="m-text-3">
          Cara kerja<span className="m-dot">.</span>
        </h1>
        <p className="m-text-5 page-hero__lead">
          Proses kolaborasi lima minggu yang menjaga pesan tetap tajam, desain konsisten, dan jadwal tayang tepat waktu.
        </p>
      </section>

      <section className="page-section page-section--light method-band" data-scroll-progress>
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
                <h2 className="m-text-4">{step.title}</h2>
                <p>{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="faq-band">
        <div className="faq-layout">
          <div>
            <h2 className="m-text-3">
              Pertanyaan umum<span className="m-dot">.</span>
            </h2>
            <p className="m-text-5 faq-lead">
              Jawaban singkat seputar alur kerja, durasi proyek, dan kolaborasi.
            </p>
          </div>

          <div className="faq-list">
            {FAQS.map((item) => (
              <details key={item.q} className="faq-item">
                <summary className="faq-item__summary">
                  <span className="m-text-7">{item.q}</span>
                  <span className="faq-item__ring" aria-hidden="true">
                    <span className="faq-item__dot" />
                  </span>
                </summary>
                <p className="faq-item__answer">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
