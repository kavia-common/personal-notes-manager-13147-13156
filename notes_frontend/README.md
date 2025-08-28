# Notes Frontend (Next.js)

A modern, responsive notes frontend with:
- User authentication (login, signup)
- Create, edit, delete notes
- View notes list
- Search and filter by category
- Responsive layout with sidebar and main editor area
- Light theme using the provided color palette (primary: #3b82f6, secondary: #64748b, accent: #f59e42)

## Environment

Copy `.env.example` to `.env` and set the backend URL:

```
cp .env.example .env
# then edit .env as needed
```

```
NEXT_PUBLIC_NOTES_API_URL=http://localhost:4000
```

This should point to the notes_database backend REST endpoint.

## Development

Install dependencies and run dev server:

```
npm install
npm run dev
```

Open http://localhost:3000

## Structure

- src/lib/api.ts - REST API client (PUBLIC_INTERFACE functions)
- src/lib/auth.ts - Local token store
- src/components/layout - Topbar and Sidebar
- src/components/notes - NoteListItem and NoteEditor
- src/app
  - / (landing)
  - /login, /signup
  - /notes (list/search)
  - /notes/new (create)
  - /notes/[id] (view/edit)

## Notes

- Authentication uses a bearer token stored in localStorage. The backend must provide `/auth/login`, `/auth/signup`, and `/auth/me`.
- Notes endpoints expected:
  - GET /notes?q=&category=
  - GET /notes/:id
  - POST /notes
  - PUT /notes/:id
  - DELETE /notes/:id
- Adjust `src/lib/api.ts` if your backend routes differ.

