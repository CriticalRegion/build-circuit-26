# Plan (event section by /hackathon:setup, plan by /hackathon:kickoff)
## Event
- Name / dates: Build Circuit, Sat 28 Nov 2026, Shoreditch (London)
- Deadline (local): 16:30, Sat 28 Nov 2026
- Brief / theme: partner tracks: Open build (Parallel), Video + voice agents (VEED, ElevenLabs), Hardware (Axiometa Genesis Mini + IR remote kit). We are targeting Video + voice agents.
- Sponsor or required tech: MUST use ElevenLabs (TTS, STT, music, SFX, dubbing, voices, Agents platform). Maybe VEED (Fabric 1.0 photo+audio -> lipsynced talking video, async job_id + poll, $0.08/s at 480p; Lipsync, Dubbing, Reframe, Clean Audio). Optional: Parallel (Search/Extract/WebJev; free MCP at mcp.parallel.ai/mcp).
- Judging criteria (weights): live demo to the judges (weights unknown). Judges: Sarwech Shar (VEED, video + voice agents track), Rowan Aldean (Parallel, Open track).
- Submission requirements (video, repo, live URL, pitch length): live demo; ideally fully deployed to a public URL (Lovable or Vercel). Optional: ElevenLabs showcase (fork showcase repo, add MDX, PR + form) for swag.
- Team (handle: skills, usage-window start): @sanjiv: skills unknown, window unknown; @ntizzy (Naman): skills unknown, 84% left at 15:10; @abhit-7 (Abhi): skills unknown, 99% left at 16:20
- Links (Devpost, Discord, docs): ElevenLabs Discord discord.com/invite/VnBvbbcdEC (Creator plan coupon in #coupon-codes), docs elevenlabs.io/docs/api-reference, agents elevenlabs.io/docs/agents-platform/quickstart; VEED api.veed.io/docs (codes DEENVOICE26 $40 voice track / DEENBUILD26 $10, today only); Parallel docs.parallel.ai, Discord discord.com/invite/parallelwebsystems; Axiometa studio.axiometa.io. Local guides: the PDFs/docx in the repo root.

## Plan
- One-line pitch: Roll Call. After a quake, AI voice agents call every resident in their own language, so rescuers know exactly who is still unaccounted for, building by building.
- Demo path (3-5 steps a judge will see):
  1. A live map of a real Shoreditch block: 12 buildings, 340 residents, all grey. Press "Quake: M6.8"; damaged buildings flash and the counter reads "Unaccounted: 340".
  2. The roll call starts. Simulated calls stream in and dots turn green (safe), amber (injured) or red (trapped), with per-building counters falling in real time.
  3. A judge takes a live call as a resident, in any language. The agent asks if they're safe, who was with them and whether anyone is trapped. Their answers update their flat on the map instantly.
  4. A VEED lip-synced instruction video plays for a block that isn't answering, in that block's main language.
  5. End state: "Unaccounted: 6", with 6 red flats highlighted and a "dispatch rescuers" panel listing the exact flats and who is inside.
- Stack: built in this repo (build-circuit-26) with Vite + React + TypeScript + Tailwind + shadcn/ui, kept close to Lovable's native stack. Supabase (our own free project) provides Postgres + realtime for statuses and Edge Functions for the status write, the ElevenLabs webhook and VEED, with API keys in Supabase secrets. Leaflet with OSM tiles for the map. ElevenLabs Agents: browser calls via @elevenlabs/react, with a client tool or webhook writing Status. VEED Fabric called from an Edge Function and polled until done. Deploy at the end: ZIP this repo (no node_modules, dist or .env), then Lovable -> Import project -> Upload code -> Publish to *.lovable.app. Lovable rebuilds the app on TanStack Start and moves the database to its own backend, so do a TRIAL import at M2 (14:30).
- Scaffold command (official starter/generator): npm create vite@latest . -- --template react-ts, then Tailwind (npm i tailwindcss @tailwindcss/vite) and npx shadcn@latest init, at the repo root. Run supabase init for supabase/functions.
- Mocked, not integrated (FAKE:): the quake trigger (a button, optionally seeded from a real USGS event); the residents (a synthetic fixture); the background calls (pre-generated transcripts replayed as status events). Real phone calls via Twilio are a stretch goal; the browser call is the demo. The VEED videos for most blocks are pre-rendered, with one rendered live.
- Owners (directory -> @name), proposed, so Abhi can swap: src/pages + src/components (map UI) -> @ntizzy; supabase/functions/agent-* + agent config (ElevenLabs) -> @abhit-7; src/lib/sim + supabase/functions/veed + supabase/migrations + contracts/ -> @sanjiv. Everyone edits through git, in their own directories.
- UI owner (only they change the theme; runs /hackathon:design): @ntizzy (proposed)
- Contracts (shared ids, schemas, API shapes -> contracts/): Building {id, name, lat, lng, polygon, languages[], damaged}; Resident {id, buildingId, flat, name, language, phone}; Status {residentId, state: unknown|safe|injured|trapped|unreachable, withPeople[], trappedCount, note, source: agent|sim|relative, at}. Writes: Edge Function status (POST a Status, checked against a shared secret header the agent tool sends). Reads: the map subscribes to the statuses table with Supabase realtime (no state endpoint). One fixture per demo step.
- Design: .hackathon/DESIGN.md (locked before any screen is built)
- Dev command / local URL: npm run dev -> http://localhost:5173 (Vite); supabase functions serve for the Edge Functions
- Live URL: https://<project>.lovable.app (trial import at 14:30, final import and Publish by 16:15)
- Milestones (clock time): [ ] M1 skeleton running locally + contracts pushed 13:00  [ ] M2 vertical slice (one live browser call turns a flat green on the map) + TRIAL Lovable import 14:30  [ ] M3 polish and VEED 15:15  [ ] M4 final Lovable import + Publish + demo recorded 16:15. Freeze at 16:00, submit 16:30.

## Cut list (not building)
- Real outbound phone calls (stretch only)
- Relative call-in matching (only if there is time after M2)
- Real resident data or authentication
- More than one city block
