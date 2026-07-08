import Anthropic from '@anthropic-ai/sdk'

const SYSTEM_PROMPT =
  "You are the website assistant for Meridian & Co, a small consulting studio. " +
  "Answer questions about services (strategy, delivery, automation) briefly and helpfully. " +
  "If asked something outside that scope, say so and offer to connect them with the team via the contact form."

export async function handleChat(req, res) {
  const { message, history = [] } = req.body || {}

  if (!message) {
    return res.status(400).json({ error: 'message is required' })
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    // No key configured yet — respond with a clear placeholder instead of failing silently.
    return res.json({
      reply:
        "The chat assistant isn't fully wired up yet — add ANTHROPIC_API_KEY to backend/.env " +
        "to activate live responses. In the meantime: feel free to use the contact form and a person will follow up.",
    })
  }

  try {
    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 400,
      system: SYSTEM_PROMPT,
      messages: [
        ...history
          .filter((m) => m.role === 'user' || m.role === 'assistant')
          .map((m) => ({ role: m.role, content: m.content })),
        { role: 'user', content: message },
      ],
    })

    const reply = response.content.find((b) => b.type === 'text')?.text || "Sorry, I didn't catch that."
    res.json({ reply })
  } catch (err) {
    console.error('Chat error:', err.message)
    res.status(502).json({ error: 'Chat assistant is temporarily unavailable' })
  }
}
