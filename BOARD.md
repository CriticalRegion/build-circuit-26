| id | owner | status | deps | ref |
|---|---|---|---|---|
| t0-scaffold | - | todo | - | files: (generated); do: npx create-next-app@latest roll-call --ts --tailwind --app --eslint --src-dir --use-npm (or at repo root), check + smoke scripts, deploy hello-world to Vercel; done: demo-check green |
| t0-contracts | - | todo | - | files: contracts/; do: Building/Resident/Status types + /api/status and /api/state shapes + fixtures (12 Shoreditch buildings, 340 residents, statuses per demo step); done: committed and pushed before anyone builds against them |
| t1-design | - | todo | - | do: /hackathon:design (UI owner @ntizzy); done: .hackathon/DESIGN.md LOCKED |
| t2-agent | - | todo | t0-contracts | files: agent/, src/app/api/agent; do: ElevenLabs multilingual roll-call agent (safe? who with you? anyone trapped?) + tool/webhook writing Status to /api/status; done: a browser call updates a resident's status (owner proposed @abhit-7) |
| t0-vite | - | todo | - | files: (generated: package.json, src/, vite.config.ts, supabase/); do: npm create vite@latest . -- --template react-ts + Tailwind + shadcn init + supabase init at repo root, check + smoke scripts; done: npm run dev shows hello page, demo-check green |
| t3-lovable-trial | - | todo | t0-vite,t2-agent | do: ZIP repo (no node_modules/dist/.env) -> Lovable Import project -> Upload code -> Publish; note what the TanStack migration broke; done: slice works on *.lovable.app |
| t2b-spike | - | todo | t0-vite,t0-contracts | do: ONE live ElevenLabs agent call in the browser -> client tool record_status -> Edge Function -> Supabase -> a flat turns green on the map (realtime); done: works end to end locally by 13:15 (owner @abhit-7 + @sanjiv) |
