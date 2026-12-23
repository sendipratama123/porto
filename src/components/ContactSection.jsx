import { useState } from 'react'
import { MONTHS, PROFILE, SERVICES } from '../data/portfolio'

export function ContactSection({ id = 'contact' }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    service: SERVICES[0].title,
    message: '',
  })
  const [feedback, setFeedback] = useState({ type: '', text: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    if (!form.name.trim() || !validEmail || !form.message.trim()) {
      setFeedback({
        type: 'error',
        text: 'Mohon isi nama, email yang valid, dan sedikit penjelasan tentang proyekmu.',
      })
      return
    }
    setFeedback({
      type: 'success',
      text: 'Terima kasih! Pesanmu sudah dicatat. Balasan akan dikirim maksimal 1–2 hari kerja.',
    })
    setForm({
      name: '',
      email: '',
      company: '',
      service: SERVICES[0].title,
      message: '',
    })
  }

  return (
    <section id={id} className="contact-band" data-scroll-progress>
      <div className="contact-band__inner">
        <h2 className="m-text-2 contact-band__heading" data-reveal>
          Mari bicara<span className="contact-band__dot">.</span>
        </h2>

        <div className="contact-band__grid">
          <div className="contact-band__info">
            <p className="m-text-5 contact-band__lead">
              Ceritakan apa yang sedang kamu bangun. Balasan dikirim langsung paling lambat dua hari kerja berikutnya.
            </p>

            <a
              href={`mailto:${PROFILE.email}`}
              className="contact-band__email"
            >
              {PROFILE.email}
            </a>

            <div className="contact-band__reachout">
              <a
                href={PROFILE.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="contact-reach-pill"
              >
                <span>WhatsApp</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noreferrer"
                className="contact-reach-pill"
              >
                <span>Instagram ({PROFILE.instagramHandle})</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="contact-band__meta">
              <div>
                <h3 className="m-text-6">Kontak & Basis</h3>
                <p>
                  <a href={PROFILE.phoneHref} className="m-link">
                    {PROFILE.phone}
                  </a>
                </p>
                <p>{PROFILE.location}</p>
              </div>
              <div>
                <h3 className="m-text-6">Ringkasan</h3>
                <ul className="contact-band__months">
                  {MONTHS.map((m) => (
                    <li key={m.month}>
                      <span>{m.month}</span>
                      <strong>{m.status}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <form className="contact-card" onSubmit={handleSubmit} noValidate>
            <div className="contact-card__row">
              <label className="contact-card__field">
                <span className="m-text-6">Nama kamu</span>
                <input
                  type="text"
                  className="m-field"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Nama lengkap"
                />
              </label>

              <label className="contact-card__field">
                <span className="m-text-6">Email</span>
                <input
                  type="email"
                  className="m-field"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="nama@perusahaan.com"
                />
              </label>
            </div>

            <div className="contact-card__row">
              <label className="contact-card__field">
                <span className="m-text-6">Perusahaan / Brand</span>
                <input
                  type="text"
                  className="m-field"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Opsional"
                />
              </label>

              <label className="contact-card__field">
                <span className="m-text-6">Butuh bantuan apa?</span>
                <select
                  className="m-field"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  {SERVICES.map((s) => (
                    <option key={s.num} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="contact-card__field">
              <span className="m-text-6">Ceritakan singkat tentang proyek</span>
              <textarea
                rows="4"
                className="m-field"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tujuan proyek, target audiens, dan perkiraan tanggal tayang..."
              />
            </label>

            {feedback.text && (
              <p
                className={`contact-card__feedback m-text-6 ${
                  feedback.type === 'error' ? 'is-error' : 'is-success'
                }`}
              >
                {feedback.text}
              </p>
            )}

            <button type="submit" className="m-btn contact-card__submit">
              <span className="m-btn__dot" aria-hidden="true" />
              <span className="m-btn__label">Kirim pesan</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
