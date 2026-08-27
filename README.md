# S.P.O.T. — Shikayat Prabandhan Our Tracking

**Collaborated with Universities, and higher Education Colleges**

S.P.O.T. is a clean full-stack prototype for collecting societal problems in Jharkhand, using AI to classify them, tracking institutional review, and displaying university solution proposals.

## Core features
- All 24 districts of Jharkhand.
- English / Hindi website language switch.
- Voice-input microphone UI using the browser Speech Recognition API when supported.
- AI problem categorization with a live OpenAI backend and local fallback classifier.
- Automatic priority suggestion.
- Sequential `nameofproblem_001` problem codes.
- Report tracking by report ID.
- User dashboard for submitted reports.
- District shown on tracking cards.
- Institute-view tracking.
- University / higher-education solution submission dialog.
- Solution language selection: English, Hindi, Tamil and Bengali.
- AI-assisted solution scoring and best-solution selection.
- PostgreSQL + Prisma backend.
- PWA manifest and service worker.

## Structure
`frontend/` React + Vite UI. `backend/` Express + Prisma + AI service. `database/` sample data. `docs/` API, setup and architecture.

## Run locally
See `docs/SETUP.md`.

## Branding
The application name, logo identifier, metadata and documentation consistently use **S.P.O.T. — Shikayat Prabandhan Our Tracking** and the visible logo text **S.P.O.T**.

## Security
Keep `backend/.env` out of Git. Never expose `OPENAI_API_KEY` to frontend code.
