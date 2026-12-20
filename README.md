# Dalton Prep

SAT, ACT, and AP exam prep platform with a digital test simulator, adaptive practice, performance analytics, and an admin question bank.

Backend authors: Mukesh Kumar & Abhishek Singh.

## Features

- **Auth** — Email/password signup and login, Google OAuth, JWT, protected routes
- **Full-length exams** — SAT, ACT, and AP engines with timed modules, breaks, autosave, MCQ and FRQ
- **Exam integrity** — Fullscreen, tab-switch detection, copy/paste and context-menu blocking
- **Practice** — Question bank, MCQ/FRQ practice, adaptive practice, timed quizzes, weak topics, bookmarks
- **Analytics** — Score trends, strengths, exam history, mistake review
- **Admin** — Dashboard, Excel/CSV/JSON question upload, question status, pending FRQ grading
- **Math** — Desmos calculator on math modules

## Tech stack

| Layer | Stack |
| --- | --- |
| Frontend | React 19, Vite 8, React Router 6, Tailwind CSS, TanStack Query, React Hook Form + Zod, Framer Motion, Recharts, Axios |
| Backend | Express 5 (ES modules), Mongoose 9, JWT, bcrypt, Multer, Google APIs, xlsx |
| Database | MongoDB (`dalton`) |

## Repository layout

```
Dalton Prep/
├── frontend/          # Vite + React SPA
│   └── src/
│       ├── pages/     # landing, auth, dashboard, practice, exam, analytics, admin
│       ├── layouts/   # Public, Dashboard, Practice, Exam, Admin
│       ├── services/  # API clients
│       ├── context/   # Auth
│       └── ui/        # Shared components
└── SERVER/            # Express API
    ├── main.js
    ├── controller/
    ├── routes/
    ├── schema/        # User, Exam, Question, Attempt
    ├── services/
    ├── middleware/    # auth, admin, file upload
    └── utils/
```

## Prerequisites

- Node.js 18+
- MongoDB running locally (default: `mongodb://localhost:27017/dalton`)

## Setup

### 1. Backend

```bash
cd SERVER
npm install
```

Create `SERVER/.env`:

```env
PORT=5000
FRONTEND=http://localhost:5173
JWT_SECRET=your-secret-key
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REDIRECT_URI=
```

Start the API:

```bash
npm start
```

The server listens on `PORT` or **5000**. MongoDB is connected in `database/db.js` to `mongodb://localhost:27017/dalton`.

Optional seed scripts (run from `SERVER/`):

```bash
node seedAdmin.js    # creates/updates a local admin user
node seedExam.js     # updates "SAT Practice Test 1" section layout
```

`seedAdmin.js` prints the admin email and password after it runs.

### 2. Frontend

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

If `VITE_API_URL` is missing, Axios defaults to `http://localhost:3000/api`. Point it at the same host and port as Express.

```bash
npm run dev
```

Vite typically serves the app at `http://localhost:5173`.

Production build:

```bash
npm run build
npm run preview
```

## App routes (frontend)

| Path | Description |
| --- | --- |
| `/`, `/login`, `/signup` | Public landing and auth |
| `/forgot-password`, `/reset-password`, `/verify-email` | Auth helper pages |
| `/dashboard`, `/study-plan`, `/courses`, `/settings` | Student dashboard |
| `/practice/questions`, `/practice/mcq`, `/practice/frq` | Practice |
| `/practice/adaptive`, `/practice/results` | Adaptive practice |
| `/exam/dashboard`, `/exams/:subject` | Exam catalog |
| `/exam/engine/:id`, `/act/engine/:id`, `/ap/engine/:id` | Timed exam engines |
| `/exam/results/:id` | Results |
| `/analytics/performance`, `/analytics/mistakes` | Analytics |
| `/admin`, `/admin/upload` | Admin (admin users) |

## API overview

Base URL: `http://localhost:5000` (or your `PORT`). Static uploads: `/uploads`.

| Prefix | Purpose |
| --- | --- |
| `GET /` | Health check |
| `/api/user` | Signup, login, logout, Google auth, `GET /me` |
| `/api/exams` | CRUD exams |
| `/api/questions` | Section questions; admin create/update/delete |
| `/api/attempt` | Start, save answers, sections/breaks, submit, results |
| `/api/practice` | Banks, search/filter, quizzes, bookmarks |
| `/api/analytics` | Dashboard, trends, strengths, history |
| `/api/review` | Mistake review |
| `/api/admin` | Dashboard, bulk upload, FRQ grading (login + admin) |
| `/api/upload` | FRQ image upload |

Auth: JWT in `Authorization: Bearer <token>` and/or cookies (`withCredentials`). The client stores the token as `dalton_token`.

## Data model (high level)

- **User** — name, email, password, profile, `isAdmin`, bookmarks
- **Exam** — title, category (`SAT` \| `AP` \| `ACT`), type (`FULL_LENGTH` \| `STANDARD` \| `ADAPTIVE`), sections with duration and breaks
- **Question** — exam/section, MCQ or FRQ, topic/difficulty, status Draft/Published
- **Attempt** — in-progress / break / completed, answers, section stats, environment metadata

## Scripts

**SERVER**

| Command | Action |
| --- | --- |
| `npm start` | `node main.js` |

**frontend**

| Command | Action |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint |

## Notes

- CORS `origin` is `process.env.FRONTEND`; it must match the Vite origin (including port).
- Align `PORT` and `VITE_API_URL` so the SPA talks to Express (default mismatch is 5000 vs 3000 if env is unset).
- `frontend/README.md` is leftover Vite template text, not product docs.
