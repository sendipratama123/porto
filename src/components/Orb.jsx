import { useId } from 'react'

export function Orb({ size = 'hero', className = '' }) {
  const uid = useId().replace(/:/g, '')
  const baseId = `orbBase-${uid}`
  const ribbon1Id = `orbRibbon1-${uid}`
  const ribbon2Id = `orbRibbon2-${uid}`

  return (
    <span className={`orb orb--${size} ${className}`} aria-hidden="true">
      <span className="orb__ring">
        <span className="orb__moon" />
      </span>
      <span className="orb__sphere">
        <svg viewBox="0 0 200 200" className="orb__svg">
          <defs>
            <radialGradient id={baseId} cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#c4a6ff" />
              <stop offset="32%" stopColor="#7a42ff" />
              <stop offset="72%" stopColor="#4114b8" />
              <stop offset="100%" stopColor="#14063d" />
            </radialGradient>
            <linearGradient id={ribbon1Id} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e7dbff" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#8d5cff" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#290b78" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id={ribbon2Id} x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a77dff" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#19054a" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="100" r="98" fill={`url(#${baseId})`} />
          <path
            d="M 20,85 C 55,20 140,20 180,75 C 145,115 65,125 20,85 Z"
            fill={`url(#${ribbon1Id})`}
          />
          <path
            d="M 15,125 C 70,80 135,145 185,110 C 160,175 60,185 15,125 Z"
            fill={`url(#${ribbon2Id})`}
          />
          <ellipse
            cx="72"
            cy="55"
            rx="38"
            ry="18"
            transform="rotate(-24 72 55)"
            fill="#ffffff"
            fillOpacity="0.16"
          />
        </svg>
      </span>
    </span>
  )
}

export function VisualArt({ palette = 'orb-violet', badge, className = '' }) {
  return (
    <div className={`art-frame ${palette} ${className}`}>
      <div className="art-frame__glow" />
      <div className="art-frame__wave art-frame__wave--a" />
      <div className="art-frame__wave art-frame__wave--b" />
      {badge && <span className="m-badge art-frame__badge">{badge}</span>}
    </div>
  )
}
