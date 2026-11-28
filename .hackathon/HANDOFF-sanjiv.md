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
