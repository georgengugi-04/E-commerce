import Anthropic from '@anthropic-ai/sdk'

export async function handleImageRecognition(req, res) {
  if (!req.file) {
    return res.status(400).json({ error: 'image file is required' })
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return res.json({
      labels: ['(placeholder) add ANTHROPIC_API_KEY to backend/.env for live recognition'],
    })
  }

  try {
    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
    const base64 = req.file.buffer.toString('base64')

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 200,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: { type: 'base64', media_type: req.file.mimetype, data: base64 },
            },
            {
              type: 'text',
              text: 'List 3-6 short labels describing what is in this image. Reply as a comma-separated list only, no extra text.',
            },
          ],
        },
      ],
    })

    const text = response.content.find((b) => b.type === 'text')?.text || ''
    const labels = text.split(',').map((l) => l.trim()).filter(Boolean)

    res.json({ labels: labels.length ? labels : ['No clear labels found'] })
  } catch (err) {
    console.error('Image recognition error:', err.message)
    res.status(502).json({ error: 'Image recognition is temporarily unavailable' })
  }
}
