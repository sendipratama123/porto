import { useEffect, useState } from 'react'
import { NAV_LINKS, PROFILE } from '../data/portfolio'
import { Link, useRouter } from '../router'

export function Navbar() {
  const { path } = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [path])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <header id="navigation" className="nav-wrap">
        <Link to="/" className="nav-pill nav-brand" aria-label="Sendi, kembali ke beranda">
          <img src="/logo.png" alt="" className="nav-brand__logo" />
          <span>{PROFILE.brand}</span>
          <span className="m-dot">.</span>
        </Link>

        <nav className="nav-pill nav-center" aria-label="Navigasi utama">
          {NAV_LINKS.map((item) => {
            const active = path === item.to
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`nav-link ${active ? 'is-active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <Link to="/contact" className="m-btn nav-cta">
          <span className="m-btn__dot" aria-hidden="true" />
          <span className="m-btn__label">Mulai Proyek</span>
        </Link>

        <button
          type="button"
          className="m-btn-2 nav-menu-btn"
          aria-expanded={menuOpen}
          aria-controls="mobile-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="m-btn-2__dot" aria-hidden="true" />
          <span>{menuOpen ? 'Tutup' : 'Menu'}</span>
        </button>
      </header>

      {menuOpen && (
        <div
          id="mobile-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
        >
          <nav className="mobile-drawer__nav">
            <Link
              to="/"
              className={`mobile-drawer__link ${path === '/' ? 'is-active' : ''}`}
            >
              Beranda
            </Link>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`mobile-drawer__link ${path === item.to ? 'is-active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className={`mobile-drawer__link mobile-drawer__link--accent ${
                path === '/contact' ? 'is-active' : ''
              }`}
            >
              Mulai Proyek
            </Link>
          </nav>

          <div className="mobile-drawer__foot m-text-6">
            <span>{PROFILE.email}</span>
            <span>{PROFILE.location}</span>
          </div>
        </div>
      )}
    </>
  )
}
