const SECTIONS = [
  {
    eyebrow: 'Scroll to explore',
    title: 'YOUR PRODUCT',
    body: '',
    align: 'center' as const,
  },
  {
    eyebrow: '01 — Material',
    title: 'Precision in every surface',
    body: 'Describe the craftsmanship, materials, or engineering behind the product here — this is where the story of what makes it real starts.',
    align: 'left' as const,
  },
  {
    eyebrow: '02 — Detail',
    title: 'Built to be looked at closely',
    body: 'Use this section for a signature feature: a mechanism, a finish, a texture — whatever rewards a second look.',
    align: 'right' as const,
  },
  {
    eyebrow: '03 — Perspective',
    title: 'Every angle, considered',
    body: 'A top-down or full-turn moment. Good place for dimensions, variants, or configuration options.',
    align: 'left' as const,
  },
  {
    eyebrow: "Let's talk",
    title: 'Ready when you are',
    body: '',
    align: 'center' as const,
  },
]

export default function Overlay() {
  return (
    <>
      {SECTIONS.map((s, i) => (
        <section
          key={i}
          className="section-panel"
          data-align={s.align}
        >
          <div className="section-inner">
            <p className="eyebrow">{s.eyebrow}</p>
            <h2 className="section-title">{s.title}</h2>
            {s.body && <p className="section-body">{s.body}</p>}
            {i === SECTIONS.length - 1 && (
              <button className="cta-button">Get in touch</button>
            )}
          </div>
        </section>
      ))}
    </>
  )
}
