export default function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-[var(--parchment)] mt-24">
      <div className="max-w-6xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-lg mb-2">Meridian &amp; Co</p>
          <p className="text-sm text-[rgba(246,243,236,0.6)] max-w-xs">
            Consulting and delivery for teams who'd rather ship than sit in meetings.
          </p>
        </div>
        <div className="font-mono text-xs uppercase tracking-widest text-[rgba(246,243,236,0.6)]">
          <p className="mb-3 text-[var(--brass)]">Find us</p>
          <p className="normal-case font-body text-sm mb-1">hello@meridianco.example</p>
          <p className="normal-case font-body text-sm">+1 (555) 019-2044</p>
        </div>
        <div className="font-mono text-xs uppercase tracking-widest text-[rgba(246,243,236,0.6)]">
          <p className="mb-3 text-[var(--brass)]">Hours</p>
          <p className="normal-case font-body text-sm">Mon–Fri, 9:00–18:00</p>
        </div>
      </div>
      <div className="border-t border-[var(--rule-on-ink)] py-5 text-center text-xs text-[rgba(246,243,236,0.45)]">
        © {new Date().getFullYear()} Meridian & Co. All rights reserved.
      </div>
    </footer>
  )
}
