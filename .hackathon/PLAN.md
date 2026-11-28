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
- One-line pitch: Aftershock. After a quake, voice agents account for every resident and get every displaced family to a safe bed, told by a voice they trust. (Roll Call core + needs + thin Haven + personal videos; full spec in AFTERSHOCK.md.)
- Demo path (5 beats in 2 minutes; one live call only):
  1. A Shoreditch block, all grey. Press "Quake: M6.8": a rumble (ElevenLabs SFX), damaged buildings flash, and the counter reads "Unaccounted: 340".
  2. The roll call runs. Simulated calls (labelled as simulated) stream in and dots turn green, amber or red; red flats feed a dispatch panel with human approval.
  3. A judge takes the live call in Bengali, Turkish or Polish, in the warden's cloned voice. Their flat updates, and a need is logged ("needs wheelchair access").
  4. Displaced households appear. The engine places the judge's household in an accessible room, the coordinator approves, and their personal arrival video starts rendering live (the warden's face, their name and destination).
  5. A "provider withdraws room" button fires. The affected household is flagged, re-planned and re-approved, and a new briefing is queued. Close with: "next, we audit whether the aid arrived."
- Stack: built in this repo (build-circuit-26) with Vite + React + TypeScript + Tailwind + shadcn/ui, kept close to Lovable's native stack. Supabase (our own free project) provides Postgres + realtime for statuses and Edge Functions for the status write, the ElevenLabs webhook and VEED, with API keys in Supabase secrets. Leaflet with OSM tiles for the map. ElevenLabs Agents: browser calls via @elevenlabs/react, with a client tool or webhook writing Status. VEED Fabric called from an Edge Function and polled until done. Deploy at the end: ZIP this repo (no node_modules, dist or .env), then Lovable -> Import project -> Upload code -> Publish to *.lovable.app. Lovable rebuilds the app on TanStack Start and moves the database to its own backend, so do a TRIAL import at M2 (14:30).
- Scaffold command (official starter/generator): npm create vite@latest . -- --template react-ts, then Tailwind (npm i tailwindcss @tailwindcss/vite) and npx shadcn@latest init, at the repo root. Run supabase init for supabase/functions.
- Mocked, not integrated (FAKE:): the quake trigger; 340 residents, 3 providers and their rooms (fixtures); most background calls (replayed transcripts, labelled as simulated); external booking and transport; the room withdrawal (a button, not a provider call); all briefing videos except the judge household's live render (pre-rendered). Real: the roll-call agent in the warden's consented cloned voice, status and needs writes, the map, the allocation engine, atomic holds, re-plan, coordinator approval, VEED Fabric renders.
- Owners (directory -> @name), proposed, so Abhi can swap: src/pages + src/components (map, needs layer, placements, coordinator screen, briefing player) -> @ntizzy; agent config + supabase/functions/agent-* (roll-call agent, warden voice, client tools) -> @abhit-7; src/lib/sim + supabase/migrations + supabase/functions/{allocate,veed,tts} + contracts/ -> @sanjiv. Everyone edits through git, in their own directories.
- UI owner (only they change the theme; runs /hackathon:design): @ntizzy (proposed)
- Contracts (shared ids, schemas, API shapes -> contracts/): Building {id, name, lat, lng, polygon, languages[], damaged}; Resident {id, buildingId, householdId, flat, name, language, phone}; Status {residentId, state: unknown|safe|injured|trapped|unreachable, withPeople[], trappedCount, note, source: agent|sim|relative, at}; Need {id, residentId, kind: water|food|medicine|shelter|mobility|transport|other, detail, urgency: 1-3, at}; Household {id, residentIds[], size, language, accessibility: none|wheelchair|limited_mobility, pets, hasTransport, displaced}; Provider {id, name, kind: hotel|shelter|temp_housing, lat, lng} (fixture only); Room {id, providerId, capacity, accessible, petsOk, checkin, status: free|held|booked|withdrawn, heldBy, holdExpiresAt}; Placement {id, householdId, roomId, status: proposed|approved|invalidated|superseded, transport: none|provider_pickup|volunteer_lift, approvedBy, at}; Briefing {id, placementId, householdId, language, script, audioUrl, videoUrl, status: queued|rendering|ready|failed, veedJobId, at}. Writes: the agent client tools record_status and record_needs call Edge Functions (shortcut: anyone with the page can call them, which is fine for the demo). Room holds are one atomic UPDATE ... WHERE status='free' RETURNING. Reads: the UI subscribes to the tables with Supabase realtime. One fixture per demo beat.
- Design: .hackathon/DESIGN.md (locked before any screen is built)
- Dev command / local URL: npm run dev -> http://localhost:5173 (Vite); supabase functions serve for the Edge Functions
- Live URL: https://<project>.lovable.app (trial import 14:00, final import and Publish by 16:15)
- Milestones (clock time): [ ] M1 scaffold + contracts + migrations pushed 12:45  [ ] M2 SPIKE: one live agent call -> client tool -> a flat turns green on the map 13:15  [ ] trial Lovable import 14:00  [ ] M3 needs + allocation + approve + re-plan 14:45  [ ] M4 warden voice + VEED briefings (one live render) + backup demo video recorded 15:15  [ ] polish 15:15-16:00, freeze 16:00, final Lovable import + Publish 16:15, submit 16:30.

## Cut list (not building)
- Provider agent / second live call (rooms come from a fixture; withdrawal is a button)
- Reunion (relative call-in matching): pitch line only
- Ground Truth aid audit: pitch line only
- "Stay on the line" agent for trapped people
- Real outbound phone calls via Twilio (room to grow)
- Real resident data or authentication; more than one city block
- Add back in this order only if ahead of schedule: provider agent call, reunion
