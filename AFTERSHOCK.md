# Aftershock: Roll Call extended into a disaster relief platform

STATUS: CHOSEN (core only), agreed 12:20 by @sanjiv. What we build is in `.hackathon/PLAN.md`: layers 1, 2, 3, 5 and 6, plus a thin layer 4 (allocation engine, fixture rooms, withdrawal by button, no provider agent). Layer 7 (reunion), layer 8 (audit), the provider agent and the stay-on-the-line agent are cut and come back only if we are ahead of schedule. Aftershock is Roll Call plus extra layers that all read and write the same records. Written 28 Nov 2026 by Claude for Abhi. Anything marked UNCHECKED has not been verified.

## One line
After a quake, voice agents account for everyone, find what each household needs, and place the displaced in safe accommodation. Each person then gets a personal video in a trusted warden's face and voice, telling them where to go.

## Pain point (one line for judges)
In the first 72 hours after a disaster nobody knows who is alive, who needs what, or where anyone can go, and the people who could tell them can't call thousands of people in a dozen languages.

## Why it is more than a wrapper
1. **Trusted voices.** Before a disaster, building wardens record 30 seconds and give consent. ElevenLabs clones the voice; VEED animates their photo. Residents hear and see someone they know, in their own language. A human warden speaks 1 or 2 languages; a block has 10.
2. **One record per person.** Roll Call status, needs, placement and video all hang off the same resident and household records.
3. **Two-sided matching.** One agent talks to households; another talks to accommodation providers. A real allocation engine reconciles them and re-plans when something changes (an idea merged from a teammate's "Haven" proposal).
4. **Personalised video at a scale no human can do.** One clinician or warden cannot record a video for each affected person. The system writes and renders a 10 to 15 second video per household from its own data.

## Layers (build order; each layer needs the one above it to work end to end)
| # | Layer | What it does | Status |
|---|---|---|---|
| 1 | Roll Call | Agents call every resident; per-building unaccounted counts; exact red flats; dispatch panel with human approval | CORE, already in PLAN.md |
| 2 | Trusted voices | Warden-cloned voice (consented) speaks to residents in their language | CORE (small: one cloned voice and one photo) |
| 3 | Needs capture | Same call records accessibility, pets, transport, medication, language; second colour layer on the map | CHEAP ADD |
| 4 | Haven engine | Provider agent, room inventory, allocation engine, re-plan, coordinator approval | NEW BUILD (biggest) |
| 5 | Personal arrival videos | Per-household VEED video: name, destination, transport, check-in | NEW BUILD (templated) |
| 6 | Block broadcast | Per-language VEED video for non-answering blocks | already in PLAN.md |
| 7 | Reunion | Relative calls in, matched to a record with both sides' consent | STRETCH or pitch only (it is on the Roll Call cut list) |
| 8 | Audit (Ground Truth) | Later calls check "did the aid arrive?" against a ledger | PITCH ONLY (mock screen, marked FAKE) |

## Architecture
```
 Wardens (consented voice + photo)
        |
 ElevenLabs Agents ---- tools ----> Supabase Edge Functions ----> Postgres + realtime
  - roll-call agent (warden voice)     status, needs, rooms,         residents, statuses,
  - provider agent (outbound)          placements, veed              needs, households,
        ^                                  |                         providers, rooms,
        |                                  v                         placements, briefings
 Judge / teammate calls (browser)    Allocation engine (Edge Function, SQL transactions)
                                           |
                                           v
                                   React + Leaflet UI (map, needs layer, placements,
                                   coordinator approval, briefing player)
                                           |
              ElevenLabs TTS (warden voice, household language) -> VEED Fabric (async) -> Storage
```

## Data model (extends the contracts in PLAN.md; proposed names)
Existing from PLAN.md: Building, Resident, Status.
- **Need** {id, residentId, kind: water|food|medicine|shelter|mobility|transport|other, detail, urgency: 1-3, at}
- **Household** {id, residentIds[], size, language, accessibility: none|wheelchair|limited_mobility, pets: 0|n, hasTransport: bool, medicalNotes?, displaced: bool}
- **Provider** {id, name, kind: hotel|shelter|temp_housing, lat, lng, languages[], phone, notes}
- **Room** {id, providerId, capacity, accessible: bool, petsOk: bool, pricePerNight, checkin: text, status: free|held|booked|withdrawn, heldBy?, holdExpiresAt?}
- **Placement** {id, householdId, roomId, status: proposed|approved|invalidated|superseded, transport: none|provider_pickup|volunteer_lift, approvedBy?, at}
- **Briefing** {id, placementId, householdId, language, script, audioUrl, videoUrl, status: queued|rendering|ready|failed, veedJobId, at}

## Agents (ElevenLabs Agents platform)
**Roll-call agent (warden voice).** Calls a resident in their language (auto-detect, switch mid-call). Asks: are you safe, who is with you, is anyone trapped or hurt, can you stay in your home, do you need anything (water, medicine, mobility help, pets, transport). Tools: `record_status`, `record_needs`. It never gives medical advice and never promises rescue; it says rescuers have been told. Every call opens with "This is an automated call on behalf of <warden>."
**Provider agent (outbound).** Calls a provider: how many rooms, accessible or not, pets, price, check-in. It reads each fact back ("one accessible room for tonight at 90 pounds, check-in at the front desk, correct?") before calling `update_room`. It can also record a withdrawal. In the demo the "provider" is a teammate taking a browser call.
**Optional "stay on the line" agent for trapped people.** Keeps the caller talking and collects headcount, injuries and air. UNBUILT; only if there is time.

## Allocation engine (the real engineering)
Hard constraints per household-room edge: room.capacity >= household.size; room.accessible if accessibility != none; room.petsOk if pets > 0; room.status = free. Transport: if no vehicle, the provider must offer pickup or the room must be within walking distance, otherwise a volunteer lift is needed. Soft cost: distance, price, keeping a household together. Method: order households by scarcity (most constrained first), then min-cost assignment over feasible edges (greedy plus swap is enough for 5 to 20 households).

**No double allocation.** `hold_room(room_id, household_id)` is one atomic statement: `update rooms set status='held', held_by=$1, hold_expires_at=now()+interval '10 minutes' where id=$2 and status='free' returning *`. Zero rows means someone else got it. Holds expire. Approval turns held into booked (simulated external booking, marked FAKE). Add a test with two concurrent holds on one room.

**Re-plan.** A trigger on `rooms` fires when status becomes `withdrawn` (a provider agent call, or a correction). It marks affected placements `invalidated`, re-runs the engine for those households only, keeps approved placements elsewhere fixed, and proposes new placements. The coordinator approves, which queues a new Briefing. A household correcting its needs triggers the same path.

## Personal arrival video pipeline
1. Placement approved. 2. A script is filled from an approved template with slots (name, destination, transport, check-in time, instructions). The model fills slots only; it never writes new medical or safety advice. A clinician or the warden pre-approves the template wording. 3. ElevenLabs TTS in the household's language using the warden's cloned voice. 4. VEED Fabric 1.0 (warden photo + audio), 480p, async: POST, get `job_id`, poll until done. 5. Store the video, update Briefing, push to the UI via realtime. 6. Delivery: link to the household's own number; on a shared screen show instructions only, no personal details. Audio-only fallback for people without a smartphone.
**Budget:** Fabric is $0.08/s at 480p, so a 15 s clip is about $1.20. Credits are $40 per person (DEENVOICE26), about 8 minutes each. Plan: pre-render most clips, render 1 or 2 live, keep a backup for each demo step. Renders take about a minute (benchmark about 63 s; untested for our clip lengths).

## Roles (proposed, matches PLAN.md owners; Sanjiv's agent to confirm)
- @ntizzy: UI (map, needs layer, placements, coordinator screen, briefing player).
- @abhit-7: agents and config (roll-call agent, provider agent, tools, webhooks).
- @sanjiv: simulation, VEED and TTS functions, migrations, contracts, allocation engine.
Allocation is the heaviest new piece and may need a second pair of hands.

## Demo (2 minutes)
1. Shoreditch block, all grey. Press "Quake: M6.8", counter reads "Unaccounted: 340".
2. Simulated calls stream in; dots go green, amber or red.
3. A judge takes a live call in any language; their flat updates and logs "needs wheelchair access".
4. Rescuers are dispatched to the red flats (human approval).
5. Displaced households appear. The provider agent confirms one accessible room with a teammate; placements appear on the map.
6. Coordinator approves; a personal video (warden's face, household's name and destination) arrives.
7. A provider withdraws a room. The affected household is flagged, a new placement is proposed and approved, and a new video is issued.
8. One line: "next, we audit whether the aid arrived."

## Real vs FAKE
Real: agents, voice, status and needs writes, map, allocation engine, holds, re-plan, coordinator screen, VEED videos (a few). FAKE: the quake trigger, 340 residents (fixture), 3 providers (simulated people), external booking and transport, most background calls (replayed transcripts), most video renders (pre-rendered), the audit screen.

## Safeguards (say these out loud in the pitch)
Voices are cloned only from pre-registered, consenting wardens. Every message is labelled as automated. Dispatch and placement need human approval. Video templates are pre-approved and carry no new advice. A video goes only to the household's own number. No real personal data.

## Risks and mitigations
- Too big. Build layers 1 to 3 first, then 4 with 5 households and 3 providers, then 5. If it slips, cut layer 7, then the live re-plan.
- Render time. Start renders as soon as a placement is approved; keep pre-rendered backups.
- Close to The Switchboard in Q&A. Answer: Roll Call calls everyone out and accounts for each person, and Haven carries each household through to a placement.
- Real accommodation inventory and booking are the hardest production dependency; we start with a small network of participating properties.
- Prior art for the merged whole is UNCHECKED. Earlier checks: phone surveys at scale exist (WFP mVAM), phone monitoring of aid delivery works (J-PAL), and family tracing by photo exists (ICRC Trace the Face).

## Room to grow (judging criterion 3)
Real phone numbers via Twilio, more cities and languages, integrations with insurer and council systems and booking partners, a coordinator console, reunion and audit as full layers. Buyer: insurers' accommodation assistance, relocation providers, local authorities (faster placement, less coordination work per household).

## Questions for review
1. Keep Haven in the build, or keep it as a pitch story only?
2. Who owns the allocation engine?
3. Is the warden's photo and voice from a teammate (consented) for the demo?
4. Which two videos are rendered live?
5. Does the Lovable trial import at 14:30 handle Edge Functions and realtime?
