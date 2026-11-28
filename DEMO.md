# Demo run of show (2 minutes) and fallbacks

Setup: open the console on the projector at 1280x720, the household page on a phone (`/h/h003`). Press **Reset demo** first. Mic permission granted. Tab with `?lang=pl` ready if the judge speaks Polish (or tr, bn).

1. **Quake** (0:00). Press `Quake: M6.8`. Say: "340 residents, all unaccounted for." Damaged buildings flash and hatch red.
2. **Roll call** (0:15). Squares turn green, amber, red. Point at the `Simulated` tags: "most of these calls are replays, labelled as such." Trapped households appear in Needs you; press `Send rescue team` on one.
3. **Live call** (0:40, about 28 s with short answers). Judge lines that work: "Yes, I'm safe. My partner is with me." then "I use a wheelchair and have no transport." Do not mention a pet: wheelchair plus pet leaves no replacement room after the withdrawal. Pick the judge's language, press `Start live call`. The judge answers. Their square (outlined) turns and "Need logged: ..." appears.
4. **Placement** (1:05). Approve AFTER the live call, in the SAME browser tab (the briefing then uses the language of the call, for example Polish): the call can change what fits (for example a pickup is added) and re-plans a placement that is still proposed. Displaced households appear. Open the judge's household: read Must have and Why not the others. `Approve placement`. Briefing renders. Open the phone page.
5. **Withdrawal** (1:30). After the withdrawal the new placement is only proposed: press `Approve placement` again (queues another render, about 47 s). Press `Provider withdraws room`. Plan version goes up, the household gets a new room, the page shows "Your place has changed". The confirmation call adds about 45 s, so keep `Call to confirm they can get there` for Q&A, not the 2-minute run.
- **No call possible?** Open `/r/r007` on the phone: the resident picks a language, taps safe, hurt or trapped and any needs, and the console updates live. Use it instead of beat 3, or show it in Q&A.

6. Close (1:50): "Next, we audit whether the aid arrived." Open `/audit` (labelled Preview: arrivals are simulated): it lists every household, how far its placement got, and who has not confirmed.

## If something fails
| Fails | Do this |
|---|---|
| Live call does not connect | Say so, skip beat 3. The simulated roll call still fills the map. Do not claim a live call. |
| Briefing video does not render | The page still shows the written instructions beside the video. Say "the render failed; the text briefing is already sent." |
| Supabase unreachable | Add `VITE_OFFLINE=1` to `.env.local` and restart `npm run dev`: the offline mode runs the whole path from fixtures. (The live URL and key now have defaults in `src/config.ts`, so removing env vars no longer switches it off.) |
| Page stuck mid-demo | Press `Reset demo` and start over from beat 1. |

## Backups
10 pre-rendered briefings are listed in `docs/backup-briefings.md` (files stay in Storage after Reset demo; Reset only deletes the rows). If a live render fails, play the household's file from that list.

## Optional beat: Reunion (about 40 s, only if the 2 minutes went well)
In the **Reunion** card (right panel) type the judge's name in "Person they are looking for" and a relative's name, press Search. A pending match appears with the resident's last status and why it matched. Press **Confirm match**: the card says what you may tell the relative ("... is safe.") and starts a video for them in the relative's language (about 55 s, then a Play link). Do not run this beat if the resident's last status is not Safe: the card will tell you not to share details.

## Before going on stage
- The console is dark. Check it on the real projector first. If it looks washed out, remove the word `ops-dark` from `src/App.tsx` (the console is then light again) and push.
- Click **Reset demo** once, then **Quake**: it is the cleanest start.
- Phone pages: `/h/h003` (briefing), `/r/r007` (resident check-in), `/audit` (closing screen).
