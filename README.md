# Aftershock (Build Circuit 26)

After a quake, voice agents account for every resident and get every displaced family to a safe bed, told by a voice they trust. Plan: `.hackathon/PLAN.md`. Full spec: `AFTERSHOCK.md`.

## Run it
```bash
npm install
cp .env.example .env.local   # fill in the Supabase URL and anon key, plus the ElevenLabs agent id
npm run dev                  # http://localhost:5173
```
`npm run check` runs the typecheck and lint, and `npm run smoke` runs the production build.

## Layout
- `contracts/types.ts`: shared shapes for the UI, agent tools, sim and allocation engine. Change them only with an `hk note` to the team.
- `contracts/fixtures/*.json`: demo data (12 Shoreditch blocks, 340 residents, 3 providers, 12 rooms, the sim replay, the demo scenario). Regenerate with `node scripts/gen-fixtures.mjs`, which also writes `supabase/seed.sql`.
- `supabase/migrations/`: the database schema, the atomic `hold_room()`, `reset_demo()`, realtime and demo RLS.
- `supabase/functions/`: Edge Functions (record_status, record_needs, allocate, approve, withdraw_room, tts, veed).
- `src/`: the React app (Vite, Tailwind, shadcn/ui, Leaflet).

## Database
Create a free Supabase project, then:
```bash
npx supabase link --project-ref <ref>
npx supabase db push
psql "<connection string>" -f supabase/seed.sql
```
Server-side keys (`ELEVENLABS_API_KEY`, `VEED_API_KEY`) go in Supabase secrets, never in git.

## Pitch and demo
`PITCH.md` has the tagline, 60-second pitch and Devpost text. `DEMO.md` has the 2-minute run of show and what to do when a live piece fails.

## Modes
Without `VITE_SUPABASE_*` the app runs the whole demo path offline from `contracts/fixtures`. With them it reads and writes the live Supabase project through realtime and the Edge Functions.
