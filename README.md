# ResolveAI V2

A polished frontend-only AI support operations dashboard built with React, TypeScript, Redux Toolkit, RTK Query, Tailwind CSS v4, Framer Motion, Recharts and React Router.

## Run

```bash
npm install
npm run dev
```

## What works without a backend

- Demo authentication + logout with localStorage persistence
- Add customer
- Create ticket
- Ticket search and filtering
- Notifications dropdown
- Settings with persisted preferences
- Help center / FAQ
- AI Copilot with contextual frontend responses
- Redux Toolkit + RTK Query data layer
- Customer and ticket data persisted in localStorage

## Real AI / production backend

The Copilot currently uses a local response engine intentionally so the portfolio project works with zero API keys and zero backend. For a production integration, keep API keys off the frontend and connect the existing RTK Query layer to a backend endpoint that calls the chosen LLM provider.

## Reset demo data

Open DevTools → Application → Local Storage and remove keys starting with `resolveai_`, then refresh.
