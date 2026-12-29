// Kinetic typography: splits text into words (or letters) that rise into
// place one after another. Inside a `.reveal` it plays on scroll into view.
export default function KineticText({ text, by = 'word' }) {
  const words = text.split(' ')
  let n = 0

  if (by === 'word') {
    return words.map((w, i) => (
      <span key={i}>
        <span className="kin" style={{ '--i': i }}>{w}</span>
        {i < words.length - 1 && ' '}
      </span>
    ))
  }

  // Letters are hidden from screen readers, which get the whole text instead
  return (
    <>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            <span className="kin-word">
              {[...w].map((c, j) => (
                <span className="kin" key={j} style={{ '--i': n++ }}>{c}</span>
              ))}
            </span>
            {i < words.length - 1 && ' '}
          </span>
        ))}
      </span>
    </>
  )
}
