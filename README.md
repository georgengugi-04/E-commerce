# Meridian & Co — Business Website

A React (Vite) front end with a small Express backend, built with four pages
(Home, About, Contact, Blog/Journal) and four automation features:

- **Chat assistant** — floating widget, backend-proxied to Claude
- **Weather** — live, no API key required (Open-Meteo)
- **Image recognition** — upload + label, backend-proxied to Claude vision
- **PDF generation** — client-side "Company Overview" download (jsPDF)
- **New-message notifications** — contact form persists messages and can notify Slack/email

Nothing requires an API key to run. Features without a configured key show a
clear placeholder instead of failing silently, so the site is fully demoable
out of the box and upgrades to "live" the moment a key is added.

## Project structure

```
business-site/
├── src/                  # React frontend
│   ├── pages/            # Home, About, Contact, Blog
│   ├── components/       # NavBar, Footer, ChatWidget, WeatherWidget, ImageRecognition
│   └── lib/               # api.js (backend calls), pdf.js (PDF generation)
├── backend/              # Express API server
│   └── src/
│       ├── routes/       # contact.js, chat.js, imageRecognition.js, notify.js
│       └── data/         # messages.json (local message store)
└── .env.example          # frontend env template
```

## Local development

```bash
# Frontend
npm install
npm run dev          # http://localhost:5173

# Backend (separate terminal)
cd backend
npm install
cp .env.example .env  # add ANTHROPIC_API_KEY / SLACK_WEBHOOK_URL when ready
npm run dev            # http://localhost:5174
```

## Activating live features

| Feature | Env var | Where |
|---|---|---|
| Chat assistant | `ANTHROPIC_API_KEY` | `backend/.env` |
| Image recognition | `ANTHROPIC_API_KEY` | `backend/.env` |
| Contact notifications (Slack) | `SLACK_WEBHOOK_URL` | `backend/.env` |
| Weather | — (works immediately, no key) | — |
| PDF generation | — (works immediately, client-side) | — |

Get an Anthropic API key at https://console.anthropic.com/settings/keys.

## Built for future updates

- **New pages**: add a file to `src/pages/`, then a route in `src/App.jsx` and a link in `src/components/NavBar.jsx`.
- **New automations**: add a route file to `backend/src/routes/`, wire it in `backend/src/server.js`, and call it from `src/lib/api.js`.
- **New notification channels**: extend `backend/src/routes/notify.js` (email, SMS, etc. — Slack is there as a working example).
- **Swapping the message store**: `backend/src/routes/contact.js` currently persists to a JSON file for simplicity; swap in a real database by changing `loadMessages`/`saveMessages`.
- **Design system**: colors, type, and the "ledger row" signature layout device are defined as CSS variables in `src/index.css` — change them once, and the whole site updates.

## Deploying

- **Frontend**: any static host (Vercel, Netlify, GitHub Pages) — `npm run build` outputs to `dist/`.
- **Backend**: any Node host (Render, Railway, Fly.io) — set the env vars above and run `npm start`.
- Set `VITE_API_BASE_URL` in the frontend's environment to point at the deployed backend URL.
