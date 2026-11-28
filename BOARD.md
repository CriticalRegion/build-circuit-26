| id | owner | status | deps | ref |
|---|---|---|---|---|
| t0-scaffold | - | todo | - | files: (generated); do: npx create-next-app@latest roll-call --ts --tailwind --app --eslint --src-dir --use-npm (or at repo root), check + smoke scripts, deploy hello-world to Vercel; done: demo-check green |
| t0-contracts | @sanjiv | done | - | contracts/types.ts:1 |
| t1-design | @ntizzy | done | - | .hackathon/DESIGN.md:1 |
| t2-agent | @abhit-7 | done | t0-contracts | agent/setup.mjs:1 |
| t0-vite | @sanjiv | done | - | - |
| t3-lovable-trial | @ntizzy | done | t0-vite,t2-agent | https://archive-to-launchpad-13.lovable.app |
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
| t14-warden | @abhit-7 | done | - | supabase/functions/render_briefing/index.ts:1 |
| t15-video-e2e | @ntizzy | done | t14-warden | docs/backup-briefings.md:1 |
| t16-ship-checks | - | todo | - | do: /hackathon:security-scan after the last push (~15:45), then final npm run lovable-zip + Lovable import + Publish by 16:15; done: scan clean, lovable.app URL live (owner @ntizzy) |
| t17-unslop | @ntizzy | done | - | docs/design/after-console-idle-1280.png:1 |
| t18-resident-checkin | @abhit-7 | doing | t2-agent | files: src/pages/r/*, router entry only; do: resident-facing mobile page /r/:residentId for people who can't take the call (no smartphone app, big buttons, works at 390px). 1) language picker (same list as the agent), all copy in that language; 2) three big choices: I'm safe / I'm hurt / I'm trapped or someone is (+ how many), writing a Status via the record_status Edge Function with source 'agent' and note 'self check-in'; 3) quick needs chips (wheelchair, medicine, pets, transport, water) via record_needs; 4) when a placement exists, link to /h/:householdId. Use DESIGN.md tokens and existing components, no theme changes; the console map must update live as with a call. Show it on the phone in the demo as an alternative to the live call. done by 15:15: works live on Supabase for r007, screenshots at 390px, DEMO.md gets one line (owner @abhit-7; @ntizzy reviews for design) |
