
# E‑Learning[Screencast from 2025-08-28 17-49-30.webm](https://github.com/user-attachments/assets/fe8410f6-1a35-4d2b-80e0-ce1d49d2238c)
 Frontend

A Vite + React + Material UI app featuring a protected dashboard, responsive design, i18n (EN/AR), and basic tests.

## Stack
- React 19, Vite 7
- Material UI (MUI)
- React Router
- i18next + react-i18next (EN/AR)
- Vitest + Testing Library
- react-icons

## Features
- Home page with hero section and Login button
- Client-side auth via HOC `requireAuth`
- Protected routes: `/dashboard`, `/announcement/:id`, `/quiz/:id`
- Announcements list and Quiz list (show 3, toggle “See all”)
- Detail pages:
  - AnnouncementDetails: uses fields `title`, `content`, `date`
  - QuizDetails: uses fields `title`, `topics[]`, `date`, `questions[]`, `type`
- Language switcher (EN/AR) with persisted choice and RTL/LTR toggle
- Responsive layout; sidebar hover turns links white (background/foreground)

## Getting Started
```bash
npm install
npm run dev
```
Open the URL printed by Vite (e.g. http://localhost:5173).

## Auth Flow
- Login: On Home, the “Login” button sets `localStorage.isAuthenticated = 'true'` and navigates to `/dashboard`.
- Logout: Dashboard “Logout” clears `localStorage.isAuthenticated` and navigates to `/`.
- HOC: `src/auth/withAuth.jsx` exports `requireAuth(Component)` that redirects unauthenticated users to `/`.

## Routing
- `src/App.jsx`:
  - `/` → Home
  - `/dashboard` → `requireAuth(Dashboard)`
  - `/announcement/:id` → `requireAuth(AnnouncementDetails)`
  - `/quiz/:id` → `requireAuth(QuizDetails)`

## i18n
- Config: `src/i18n.js` (EN/AR resources)
- Initialization: imported in `src/main.jsx`
- Usage: `const { t } = useTranslation()` then `t('home.title')`, etc.
- Language switch: `src/components/LanguageSwitcher.jsx` (bottom-right floating button).
  - Saves language to `localStorage('lang')`
  - Sets `dir` attribute on `<html>` for RTL/LTR

## Styling
- MUI components with a custom theme in `src/main.jsx`:
  - primary: `#1e6fa7`
  - secondary: `#3bb6c1`
  - background default: `#f7fafd`
- Sidebar hover: background and text become white via `src/pages/Dashboard.css`

## Tests
- Vitest config in `vite.config.js` (jsdom, `vitest.setup.js`)
- Run tests:
```bash
npm run test -- --run
```
- Sample tests:
  - `src/__tests__/requireAuth.test.jsx`: verifies redirect and allowed access
  - `src/__tests__/Home.test.jsx`: verifies translated title renders

## API Expectations
The frontend expects a backend serving:
- Announcements:
  - `GET /api/announcement/getAllannouncement` → array of `{ _id, title, content, date }`
  - `GET /api/announcement/getAnnouncementById/:id` → `{ _id, title, content, date }`
- Quizzes:
  - `GET /api/quizzes/getAllQuizzes` → array of `{ _id, title, topics[], date, questions[], type }`
  - `GET /api/quizzes/getQuizById/:id` → `{ _id, title, topics[], date, questions[], type }`

## Reusable Components
- `requireAuth` HOC for route protection
- `LanguageSwitcher` for i18n toggling
- MUI layout primitives (`Container`, `Grid`, `Stack`, `Paper`) are used to keep views modular

## Notes
- Built with Vite scaffold. All edits in `src/` and CSS were authored as part of this implementation.
- Colors and fonts can be adjusted via MUI theme in `src/main.jsx`.

