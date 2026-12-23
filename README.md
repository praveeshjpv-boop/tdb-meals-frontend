# TDB Meals Frontend

Vegetarian meal coupon pre-order application for the **Travancore Devaswom Board**, built with **React 18**, **TypeScript (strict mode)**, **Vite**, **Tailwind CSS**, and **Vitest + React Testing Library**.

## Features

- **Pilgrim Meal Ordering (`/`):** Browse vegetarian meals by pilgrim centre, search by name, add active meals to a persistent cart (`localStorage`), validate pilgrim details, and place idempotent meal coupon orders.
- **Staff Orders Console (`/staff/orders`):** Filter orders by meal date, status, and phone number with URL-synced pagination and in-place cancellation confirmation.
- **Responsive & Accessible:** Mobile-first layout designed down to **360 px** with zero horizontal scrolling, explicit form labels, ARIA validation/error announcements, and keyboard navigation.

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Type-check (`tsc --noEmit`) and build for production |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run automated tests once with Vitest |
| `npm run typecheck` | Run TypeScript strict type-checking |

## Mock API

The mock backend in `src/api/mockApi.ts` simulates real network conditions with **200–1000 ms latency** and a configurable failure rate (**default 10%**). Seed data in `src/api/mockData.ts` includes:

- 2 pilgrim centres (*Sabarimala Sannidhanam*, *Pamba Base Camp*)
- 9 vegetarian meals per centre (active and unavailable)
- 3 dining halls per centre
- 50 pre-seeded orders across dates and statuses

## Pull Requests

_Links to P1–P5 merged pull requests will be added as each phase is completed._
