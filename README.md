# High St Patient Platform

A React + TypeScript + Vite frontend styled with Tailwind CSS, and an Express backend API running concurrently for local development.

## Tech Stack
- **Frontend**: React, TypeScript, Vite, Tailwind CSS
- **Backend**: Node.js, Express, CORS, JWT, bcryptjs
- **Tooling**: ESLint, PostCSS, Autoprefixer, Concurrently

## Prerequisites
- Node.js 18 or newer
- npm 9+

## Getting Started

```bash
# Install dependencies
npm install

# Start frontend (Vite) and backend (Express) together
npm run dev

# Or run them separately
npm run dev:client   # Vite on http://localhost:5173
npm run dev:server   # API on http://localhost:3001
```

- App: `http://localhost:5173`
- API: `http://localhost:3001`

## Scripts
- `npm run dev`: Run client and server concurrently
- `npm run dev:client`: Start Vite dev server
- `npm run dev:server`: Start Express with file watching
- `npm run build`: Build the frontend for production (`dist/`)
- `npm run preview`: Preview the built frontend locally
- `npm run lint`: Run ESLint

## Tailwind CSS
Tailwind is configured via `tailwind.config.js` and `postcss.config.js`. The directives are included in `src/index.css`.

- Content paths: `./index.html`, `./src/**/*.{js,ts,jsx,tsx}`
- Use classes directly in JSX, e.g.:
```tsx
<h1 className="text-3xl font-bold">Welcome</h1>
```

If classes don’t apply, restart the dev server after installing Tailwind and ensure the import exists in `src/main.tsx`:
```ts
import './index.css'
```

## Project Structure
```
.
├─ src/                   # React app source
├─ public/                # Static assets
├─ server/
│  ├─ index.js            # Express API
│  └─ mockData.js         # Demo data
├─ index.html             # App entry
├─ vite.config.ts         # Vite config
├─ tailwind.config.js     # Tailwind config
├─ postcss.config.js      # PostCSS config
├─ package.json
└─ tsconfig.*.json
```

## Backend API (Summary)
Base URL: `http://localhost:3001`

- **Auth**
  - `POST /api/auth/login` { email, password }
  - `POST /api/auth/register` { email, password, name, phone }
- **Protected** (requires `Authorization: Bearer <token>`)
  - `GET /api/dashboard`
  - `GET /api/appointments`
  - `GET /api/prescriptions`
  - `GET /api/messages`
  - `POST /api/messages` { message }
  - `GET /api/payments`
  - `POST /api/payments/:id/pay`
  - `GET /api/care-plans`

Tokens are signed with a demo secret in `server/index.js`. For production, externalize secrets to environment variables.

## Building
```bash
npm run build
# Serves built files at http://localhost:4173
npm run preview
```

Note: The Express server is not bundled by this step; deploy `server/` separately or integrate a static file server as needed.

## Troubleshooting
- Port already in use: change Vite/Express ports or stop the conflicting process.
- Tailwind not applying styles: ensure `src/index.css` has Tailwind directives and is imported; restart dev server.
- JWT 401/403: include `Authorization: Bearer <token>` from the login response.
