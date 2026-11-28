| id | owner | status | deps | ref |
|---|---|---|---|---|
| t0-scaffold | - | todo | - | files: (generated); do: npx create-next-app@latest roll-call --ts --tailwind --app --eslint --src-dir --use-npm (or at repo root), check + smoke scripts, deploy hello-world to Vercel; done: demo-check green |
| t0-contracts | @sanjiv | done | - | contracts/types.ts:1 |
| t1-design | @ntizzy | done | - | .hackathon/DESIGN.md:1 |
| t2-agent | @abhit-7 | doing | t0-contracts | files: agent/, src/app/api/agent; do: ElevenLabs multilingual roll-call agent (safe? who with you? anyone trapped?) + tool/webhook writing Status to /api/status; done: a browser call updates a resident's status (owner proposed @abhit-7) |
| t0-vite | @sanjiv | done | - | - |
| t3-lovable-trial | - | todo | t0-vite,t2-agent | do: ZIP repo (no node_modules/dist/.env) -> Lovable Import project -> Upload code -> Publish; note what the TanStack migration broke; done: slice works on *.lovable.app |
| t2b-spike | @abhit-7 | doing | t0-vite,t0-contracts | do: ONE live ElevenLabs agent call in the browser -> client tool record_status -> Edge Function -> Supabase -> a flat turns green on the map (realtime); done: works end to end locally by 13:15 (owner @abhit-7 + @sanjiv) |
| t4-haven | @sanjiv | done | t0-contracts | supabase/functions/_shared/allocate.ts:1 |
| t5-briefings | - | todo | t0-contracts | files: supabase/functions/tts, supabase/functions/veed; do: template script -> ElevenLabs TTS in warden voice + household language -> VEED Fabric 480p async poll -> Storage -> Briefing row; pre-render backups, one live render on approval; done: video plays in UI (owner @sanjiv) |
| t6-console | @ntizzy | doing | t1-design | files: src/pages, src/components; do: console shell + Register strip (340 squares) + greyscale Leaflet map + Quake button + counter per DESIGN.md; done: map and register turn from fixtures/realtime (owner @ntizzy) |
| t7-placements | - | todo | t6-console | files: src/pages, src/components; do: exceptions queue, placement detail (5-step track, reasons, approve, withdraw) wired to allocate/approve/withdraw_room functions; done: withdraw re-plans in UI (owner @ntizzy) |
| t8-briefing-page | - | todo | t6-console | files: src/pages/h; do: household page /h/:id: instructions beside video, plan version + updated time, I'm on my way; done: page reads latest plan (owner @ntizzy) |
