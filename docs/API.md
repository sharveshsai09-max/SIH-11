# S.P.O.T. API
Base URL: `/api`

- `GET /health` — service health.
- `POST /ai/categorize` — classify a citizen problem.
- `GET /grievances` — list submitted reports.
- `POST /grievances` — create a report.
- `GET /grievances/:id` — track a report, including district, institutes viewed and solutions.
- `POST /grievances/:id/view` — record an institute view.
- `POST /grievances/:id/solutions` — submit a solution with language, text and AI-assisted score.
