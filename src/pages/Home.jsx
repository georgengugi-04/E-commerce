import { Link } from 'react-router-dom'
import WeatherWidget from '../components/WeatherWidget.jsx'
import { generateBrochurePdf } from '../lib/pdf.js'

const services = [
  { n: '01', title: 'Strategy', copy: 'Roadmaps and prioritization that survive contact with a real quarter.' },
  { n: '02', title: 'Delivery', copy: 'Hands-on build support — we ship alongside your team, not around it.' },
  { n: '03', title: 'Automation', copy: 'Chat, recognition, and document tooling wired into what you already run.' },
]

export default function Home() {
  return (
    <div>
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24 grid md:grid-cols-[1.3fr_1fr] gap-16 items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--brass-dim)] mb-5">
            Consulting, est. 2016
          </p>
          <h1 className="font-display text-5xl md:text-6xl leading-[1.05] mb-6">
            We build the systems<br />behind steady growth.
          </h1>
          <p className="text-[var(--ink-70)] max-w-md mb-8">
            Meridian &amp; Co is a small consultancy for teams that need strategy and software
            to move at the same pace. No decks that go nowhere — just working systems.
          </p>
          <div className="flex gap-4">
            <Link
              to="/contact"
              className="px-5 py-3 bg-[var(--ink)] text-[var(--parchment)] text-sm font-mono uppercase tracking-widest hover:bg-[var(--ink-soft)] transition-colors"
            >
              Start a project
            </Link>
            <button
              onClick={generateBrochurePdf}
              className="px-5 py-3 border border-[var(--ink)] text-sm font-mono uppercase tracking-widest hover:bg-[var(--parchment-dim)] transition-colors"
            >
              Download overview (PDF)
            </button>
          </div>
        </div>
        <WeatherWidget />
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--brass-dim)] mb-2">
          What we do
        </p>
        <div>
          {services.map((s) => (
            <div key={s.n} className="ledger-row py-6">
              <span className="font-mono text-sm text-[var(--brass-dim)]">{s.n}</span>
              <div>
                <h3 className="font-display text-2xl mb-1">{s.title}</h3>
                <p className="text-[var(--ink-70)] max-w-lg">{s.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
