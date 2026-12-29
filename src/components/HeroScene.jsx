import { heroTech, profile, asset } from '../data.js'

// 3D hero: the photo stands in the middle of a ring of tech labels that
// orbit in front of and behind it. Tilt is set in useScrollEffects.
export default function HeroScene() {
  return (
    <div className="hero-scene reveal">
      <div className="hero-stage">
        <span className="hero-ring" aria-hidden="true" />
        <span className="hero-ring hero-ring-2" aria-hidden="true" />
        <div className="hero-photo">
          <img src={asset(profile.photo)} alt={profile.short} width="560" height="560" />
        </div>
        <div className="hero-orbit" aria-hidden="true">
          {heroTech.map((t, i) => (
            <span key={t} style={{ '--a': `${(360 / heroTech.length) * i}deg` }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
