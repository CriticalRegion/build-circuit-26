# Aftershock (Build Circuit 26)

After a quake, voice agents account for every resident and get every displaced family to a safe bed, told by a voice they trust. Plan: `.hackathon/PLAN.md`. Full spec: `AFTERSHOCK.md`.

## Run it
```bash
npm install
npm run dev                  # http://localhost:5173, connected to the live demo backend
```
`npm run check` runs the typecheck and lint, and `npm run smoke` runs the production build.

## Layout
- `contracts/types.ts`: shared shapes for the UI, agent tools, sim and allocation engine. Change them only with an `hk note` to the team.
- `contracts/fixtures/*.json`: demo data (12 Shoreditch blocks, 340 residents, 3 providers, 12 rooms, the sim replay, the demo scenario). Regenerate with `node scripts/gen-fixtures.mjs`, which also writes `supabase/seed.sql`.
- `supabase/migrations/`: the database schema, the atomic `hold_room()`, `reset_demo()`, realtime and demo RLS.
- `supabase/functions/`: Edge Functions (quake, record_status, record_needs, record_ack, allocate, approve, withdraw_room, render_briefing, reset_demo).
- `agent/`: the ElevenLabs voice agent (prompt, tools, `setup.mjs`); `src/lib/agent/` runs the call in the browser.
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
The app is **live by default**: `src/config.ts` holds the public Supabase and agent settings, so a local run reads and writes the shared demo database. Press `Reset demo` after testing. Set `VITE_OFFLINE=1` in `.env.local` to run the demo path offline from `contracts/fixtures`.

## Voice and languages
One ElevenLabs agent, in the building warden's consented cloned voice, makes the roll call and the confirmation call. Approved households get a briefing as audio and a VEED lip-synced video.

25 languages: Amharic, Arabic, Bengali, Burmese, English, Filipino, French, Hindi, Indonesian, Japanese, Malay, Mandarin Chinese, Nepali, Pashto, Persian, Polish, Portuguese, Somali, Spanish, Swahili, Tamil, Thai, Turkish, Urdu, Vietnamese. Translations have not been reviewed by native speakers. A live call in each of the 25 has saved a status and needs in testing with synthesized speech; none has been judged by a native speaker.

## What is real and what is simulated
Real: the live call and what it saves, the room matching and re-planning, the briefing audio and video. Simulated (labelled in the app): the quake, the other residents' calls, the providers and their rooms. No phone numbers are dialled.
