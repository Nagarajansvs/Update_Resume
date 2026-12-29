import { kineticRows } from '../data.js'

// Two rows of large type that slide in opposite directions as you scroll.
export default function KineticStrip() {
  return (
    <div className="kinetic-strip" aria-hidden="true">
      {kineticRows.map((row, i) => (
        <div className="kinetic-row" key={i}>
          {[...row, ...row, ...row].map((w, j) => (
            <span key={j}>{w}</span>
          ))}
        </div>
      ))}
    </div>
  )
}
