// Every automation feature on the site calls the backend through here,
// rather than hitting third-party AI APIs directly from the browser.
// That keeps API keys server-side only. See /backend/README.md.

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5174'

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.error || `Request failed: ${res.status}`)
  }
  return res.json()
}

export const api = {
  sendContactMessage: (payload) =>
    request('/api/contact', { method: 'POST', body: JSON.stringify(payload) }),

  sendChatMessage: (message, history = []) =>
    request('/api/chat', { method: 'POST', body: JSON.stringify({ message, history }) }),

  recognizeImage: async (file) => {
    const form = new FormData()
    form.append('image', file)
    const res = await fetch(`${BASE_URL}/api/image-recognition`, { method: 'POST', body: form })
    if (!res.ok) throw new Error('Image recognition request failed')
    return res.json()
  },
}
