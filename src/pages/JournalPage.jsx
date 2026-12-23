import { useState } from 'react'
import { ContactSection } from '../components/ContactSection'
import { VisualArt } from '../components/Orb'
import { JOURNAL_POSTS } from '../data/portfolio'

export function JournalPage() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activePost = JOURNAL_POSTS[activeIndex]

  return (
    <>
      <section className="page-hero page-hero--light">
        <span className="m-text-6 page-hero__eyebrow">Jurnal</span>
        <h1 className="m-text-3">
          Ide & catatan<span className="m-dot">.</span>
        </h1>
        <p className="m-text-5 page-hero__lead">
          Tulisan singkat seputar desain visual, ritme video pendek, brand activation, dan irisan antara manajemen SDM serta industri kreatif.
        </p>
      </section>

      <section className="page-section page-section--light">
        <div className="journal-layout">
          <div className="journal-preview">
            <VisualArt
              key={activePost.id}
              palette={activePost.palette}
              badge={`${activePost.kind} · ${activePost.date}`}
              image={activePost.image}
              video={activePost.video}
              alt={activePost.title}
              className="journal-preview__art journal-preview__art--wipe"
            />
            <div className="journal-preview__caption">
              <h2 className="m-text-7">{activePost.title}</h2>
              <p>{activePost.excerpt}</p>
            </div>
          </div>

          <ul className="journal-list">
            {JOURNAL_POSTS.map((post, idx) => {
              const isActive = idx === activeIndex
              return (
                <li
                  key={post.id}
                  className={`journal-item ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  tabIndex={0}
                >
                  <div className="journal-item__meta m-text-6">
                    <span>{post.kind}</span>
                    <span>·</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="m-text-7">{post.title}</h3>
                  <p>{post.excerpt}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
