import { useState } from 'react'
import { NAV_LINKS, PROFILE } from '../data/portfolio'
import { Link } from '../router'
import { FooterGlobe } from './Orb'

export function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim() || !email.includes('@')) {
      setStatus('Masukkan alamat email yang valid.')
      return
    }
    setStatus('Terima kasih. Kabar terbaru akan dikirim setiap bulan.')
    setEmail('')
  }

  return (
    <footer id="footer" className="footer" data-scroll-progress>
      <div className="footer__hero">
        <p className="m-text-2 footer__bye" style={{ '--len': 3 }} data-reveal>
          <span className="footer__word">Bye</span>
          <FooterGlobe />
        </p>
      </div>

      <div className="footer__grid">
        <div>
          <h3 className="m-text-6 footer__col-title">Jelajahi</h3>
          <ul className="footer__list">
            <li>
              <Link to="/" className="m-link">
                Beranda
              </Link>
            </li>
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="m-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="m-text-6 footer__col-title">Bicara</h3>
          <ul className="footer__list">
            <li>
              <a href={`mailto:${PROFILE.email}`} className="m-link">
                {PROFILE.email}
              </a>
            </li>
            <li>
              <a href={PROFILE.phoneHref} className="m-link">
                {PROFILE.phone}
              </a>
            </li>
            <li>
              <Link to="/contact" className="m-link">
                Kirim Brief Proyek
              </Link>
            </li>
            <li>
              <span className="footer__muted">{PROFILE.location}</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="m-text-6 footer__col-title">Ikuti</h3>
          <ul className="footer__list">
            <li>
              <a
                href={PROFILE.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="m-link"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noreferrer"
                className="m-link"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="m-link"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <div className="footer__newsletter">
          <p className="m-text-7 footer__news-title">
            Sendi di kotak masukmu, sebulan sekali<span className="m-dot">.</span>
          </p>
          <form onSubmit={handleSubscribe} className="footer__form" noValidate>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email kamu"
              aria-label="Email untuk langganan kabar bulanan"
              className="m-field footer__input"
            />
            <button type="submit" className="m-icon" aria-label="Daftar kabar bulanan">
              <span aria-hidden="true">→</span>
            </button>
          </form>
          {status && <p className="m-text-6 footer__status">{status}</p>}
        </div>
      </div>

      <div className="footer__bottom m-text-6">
        <span>© 2026 {PROFILE.fullName}</span>
        <span>Dibuat di {PROFILE.location}</span>
      </div>
    </footer>
  )
}
