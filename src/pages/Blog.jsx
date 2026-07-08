const posts = [
  {
    n: '01',
    date: 'Jun 2026',
    title: 'Why we stopped writing strategy decks',
    excerpt: 'A working system beats a beautiful slide every time. Here is what we build instead.',
  },
  {
    n: '02',
    date: 'Apr 2026',
    title: 'Shipping automation without the black box',
    excerpt: 'How we scope chat, recognition, and document tooling so clients can maintain it themselves.',
  },
  {
    n: '03',
    date: 'Jan 2026',
    title: 'The first 30 days of a new engagement',
    excerpt: 'What we actually do before any code gets written.',
  },
]

export default function Blog() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--brass-dim)] mb-5">
        Journal
      </p>
      <h1 className="font-display text-4xl mb-10">Notes from the work.</h1>

      <div>
        {posts.map((p) => (
          <article key={p.n} className="ledger-row py-8 group cursor-pointer">
            <span className="font-mono text-sm text-[var(--brass-dim)]">{p.n}</span>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-50)] mb-2">{p.date}</p>
              <h2 className="font-display text-2xl mb-2 group-hover:text-[var(--brass-dim)] transition-colors">
                {p.title}
              </h2>
              <p className="text-[var(--ink-70)] max-w-lg">{p.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
