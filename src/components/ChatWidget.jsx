import { useState, useRef, useEffect } from 'react'
import { api } from '../lib/api.js'

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hi, I'm the Meridian assistant. Ask me anything about our services." },
  ])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, open])

  async function handleSend(e) {
    e.preventDefault()
    const text = input.trim()
    if (!text || sending) return
    const nextMessages = [...messages, { role: 'user', text }]
    setMessages(nextMessages)
    setInput('')
    setSending(true)
    try {
      const history = nextMessages.map((m) => ({ role: m.role, content: m.text }))
      const { reply } = await api.sendChatMessage(text, history)
      setMessages((m) => [...m, { role: 'assistant', text: reply }])
    } catch {
      setMessages((m) => [
        ...m,
        { role: 'assistant', text: "I couldn't reach the assistant service just now. Please try again shortly." },
      ])
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 font-body">
      {open && (
        <div className="mb-3 w-80 max-h-[28rem] flex flex-col bg-[var(--parchment)] border border-[var(--rule)] shadow-2xl">
          <div className="bg-[var(--ink)] text-[var(--parchment)] px-4 py-3 flex items-center justify-between">
            <span className="font-display text-sm tracking-wide">Ask Meridian</span>
            <button
              aria-label="Close chat"
              onClick={() => setOpen(false)}
              className="text-[var(--parchment)]/70 hover:text-[var(--parchment)]"
            >
              ✕
            </button>
          </div>
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] px-3 py-2 ${
                  m.role === 'user'
                    ? 'ml-auto bg-[var(--ink)] text-[var(--parchment)]'
                    : 'bg-[var(--parchment-dim)] text-[var(--ink)]'
                }`}
              >
                {m.text}
              </div>
            ))}
            {sending && <div className="text-xs text-[var(--ink-50)] font-mono">Assistant is typing…</div>}
          </div>
          <form onSubmit={handleSend} className="border-t border-[var(--rule)] p-2 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message…"
              className="flex-1 px-3 py-2 text-sm bg-transparent outline-none"
            />
            <button
              type="submit"
              disabled={sending}
              className="px-3 py-2 text-xs font-mono uppercase tracking-widest bg-[var(--brass)] text-[var(--ink)] disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle chat assistant"
        className="w-14 h-14 rounded-full bg-[var(--ink)] text-[var(--parchment)] shadow-xl flex items-center justify-center font-display text-lg hover:bg-[var(--ink-soft)] transition-colors"
      >
        {open ? '×' : '⌘'}
      </button>
    </div>
  )
}
