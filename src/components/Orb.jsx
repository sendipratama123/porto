const ORB_IMAGE_URL =
  'https://images.unsplash.com/photo-1754738381783-f9a2847bfef2?auto=format&fit=crop&w=600&h=600&q=80'

export function HeroGlobe() {
  return (
    <span className="hero__period" aria-hidden="true">
      <span className="hero__stage">
        <span className="hero__orbit">
          <span className="hero__moon" />
        </span>
        <span className="hero__aperture">
          <img
            className="hero__img"
            src={ORB_IMAGE_URL}
            width="1200"
            height="1200"
            alt=""
            fetchPriority="high"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />
          <span className="hero__tint" />
        </span>
      </span>
    </span>
  )
}

export function FooterGlobe() {
  return (
    <span className="footer__period" aria-hidden="true">
      <span className="footer__aperture">
        <img
          className="footer__img"
          src={ORB_IMAGE_URL}
          width="1200"
          height="1200"
          alt=""
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
        <span className="footer__tint" />
      </span>
    </span>
  )
}

export function VisualArt({
  palette = 'orb-violet',
  badge,
  image,
  video,
  alt = '',
  className = '',
}) {
  return (
    <div className={`art-frame ${palette} ${className}`}>
      {video ? (
        <video
          className="art-frame__media"
          src={video}
          autoPlay
          loop
          muted
          playsInline
        />
      ) : image ? (
        <img className="art-frame__media" src={image} alt={alt} loading="lazy" />
      ) : (
        <>
          <div className="art-frame__glow" />
          <div className="art-frame__wave art-frame__wave--a" />
          <div className="art-frame__wave art-frame__wave--b" />
        </>
      )}
      {badge && <span className="m-badge art-frame__badge">{badge}</span>}
    </div>
  )
}
