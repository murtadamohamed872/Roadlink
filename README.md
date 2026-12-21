# ROADLINK MVP Starter

A mobile-first multilingual web starter for ROADLINK, using Next.js, TypeScript and a Supabase-ready schema.

## Included
- Premium dark / gold landing page
- English, Arabic (RTL), and Spanish language toggle
- Driver assistance request form
- Service-provider interest form
- Initial Supabase SQL schema
- Mobile responsive layout

## Run locally
1. Install Node.js 20 or newer.
2. Extract this ZIP and open the project folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open `http://localhost:3000`.

## Supabase setup
1. Create a Supabase project.
2. Open the SQL editor and run `supabase/schema.sql`.
3. Copy `.env.example` to `.env.local` and add your project URL and anon key.

The current forms only prepare text locally for copying. They do not save records, dispatch roadside services, send messages, authenticate users, or provide a live admin dashboard. The schema is a starting point only. Before real use, implement authentication, row-level security, consent, spam protection, provider verification, emergency handling, privacy/retention rules, and operational support.

## Important
This is a development starter, not a deployed or operational roadside assistance service. In an emergency, contact local emergency services.
