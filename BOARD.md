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
| t5-briefings | @ntizzy | done | t0-contracts | supabase/functions/render_briefing/index.ts:1 |
| t6-console | @ntizzy | done | t1-design | src/App.tsx:1 |
| t7-placements | @ntizzy | done | t6-console | src/lib/placements.ts:1 |
| t8-briefing-page | @ntizzy | done | t6-console | src/pages/h/BriefingPage.tsx:1 |
| t2c-ack | @abhit-7 | doing | t2-agent | files: agent/, src/lib/agent, supabase/functions/record_ack, supabase/migrations (new file); do: acknowledgement call mode, record_ack tool + Edge Function, placements.acknowledged_at + ack_note, useRollCall().startAck; done: a call on an approved placement writes the acknowledgement |
| t9-pitch | @ntizzy | doing | - | do: tagline, 2-minute pitch script, judge Q&A, submission text, README (use /hackathon:pitch); done: PITCH.md and README pushed (owner @ntizzy) |
| t10-projector-polish | - | todo | - | files: src/components, src/pages; do: check console at 1280x720 and household page at 390px against DESIGN.md, fix overflow, reduced-motion; done: screenshots match DESIGN.md (owner @ntizzy) |
| t11-demo-backup | - | todo | - | do: scripted 2-minute demo run, a fallback if live calls fail (offline mode steps), recorded walkthrough notes; done: DEMO.md checklist pushed (owner @ntizzy) |
