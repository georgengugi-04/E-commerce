import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import multer from 'multer'
import { handleContact } from './routes/contact.js'
import { handleChat } from './routes/chat.js'
import { handleImageRecognition } from './routes/imageRecognition.js'

const app = express()
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 8 * 1024 * 1024 } })

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))

// New-message notifications (contact form -> stored + optionally emailed/Slacked)
app.post('/api/contact', handleContact)

// Chat assistant (proxies to Claude; keeps the API key server-side)
app.post('/api/chat', handleChat)

// Image recognition (proxies to a vision model; keeps the API key server-side)
app.post('/api/image-recognition', upload.single('image'), handleImageRecognition)

const PORT = process.env.PORT || 5174
app.listen(PORT, () => console.log(`Meridian & Co backend listening on :${PORT}`))
