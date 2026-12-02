import { useState } from 'react'

// Ganti isi data di bawah ini dengan karya & kontakmu sendiri.
// Untuk foto asli: isi `img` dengan path gambar (mis. '/work/proyek1.jpg' di folder public/).
const WORKS = [
  { year: '2026', tag: 'Desain, Konten', title: 'Proyek Desain 01', note: 'Isi hasil/dampak proyek', g: 'g1' },
  { year: '2026', tag: 'Video', title: 'Proyek Video 02', note: 'Isi hasil/dampak proyek', g: 'g2' },
  { year: '2025', tag: 'Brand Activation', title: 'Kampanye Indosat', note: 'Magang: social media & brand activation', g: 'g3' },
  { year: '2025', tag: 'Digital Marketing', title: 'Proyek Marketing 04', note: 'Isi hasil/dampak proyek', g: 'g4' },
]
const STEPS = [
  ['Pahami', 'Minggu 1', 'Mendengar kebutuhan, audiens, dan tujuan sebelum menyentuh desain.'],
  ['Rancang', 'Minggu 2', 'Menyepakati arah visual dan pesan dalam satu kalimat yang jelas.'],
  ['Kerjakan', 'Minggu 3–4', 'Desain dan editing dikerjakan dengan revisi yang terukur.'],
  ['Rilis', 'Minggu 5', 'File final, panduan pakai, dan pendampingan setelah tayang.'],
]
const SERVICES = ['Desain grafis & visual', 'Editing video', 'Digital marketing', 'Social media & konten', 'Brand activation', 'Pengembangan SDM']
const STATS = [['3,83', 'IPK S1 Manajemen SDM, cumlaude'], ['BNSP', 'Sertifikasi Supervisor SDM'], ['2', 'Peran: Indosat & PT Unggul Bukit Kencana'], ['1', 'Program pemagangan nasional PKKM']]
const MONTHS = [['Des 2026', 'Penuh'], ['Jan 2027', 'Sedikit slot'], ['Feb 2027', 'Terbuka'], ['Mar 2027', 'Terbuka']]

export default function App() {
  const [hover, setHover] = useState(0)
  return (
    <>
      <header className="nav">
        <a href="#top" className="logo">Sendi®</a>
        <nav>{[['Karya', 'work'], ['Proses', 'process'], ['Layanan', 'services'], ['Tentang', 'about']].map(([l, id]) => <a key={id} href={'#' + id}>{l}</a>)}</nav>
        <a className="pill" href="#contact">Ayo Bicara</a>
      </header>

      <main id="top">
        <section className="hero">
          <p className="loc">Kreator digital & talenta SDM di Bandung</p>
          <h1><span>Sendi Pratama®</span> membuat desain, video, dan kampanye yang membuat orang berhenti sejenak.</h1>
          <div className="strip">{WORKS.map((w, i) => <a href="#work" key={i} className={'ph ' + w.g} aria-label={w.title} />)}</div>
        </section>

        <section id="work" className="work">
          <h2>Karya Pilihan</h2>
          <div className="worklist">
            <ul>{WORKS.map((w, i) => (
              <li key={i} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} className={hover === i ? 'on' : ''}>
                <a href="#contact"><span className="yr">{w.year}</span><span className="tt">{w.title}</span><span className="tg">{w.tag}</span></a>
              </li>))}</ul>
            <div className={'preview ph ' + WORKS[hover].g}><p>{WORKS[hover].note}</p></div>
          </div>
        </section>

        <section id="process" className="process">
          <h2>Cara Kerja</h2>
          <ol>{STEPS.map(([t, w, d], i) => <li key={i}><small>{String(i + 1).padStart(2, '0')} / {w}</small><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </section>

        <section id="services" className="services">
          <h2>Layanan</h2>
          <p className="lead">Enam keahlian dalam satu orang. Pakai satu, atau semuanya.</p>
          <ul>{SERVICES.map((s) => <li key={s}>{s}</li>)}</ul>
        </section>

        <section id="about" className="about">
          <h2>Tentang</h2>
          <p className="lead">Lulusan Manajemen SDM Universitas Negeri Semarang yang berpindah ke dunia kreatif: pernah magang di Indosat Ooredoo Hutchison dan bekerja sebagai Digital Marketing & Creative Staff.</p>
          <dl>{STATS.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}</dl>
        </section>

        <section id="contact" className="contact">
          <h2>Punya Brief? Kirim ke Sini.</h2>
          <ul className="months">{MONTHS.map(([m, s]) => <li key={m}><span>{m}</span><b>{s}</b></li>)}</ul>
          <p className="lead">Tulis beberapa baris tentang proyek dan tanggal tayangnya. Balasan paling lambat hari kerja berikutnya.</p>
          <a className="pill big" href="mailto:email@kamu.com">email@kamu.com</a>
        </section>
      </main>

      <footer><span>© 2026 Sendi Pratama</span><span>Bandung, Indonesia</span></footer>
    </>
  )
}
