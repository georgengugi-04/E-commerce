import { useState } from 'react'
import { api } from '../lib/api.js'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    try {
      await api.sendContactMessage(form)
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--brass-dim)] mb-5">
        Contact
      </p>
      <h1 className="font-display text-4xl mb-4">Tell us what you're building.</h1>
      <p className="text-[var(--ink-70)] mb-10">
        Messages land in our team's queue and trigger an internal notification the moment they arrive.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block font-mono text-xs uppercase tracking-widest mb-2">Name</label>
          <input
            required
            value={form.name}
            onChange={update('name')}
            className="w-full border border-[var(--rule)] bg-transparent px-4 py-3 text-sm outline-none focus:border-[var(--brass)]"
          />
        </div>
        <div>
          <label className="block font-mono text-xs uppercase tracking-widest mb-2">Email</label>
          <input
            required
            type="email"
            value={form.email}
            onChange={update('email')}
            className="w-full border border-[var(--rule)] bg-transparent px-4 py-3 text-sm outline-none focus:border-[var(--brass)]"
          />
        </div>
        <div>
          <label className="block font-mono text-xs uppercase tracking-widest mb-2">Message</label>
          <textarea
            required
            rows={5}
            value={form.message}
            onChange={update('message')}
            className="w-full border border-[var(--rule)] bg-transparent px-4 py-3 text-sm outline-none focus:border-[var(--brass)]"
          />
        </div>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="px-6 py-3 bg-[var(--ink)] text-[var(--parchment)] text-sm font-mono uppercase tracking-widest hover:bg-[var(--ink-soft)] transition-colors disabled:opacity-50"
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>

        {status === 'sent' && (
          <p className="text-sm text-green-700">Sent — we'll be in touch shortly.</p>
        )}
        {status === 'error' && (
          <p className="text-sm text-red-700">Something went wrong. Please try again.</p>
        )}
      </form>
    </div>
  )
}
