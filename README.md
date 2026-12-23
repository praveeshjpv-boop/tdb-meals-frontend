# TDB Meals Frontend

Vegetarian meal coupon pre-order application for the **Travancore Devaswom Board**, built with **React 18**, **TypeScript (strict mode)**, **Vite**, **Tailwind CSS**, and **Vitest + React Testing Library**.

## Features

- **Pilgrim Meal Ordering (`/`):** Browse vegetarian meals by pilgrim centre, search by name, see unavailable meals clearly disabled, add active meals to a persistent cart (`localStorage` key `tdb_cart_v1`), validate pilgrim details (10-digit Indian mobile & IST date validation), and place idempotent orders with error recovery and confirmation receipts.
- **Staff Orders Console (`/staff/orders`):** Filter orders by meal date, status, and phone number with URL-synced pagination (10 per page), mobile card fallback, and in-place cancellation confirmation modal.
- **Responsive & Accessible:** Warm temple hospitality theme (sandalwood/cream surfaces, deep maroon and accessible bronze-gold accents) with `Lora` and `Plus Jakarta Sans`, mobile-first layout at **360 px** with zero horizontal scrolling, `44 px` touch targets, explicit `<label>` bindings, `aria-invalid` / `aria-describedby` / `role="alert"` error announcements, skip link, and keyboard-trapped modals.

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
| `npm test` | Run automated tests once with Vitest (18 tests across 6 suites) |
| `npm run typecheck` | Run TypeScript strict type-checking |

## Mock API

The mock backend in `src/api/mockApi.ts` simulates real network conditions with **200–1000 ms latency** and a configurable failure rate (**default 10%**). Seed data in `src/api/mockData.ts` includes:

- 2 pilgrim centres (*Sabarimala Sannidhanam*, *Pamba Base Camp*)
- 9 vegetarian meals per centre (active and unavailable, including *Veg Lunch Thali* at ₹60 and *Breakfast* at ₹40)
- 3 dining halls per centre
- 50 pre-seeded orders across dates and statuses (`CONFIRMED`, `CANCELLED`)

Test helpers (`setFailureRate`, `setLatencyRange`, `resetMockDb`, `resetMockApiConfig`) keep Vitest runs fast and deterministic.

## Pull Requests

1. **P1 — Meals List:** [PR #1 — Pilgrim centre selector, meals list, search, and retry states](https://github.com/praveeshjpv-boop/tdb-meals-frontend/pull/1)
2. **P2 — Cart & Order Form:** [PR #2 — Persistent meal cart, INR totals, dining halls, and validated order form](https://github.com/praveeshjpv-boop/tdb-meals-frontend/pull/2)
3. **P3 — Order Confirmation:** [PR #3 — Idempotent order submission, error recovery, and confirmation receipt](https://github.com/praveeshjpv-boop/tdb-meals-frontend/pull/3)
4. **P4 — Staff Orders List:** [PR #4 — Staff orders console with URL-synced filters, pagination, and cancel flow](https://github.com/praveeshjpv-boop/tdb-meals-frontend/pull/4)
5. **P5 — Mobile (360px) & Accessibility:** [PR #5 — Mobile 360px audit, Modal focus trap, 44px touch targets, and ARIA tests](https://github.com/praveeshjpv-boop/tdb-meals-frontend/pull/5)
