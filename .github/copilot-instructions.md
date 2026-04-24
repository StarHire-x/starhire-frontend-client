# Copilot Instructions for `starhire-frontend-client`

## Build, run, and lint

Use npm in this repository.

```bash
npm install
npm run dev      # Next.js dev server on port 3001
npm run build    # production build
npm run start    # production server on port 3001
npm run lint     # Next.js ESLint
```

Single-file lint example:

```bash
npm run lint -- --file src/app/login/page.jsx
```

Testing status:

- There is currently no `test` script in `package.json`.
- No test files (`*.test.*`, `*.spec.*`, or `__tests__`) are present, so there is no single-test command yet.

## High-level architecture

This is a Next.js 13 App Router app (`src/app`) with mostly client-rendered pages (`"use client"`).

1. **Global composition**: `src/app/layout.js` delegates to `src/app/client-layout.js`, which wraps the app in `ThemeProvider` (`src/context/ThemeContext.js`), NextAuth `SessionProvider` via `AuthProvider`, and `UserProvider` (`src/context/UserContext.js`), plus `ErrorBoundary`, global `Navbar`, and `Footer`.
2. **Auth/session model**: NextAuth is configured in `src/app/api/auth/[...nextauth]/route.js` with Credentials + Google providers. Credentials auth calls `${NEXT_PUBLIC_BASE_URL}/users/login`, and JWT/session callbacks store and expose `userId`, `role`, `status`, and `accessToken`.
3. **Data access layer**: most files under `src/app/api/**/route.js` are shared fetch wrappers (imported by client pages/components), not Next route handlers. They call backend endpoints on `NEXT_PUBLIC_BASE_URL`, usually with `cache: "no-store"` and `Authorization: Bearer <accessToken>`.
4. **Role-driven UX**: navigation and page behavior are heavily role-based (Job Seeker vs Corporate), with role/status constants centralized in `src/common/enums/enums.js`.
5. **Realtime chat**: `src/app/chat/page.jsx` combines REST wrappers (`src/app/api/chat/route.js`) with Socket.IO (`socket.io-client`) connected to `NEXT_PUBLIC_BASE_URL`.

## Key conventions in this codebase

1. **Import paths**: use the `@/*` alias from `jsconfig.json` for `src` imports.
2. **Role and status strings**: use `Enums` constants (`src/common/enums/enums.js`) instead of hardcoding role/status text.
3. **API wrapper pattern**: when adding backend calls, follow existing wrappers in `src/app/api/**/route.js`:
   - call `${process.env.NEXT_PUBLIC_BASE_URL}/...`
   - include bearer token when endpoint is protected
   - parse JSON response and throw `Error(...)` for non-success paths
4. **Auth gating in pages**: authenticated pages typically use `useSession()` and redirect unauthenticated users to `/login`.
5. **Styling approach**: component/page-local styles are primarily CSS Modules (`*.module.css`), while global theme/library styles are loaded in layout (`globals.css`, PrimeReact theme/core/icons).
6. **Environment expectations**: app code assumes `NEXT_PUBLIC_BASE_URL`, `NEXTAUTH_SECRET`, `GOOGLE_CLIENT_ID`, and `GOOGLE_CLIENT_SECRET` are configured.
