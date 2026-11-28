# Roll-call agent (t2-agent, t2b-spike) · owner @abhit-7

Files
- `prompt.md`: system prompt (warden persona, questions, guardrails). Uses dynamic variables `{{resident_id}} {{resident_name}} {{flat}} {{building_name}} {{warden_name}}`.
- `tools.json`: the client tools `record_status`, `record_needs`, `record_ack` and `record_family_message` (non-blocking: the browser answers "Saved." at once and saves in the background, so the agent never pauses), plus the blocking `find_person`.
- `setup.mjs`: creates the tools and the agent through the ElevenLabs API, turns on the overrides the browser needs (language, first message, voice), and can clone the warden's voice.
- Browser: `src/lib/agent/RollCall.tsx` (`RollCallProvider`, `useRollCall`), `languages.ts` (opening line per language), `AgentDevPanel.tsx` (spike/test panel).
- Backend: `supabase/functions/record_status`, `supabase/functions/record_needs` (insert rows; record_needs also sets `households.pets` when a pet is mentioned and `has_transport=false` on a transport need, so the live call changes the placement).

Warden recording script and rehearsal lines: `demo-call.md`.

## Reunion (t11)
- Roll call: after needs, a safe resident is asked who to tell; `record_family_message` saves it to `family_messages`.
- Relative call: `useRollCall().startRelative(language)` (or "Relative call" in `/?agent`). The agent calls `find_person`, which writes a pending `reunions` row and returns only found / not found.
- `confirm_reunion {reunionId, decision}` decides it once; the sentence for the relative exists only when the resident is `safe`. No coordinator login yet.
- Deploy: `npx supabase functions deploy record_family_message find_person confirm_reunion --no-verify-jwt` after the `20261128145500_reunion.sql` migration.

## Spike in 6 steps
1. `ELEVENLABS_API_KEY=sk_... node agent/setup.mjs --warden "<teammate's first name>"`
   - Warden voice (consented teammate, 30 s+ clean speech): add `--voice-sample warden.m4a`.
   - Change the prompt later without a new agent: `node agent/setup.mjs --update <agent_id>`.
2. `.env.local`: `VITE_ELEVENLABS_AGENT_ID=<agent id>`, `VITE_WARDEN_NAME=<name>`, optional `VITE_ELEVENLABS_WARDEN_VOICE_ID=<voice id>`, plus the Supabase URL and anon key.
3. Deploy the functions: `npx supabase db push && npx supabase functions deploy record_status record_needs record_ack --no-verify-jwt` (`--no-verify-jwt` is needed if the project's anon key is a new `sb_publishable_` key).
4. Already wired: `main.tsx` wraps the app in `RollCallProvider`; open `/?agent` for the test panel. The console's live call card also starts the judge's call, in the resident's fixture language; the test panel can pick another.
5. `npm run dev`, Start call, answer in the chosen language. Expect `record_status: safe` in the panel and a new row in `statuses`.
6. A call started from the live call card turns the flat green (no Supabase needed); realtime comes later (UI side). The test panel alone does not update the map.

## Acknowledgement call
After approval, `useRollCall().startAck(household, placement, room)` calls the household's first resident with the same agent in `ack` mode. It reads destination, transport and check-in, asks "Can you tell me where you're going and whether you can get there?", then calls `record_ack` (`supabase/functions/record_ack`: sets `placements.acknowledged_at` / `ack_note`, approved placements only). Needs the `20261128123400_placement_ack.sql` migration.

## Must test first (unverified)
- Bengali and Somali speech quality on the agent's TTS model; Turkish and Polish are the safer demo languages.
- The opening lines in `languages.ts` were not checked by native speakers.
- The cloned warden voice speaking other languages: accent and quality.
- Tool-call latency inside a live call (target under 1 s).
