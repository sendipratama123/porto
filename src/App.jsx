import { useEffect } from 'react'
import { AudioPlayer } from './components/AudioPlayer'
import { CursorSparkles } from './components/CursorSparkles'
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
  '/': 'Porfolio Sendi Pratama',
  '/work': 'Karya — Porfolio Sendi Pratama',
  '/services': 'Layanan — Porfolio Sendi Pratama',
  '/approach': 'Proses & FAQ — Porfolio Sendi Pratama',
  '/about': 'Tentang — Porfolio Sendi Pratama',
  '/journal': 'Jurnal — Porfolio Sendi Pratama',
  '/contact': 'Mulai Proyek — Porfolio Sendi Pratama',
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
      <div className="scroll-progress-bar" aria-hidden="true" />
      <CursorSparkles />
      <Navbar />
      <main id="main-content">{renderPage()}</main>
      <Footer />
      <AudioPlayer />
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
