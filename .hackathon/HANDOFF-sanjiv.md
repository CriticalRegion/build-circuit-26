# ACTION NOW for @sanjiv (from @abhit-7, manager, 28 Nov 15:35). Replaces the older request below.

Order: finish features first, film the demo video LAST.

## 1. t19-dashboard: one app-like central dashboard, nicer and more intuitive
- Everything reachable from one screen, no page scrolling at 1280x720 (projector) and 1440x900.
- Layout: top bar (Aftershock, Unaccounted counter as hero, Quake, Reset demo); a slim nav or tabs
  (Overview, Households, Reunion, Calls, Audit) that swaps ONE side panel; map and register stay visible.
- `Start live call` always visible in one click. Show the next action clearly (what to press now).
- Only a panel may scroll, inside itself.
- Better colours: calm, one accent, safe / injured / trapped readable on a projector (colour + shape + word).
- Update `.hackathon/DESIGN.md` first, then apply. Phone pages (/h, /r) keep working; no new dependencies.
- Reuse the existing components and keep every button label and behaviour in `DEMO.md`.
- Check at 1280x720: quake, live call, approve, withdraw, reunion confirm, reset. `npm run check && npm run smoke && npm test`.
- PUSH BY 15:50 (Lovable import starts then). If it is not working by 15:50, do not push it: the current UI ships.

## 2. Unfinished features
- Verify a voice relative call end to end (`/?agent` -> Relative call -> Confirm match), only if the dashboard is done.
- Captions (t15) only if ahead. Cut items stay cut.

## 3. Demo video LAST
- Film after the final push, 16:00 to 16:15, on the final UI. Recording is not a code change.

---

# Request for @sanjiv (and Sanjiv's agent), from @abhit-7, 28 Nov 13:45

Finishes `t14-warden`, which blocks `t15-video-e2e`. Abhi's account is refused when setting Supabase secrets.

## Done already
- Abhi's voice is cloned with their consent and set on the agent; name and voice id are in `src/config.ts`.
- Abhi's photo is uploaded to the `briefings` bucket (metadata stripped).
- `record_status`, `record_needs`, `record_ack`, `render_briefing` are deployed; `ELEVENLABS_API_KEY` and `VEED_API_KEY` are set.

## To do (project `dqxuiyfmwyjhmnajjyrc`)
1. Set two secrets, in the dashboard (Edge Functions -> Secrets) or with `npx supabase secrets set`:
   - `WARDEN_VOICE_ID` = the `WARDEN_VOICE_ID` default in `src/config.ts`
   - `WARDEN_PHOTO_URL` = the link in @abhit-7's "URGENT t14" team note (`.hackathon/state/LOG.md`). Keep that link out of git.
2. Check with @ntizzy so only one of you does this: approve `h003`, then confirm its `briefings` row gets `audio_url`, then `video_url`, and plays on `/h/h003`. It spends VEED credit. If `status` is `failed`, check the `render_briefing` logs. Press `Reset demo` afterwards.
3. Tell @abhit-7 the result with `hk note`, so `t14-warden` can be marked done.

## Rules
- No keys or passwords in files, commits or notes.
- The photo and cloned voice are for this demo only. Delete both after the event.
