import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/blog', label: 'Journal' },
]

export default function NavBar() {
  return (
    <header className="sticky top-0 z-50 bg-[var(--parchment)]/90 backdrop-blur border-b border-[var(--rule)]">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <NavLink to="/" className="font-display text-xl tracking-tight">
          Meridian&nbsp;<span style={{ color: 'var(--brass)' }}>&amp;</span>&nbsp;Co
        </NavLink>
        <nav className="flex gap-8 font-mono text-xs uppercase tracking-widest">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `pb-1 border-b transition-colors ${
                  isActive
                    ? 'border-[var(--brass)] text-[var(--ink)]'
                    : 'border-transparent text-[var(--ink-50)] hover:text-[var(--ink)]'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
