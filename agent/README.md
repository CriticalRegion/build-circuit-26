# Roll-call agent (t2-agent, t2b-spike) · owner @abhit-7

Files
- `prompt.md`: system prompt (warden persona, questions, guardrails). Uses dynamic variables `{{resident_id}} {{resident_name}} {{flat}} {{building_name}} {{warden_name}}`.
- `tools.json`: the two client tools, `record_status` and `record_needs` (blocking, so the agent waits for the save).
- `setup.mjs`: creates the tools and the agent through the ElevenLabs API, turns on the overrides the browser needs (language, first message, voice), and can clone the warden's voice.
- Browser: `src/lib/agent/RollCall.tsx` (`RollCallProvider`, `useRollCall`), `languages.ts` (opening line per language), `AgentDevPanel.tsx` (spike/test panel).
- Backend: `supabase/functions/record_status`, `supabase/functions/record_needs` (insert rows; record_needs also sets `households.pets` when a pet is mentioned and `has_transport=false` on a transport need, so the live call changes the placement).

## Spike in 6 steps
1. `ELEVENLABS_API_KEY=sk_... node agent/setup.mjs --warden "<teammate's first name>"`
   - Warden voice (consented teammate, 30 s+ clean speech): add `--voice-sample warden.m4a`.
   - Change the prompt later without a new agent: `node agent/setup.mjs --update <agent_id>`.
2. `.env.local`: `VITE_ELEVENLABS_AGENT_ID=<agent id>`, `VITE_WARDEN_NAME=<name>`, optional `VITE_ELEVENLABS_WARDEN_VOICE_ID=<voice id>`, plus the Supabase URL and anon key.
3. Deploy the functions: `npx supabase functions deploy record_status record_needs --no-verify-jwt` (`--no-verify-jwt` is needed if the project's anon key is a new `sb_publishable_` key).
4. Wrap the app once: `<RollCallProvider><App /></RollCallProvider>`, and for the spike mount `<AgentDevPanel />`.
5. `npm run dev`, Start call, answer in the chosen language. Expect `record_status: safe` in the panel and a new row in `statuses`.
6. Map turns the flat green through realtime (UI side).

## Must test first (unverified)
- Bengali and Somali speech quality on the agent's TTS model; Turkish and Polish are the safer demo languages.
- The opening lines in `languages.ts` were not checked by native speakers.
- The cloned warden voice speaking other languages: accent and quality.
- Tool-call latency inside a live call (target under 1 s).
