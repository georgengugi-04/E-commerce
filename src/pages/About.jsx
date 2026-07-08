import ImageRecognition from '../components/ImageRecognition.jsx'

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-[1.3fr_1fr] gap-16">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--brass-dim)] mb-5">
          About
        </p>
        <h1 className="font-display text-4xl mb-6">A small team, on purpose.</h1>
        <p className="text-[var(--ink-70)] mb-4 max-w-lg">
          Meridian &amp; Co started as two consultants who were tired of watching strategy work
          die in a slide deck. We stayed small so every engagement gets senior attention from
          day one to handoff.
        </p>
        <p className="text-[var(--ink-70)] max-w-lg">
          Today we work across strategy, delivery, and applied automation — including the
          image-recognition tooling powering the demo beside this text.
        </p>
      </div>
      <ImageRecognition />
    </div>
  )
}
