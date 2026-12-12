# HAMII Social — Starter Project

A responsive React/Vite frontend, Express API foundation, and initial PostgreSQL schema for the HAMII Social platform.

## Brand
- Primary: Bright Red `#FF0000`
- Supporting: White and Dark Charcoal
- Tagline: Connect • Share • Explore

## Requirements
- Node.js 20 or newer
- npm
- PostgreSQL (for the future database-backed features)

## Run locally
1. Extract the ZIP.
2. Open a terminal in the `hamii-social` folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy `server/.env.example` to `server/.env` and adjust values when connecting a database.
5. Start frontend and API:
   ```bash
   npm run dev
   ```
6. Frontend: http://localhost:5173
7. API health check: http://localhost:4000/api/health

## Build frontend
```bash
npm run build
```
Production frontend output is written to `client/dist`.

## Included in this first delivery
- Responsive social dashboard UI
- Desktop sidebar and mobile navigation
- Bright Red brand styling
- Home feed with sample posts
- Interactive like and save buttons
- Create-post modal (local demo state only)
- Search within sample feed
- Light/dark theme toggle
- Placeholder sections for planned modules
- Express API health endpoint
- Initial PostgreSQL schema for core social entities

## Important scope and production status
This is **Phase 1 starter code**, not a complete production social network yet. The current posts, likes, saves, and composer use browser memory and sample data. They do not persist to a server or database. Authentication, Google OAuth, phone OTP, media uploads, private-account authorization, realtime messaging/calls, moderation, admin permissions, and monetization must be implemented and security-tested before public launch.

Do not put production secrets in frontend code or commit `.env` files. Use a trusted authentication provider, server-side authorization, private storage rules, rate limits, backups, moderation workflows, and privacy/legal review before accepting real users.
