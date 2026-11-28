# Decisions (one line each, never re-argue)
12:00 @sanjiv Stack switched to Lovable (Vite+React+Supabase/Lovable Cloud, publish to *.lovable.app) instead of Next.js on Vercel. t0-scaffold now means: create the Lovable project, connect Git (Lovable creates a NEW repo), clone it, run /hackathon:setup there. See PLAN.md.
12:08 @sanjiv Build in build-circuit-26 with Vite+React+Tailwind+shadcn and our own Supabase; deploy only at the end by ZIP import into Lovable (trial import at 14:30). t0-scaffold (Next.js/Vercel) is OBSOLETE, do not claim it; use t0-vite.
