import { readFile, writeFile } from 'fs/promises'
import { fileURLToPath } from 'url'
import path from 'path'
import { notifyNewMessage } from './notify.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const STORE_PATH = path.join(__dirname, '..', 'data', 'messages.json')

async function loadMessages() {
  try {
    return JSON.parse(await readFile(STORE_PATH, 'utf-8'))
  } catch {
    return []
  }
}

async function saveMessages(messages) {
  await writeFile(STORE_PATH, JSON.stringify(messages, null, 2))
}

export async function handleContact(req, res) {
  const { name, email, message } = req.body || {}

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email, and message are required' })
  }

  const entry = { id: Date.now().toString(36), name, email, message, receivedAt: new Date().toISOString() }

  const messages = await loadMessages()
  messages.push(entry)
  await saveMessages(messages)

  await notifyNewMessage(entry)

  res.status(201).json({ ok: true })
}
