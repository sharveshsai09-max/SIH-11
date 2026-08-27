# Architecture
```text
Citizen React UI
      |
      v
Express REST API ---- OpenAI (server-side only)
      |
      v
PostgreSQL / Prisma
      |
      +-- Grievances
      +-- Institute views
      +-- University solutions
```
The browser never receives the OpenAI API key. The local classifier remains available as a fallback when no live model is configured.
