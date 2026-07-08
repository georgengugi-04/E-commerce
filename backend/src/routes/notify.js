// Central place to plug in "new message" notifications.
// Add real integrations here (email, Slack, SMS) without touching the route handler.
//
// Example — Slack incoming webhook:
//   if (process.env.SLACK_WEBHOOK_URL) {
//     await fetch(process.env.SLACK_WEBHOOK_URL, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ text: `New message from ${message.name}: ${message.message}` }),
//     })
//   }
//
// Example — email via nodemailer (npm install nodemailer):
//   import nodemailer from 'nodemailer'
//   const transporter = nodemailer.createTransport({ ...smtp config... })
//   await transporter.sendMail({ to: process.env.NOTIFY_EMAIL, subject: 'New contact message', text: ... })

export async function notifyNewMessage(message) {
  if (process.env.SLACK_WEBHOOK_URL) {
    try {
      await fetch(process.env.SLACK_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: `New website message from ${message.name} (${message.email}):\n${message.message}`,
        }),
      })
      return
    } catch (err) {
      console.error('Slack notification failed:', err.message)
    }
  }

  // Fallback: log to console so nothing is silently dropped in local/dev use.
  console.log('[new message]', message)
}
