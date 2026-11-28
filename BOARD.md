| id | owner | status | deps | ref |
|---|---|---|---|---|
| t0-scaffold | @abhit-7 | done | - | obsolete (replaced by t0-vite) |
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
| t10-map-polish | @ntizzy | done | - | src/components/RosterMap.tsx:1 |
| t11-ui | @ntizzy | done | t10-map-polish | src/components/ReunionCard.tsx:1 |
| t11-agent | @abhit-7 | doing | - | files: agent/, src/lib/agent, supabase/functions/{record_family_message,find_person,confirm_reunion}; do: family message on roll call, relative call-in mode, matching, confirm (owner @abhit-7) |
| t10-ui-restyle | - | todo | - | (owner @ntizzy) whole-UI upgrade: dark calm operations console, one accent, safe/injured/trapped colours readable on a projector, large counter type, Unaccounted counter is the hero, no default grey shadcn cards, no emoji; follow .hackathon/rules/restyle.md + 'hk skill unslop'; update DESIGN.md first, then apply; pushed by 15:40 or cut |
| t14-audit-mock | - | todo | t10-ui-restyle | (owner @ntizzy, only if ahead) panel labelled FAKE: 'Day 3: did the aid arrive?' as the closing beat |
| t12-reunion-video | @sanjiv | doing | - | (owner @sanjiv) VEED render for a confirmed reunion (warden face, relative's language: '<name> is safe at <destination>. They asked me to tell you: <message>'), reuse t5 tts/veed functions, plus a pre-rendered backup |
| t16-demo-safety | - | todo | - | (owner @sanjiv, CRITICAL) record backup video of the full 2-minute demo by 15:35 and run /hackathon:demo-check; Lovable import/publish already started by @ntizzy (t16-ship-checks), finish it only if @ntizzy hands over |
| t15-captions | - | todo | t12-reunion-video | (owner @sanjiv, only if ahead) captions on briefing video |
