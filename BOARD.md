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
| t18-resident-checkin | @abhit-7 | done | t2-agent | src/pages/r/ResidentPage.tsx:1 |
| t10-map-polish | @ntizzy | doing | - | files: src/components; do: clean building footprints on the map, thin outline, fill by state (grey unknown/green safe/amber injured/red trapped, DESIGN.md colours), per-building counter badge, subtle pulse on red, no overlapping labels; done: looks like a real ops console at demo zoom (owner @ntizzy) |
| t11-ui | - | todo | t10-map-polish | files: supabase/migrations, contracts/types.ts, src/components; do: migration family_messages{id,resident_id,contact_name,relationship,message,language,at} + reunions{id,resident_id,relative_name,relative_language,candidates jsonb,status pending/confirmed/declined,at}, both in realtime + anon read, types; note @abhit-7 when pushed; coordinator Reunion card: relative search, top candidate with match reasons + latest status, Confirm/Decline calling confirm_reunion {reunionId,decision: confirm/decline} (owner @ntizzy) |
| t11-agent | @abhit-7 | doing | - | files: agent/, src/lib/agent, supabase/functions/{record_family_message,find_person,confirm_reunion}; do: family message on roll call, relative call-in mode, matching, confirm (owner @abhit-7) |
