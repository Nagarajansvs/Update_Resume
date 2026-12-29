import KineticText from './KineticText.jsx'

export default function SectionHeading({ title, text }) {
  return (
    <div className="section-heading reveal">
      <h2><KineticText text={title} /></h2>
      {text && <p>{text}</p>}
    </div>
  )
}
