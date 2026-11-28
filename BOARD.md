| id | owner | status | deps | ref |
|---|---|---|---|---|
| t0-scaffold | - | todo | - | files: (generated); do: npx create-next-app@latest roll-call --ts --tailwind --app --eslint --src-dir --use-npm (or at repo root), check + smoke scripts, deploy hello-world to Vercel; done: demo-check green |
| t0-contracts | @sanjiv | done | - | contracts/types.ts:1 |
| t1-design | @ntizzy | done | - | .hackathon/DESIGN.md:1 |
| t2-agent | @abhit-7 | done | t0-contracts | agent/setup.mjs:1 |
| t0-vite | @sanjiv | done | - | - |
| t3-lovable-trial | @ntizzy | doing | t0-vite,t2-agent | do: ZIP repo (no node_modules/dist/.env) -> Lovable Import project -> Upload code -> Publish; note what the TanStack migration broke; done: slice works on *.lovable.app |
| t2b-spike | @abhit-7 | done | t0-vite,t0-contracts | src/lib/agent/RollCall.tsx:1 |
| t4-haven | @sanjiv | done | t0-contracts | supabase/functions/_shared/allocate.ts:1 |
| t5-briefings | @ntizzy | done | t0-contracts | supabase/functions/render_briefing/index.ts:1 |
| t6-console | @ntizzy | done | t1-design | src/App.tsx:1 |
| t7-placements | @ntizzy | done | t6-console | src/lib/placements.ts:1 |
| t8-briefing-page | @ntizzy | done | t6-console | src/pages/h/BriefingPage.tsx:1 |
| t2c-ack | @abhit-7 | done | t2-agent | src/lib/agent/RollCall.tsx:1 |
| t9-pitch | @ntizzy | done | - | PITCH.md:1 |
| t10-projector-polish | @ntizzy | done | - | src/components/PlacementPanel.tsx:1 |
| t11-demo-backup | @ntizzy | done | - | DEMO.md:1 |
| t12-script-langs | @sanjiv | done | - | supabase/functions/_shared/script.ts:1 |
| t13-sfx | @sanjiv | done | - | public/sfx/quake.mp3 |
| t14-warden | @abhit-7 | doing | - | do: @abhit-7 is the warden. Record 30 s+ clean speech (agent/demo-call.md script) + 1 front-facing photo with consent; clone with node agent/setup.mjs --voice-sample <file>; upload photo to the briefings bucket (e.g. warden/abhi.jpg); set Supabase secrets WARDEN_VOICE_ID + WARDEN_PHOTO_URL (npm run secrets via supabase/.env); put the voice id + agent id in src/config.ts; done: a briefing renders with Abhi's face and voice (owner @abhit-7) |
| t15-video-e2e | - | todo | t14-warden | do: approve h003 live and confirm render_briefing produces audio_url then video_url (VEED Fabric 480p) in the briefings row and plays on /h/h003; then pre-render backup briefings for all 10 displaced households (~3 min video, ~12 USD); done: 10 ready briefings + one timed live render (owner @ntizzy) |
| t16-ship-checks | - | todo | - | do: /hackathon:security-scan after the last push (~15:45), then final npm run lovable-zip + Lovable import + Publish by 16:15; done: scan clean, lovable.app URL live (owner @ntizzy) |
| t17-unslop | @ntizzy | doing | - | do: /hackathon:design unslop on the console (/) and the household page (/h/h003), inside the locked DESIGN.md tokens. Sanjiv's feedback: 'the UI isn't great, make it more refined'. Fix spacing rhythm and alignment, type hierarchy (one clear headline number, quieter labels), consistent component sizes, empty-state copy, and the map + building grid so they read as one system; check 1280x720 projector + 390px phone with screenshots before/after; done: before/after screenshots in the commit, demo path still green (owner @ntizzy, PRIORITY: before t15) |
