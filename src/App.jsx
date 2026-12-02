import { useEffect } from 'react'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { useScrollAnimations } from './hooks/useScrollAnimations'
import { AboutPage } from './pages/AboutPage'
import { ApproachPage } from './pages/ApproachPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { JournalPage } from './pages/JournalPage'
import { ServicesPage } from './pages/ServicesPage'
import { WorkPage } from './pages/WorkPage'
import { RouterProvider, useRouter } from './router'

const PAGE_TITLES = {
  '/': 'Sendi Pratama — Desain, Video & Digital Marketing',
  '/work': 'Karya — Sendi Pratama',
  '/services': 'Layanan — Sendi Pratama',
  '/approach': 'Proses & FAQ — Sendi Pratama',
  '/about': 'Tentang — Sendi Pratama',
  '/journal': 'Jurnal — Sendi Pratama',
  '/contact': 'Mulai Proyek — Sendi Pratama',
}

function AppContent() {
  const { path } = useRouter()
  useScrollAnimations(path)

  useEffect(() => {
    document.title = PAGE_TITLES[path] || PAGE_TITLES['/']
  }, [path])

  const renderPage = () => {
    switch (path) {
      case '/work':
        return <WorkPage />
      case '/services':
        return <ServicesPage />
      case '/approach':
        return <ApproachPage />
      case '/about':
        return <AboutPage />
      case '/journal':
        return <JournalPage />
      case '/contact':
        return <ContactPage />
      case '/':
      default:
        return <HomePage />
    }
  }

  return (
    <div className="site-shell">
      <Navbar />
      <main id="main-content">{renderPage()}</main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  )
}
