// Parallax background. Each layer travels `depth` (in % of screen height)
// over the whole page: a bigger number moves faster and feels closer.
// Movement is set in useScrollEffects.
const layers = [
  { name: 'glow', depth: 25 },
  { name: 'far', depth: 80 },
  { name: 'near', depth: 190 },
]

export default function Parallax() {
  return (
    <div className="ambient" aria-hidden="true">
      {layers.map((l) => (
        <div key={l.name} className={`px-layer px-${l.name}`} data-depth={l.depth}>
          {l.name !== 'glow' && [1, 2, 3, 4].map((n) => <i key={n} />)}
        </div>
      ))}
    </div>
  )
}
