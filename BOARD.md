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
| t16-ship-checks | @ntizzy | done | - | https://arrival-story-studio.lovable.app |
| t17-unslop | @ntizzy | done | - | docs/design/after-console-idle-1280.png:1 |
| t18-resident-checkin | @abhit-7 | done | t2-agent | src/pages/r/ResidentPage.tsx:1 |
| t10-map-polish | @ntizzy | done | - | src/components/RosterMap.tsx:1 |
| t11-ui | @ntizzy | done | t10-map-polish | src/components/ReunionCard.tsx:1 |
| t11-agent | @abhit-7 | doing | - | files: agent/, src/lib/agent, supabase/functions/{record_family_message,find_person,confirm_reunion}; do: family message on roll call, relative call-in mode, matching, confirm (owner @abhit-7) |
| t10-ui-restyle | @ntizzy | done | - | src/index.css:1 |
| t14-audit-mock | @ntizzy | done | t10-ui-restyle | src/pages/audit/AuditPage.tsx:1 |
| t12-reunion-video | @sanjiv | done | - | supabase/functions/confirm_reunion/index.ts:1 |
| t16-demo-safety | - | todo | - | (owner @sanjiv, CRITICAL) record backup video of the full 2-minute demo by 15:35 and run /hackathon:demo-check; Lovable import/publish already started by @ntizzy (t16-ship-checks), finish it only if @ntizzy hands over |
| t15-captions | - | todo | t12-reunion-video | (owner @sanjiv, only if ahead) captions on briefing video |
| t19-dashboard | @sanjiv | done | - | src/components/Rail.tsx:1 |
| t20-finish | @ntizzy | doing | - | (owner @ntizzy) finish before filming: (1) src/pages/h/BriefingPage.tsx header 'Aftershock, Hackney Council' -> 'Aftershock' by 15:45; (2) PITCH.md Q&A line 43: a second approval returns an error, not the same result; line 47: unrecorded needs just don't appear; (3) DEMO.md step 5: withdraw room FIRST, then approve; (4) voice relative call end to end (/?agent Relative call -> Confirm match -> reunion video), report pass/fail, reset after; (5) final Lovable import after @sanjiv's dashboard push or at 15:50; (6) submission text ready by 16:15 |
| t21-all-crises | @sanjiv | doing | - | (owner @ntizzy console + @sanjiv /r,/h) URGENT, push by 16:00 or abandon: make the app read as all-emergency relief, earthquake = one scenario. English visible text only; do NOT touch the agent, translations, button labels, behaviour or fixtures. git pull first, check + smoke before push. |
