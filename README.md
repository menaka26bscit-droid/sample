# Eduvia — Student Benefits Assistance Platform

Eduvia is a modern, mobile-friendly student benefits assistance platform built with React, TypeScript, Vite, and Tailwind CSS. It helps students discover, check eligibility for, apply to, and track campus and community support programs across tuition, housing, meals, technology, transit, wellness, and course supplies.

## Features

- **Discover & Filter**: Search benefits, filter by category or eligibility status, and sort by best match, highest value, or nearest deadline.
- **Real-Time Eligibility Checker**: Interactive student profile matcher that recalculates eligibility scores instantly and saves each student's profile in the database.
- **Application Packet Drawer & Tracker**: Save drafts or submit benefit applications with document checklists and track status from `Drafted` to `Approved` in your student account.
- **Saved Shortlist & Campus Guides**: Bookmark programs, review financial-aid playbooks, browse FAQs, and draft questions for the campus benefits desk.
- **Responsive Light & Dark UI**: Clean desktop navigation and a mobile bottom navigation bar.

## Getting Started

### Configure Supabase

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_ANON_KEY` from the project's API settings.
3. Run [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL Editor. It creates
   the per-student data table, a private document bucket, and row-level security policies.
   Re-run this script after schema updates so existing projects receive new storage policies.
4. Enable Email authentication and set the project's Site URL and redirect URLs in Supabase Auth.
   If email confirmation is enabled, students must confirm their address before signing in.

The app uses Supabase Auth for accounts and stores each student's profile, activities, quiz
results, applications, documents, saved items, and notification state in their own protected
`student_data` row. Uploaded documents are stored in a private bucket with per-user folder
policies, a 10 MB size limit, and PDF/PNG/JPEG MIME restrictions. The app creates short-lived
signed links only for the signed-in student's files. Do not put a Supabase service-role key in
the frontend; only use the project's publishable/anon key with the included row-level security
policies.

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start local development server
- `npm run build` — Type-check and build production bundle
- `npm test` — Run Vitest unit tests

Existing accounts and progress from the previous browser-only demo are not migrated automatically.
Students need to create a Supabase Auth account; subsequent progress is stored in the database and
available when they sign in on another device.
