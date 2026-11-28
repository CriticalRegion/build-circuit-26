# Aftershock: pitch

## Tagline (10 words)
After the quake, every resident counted, every family safely housed.

## 60-second pitch
When a quake hits a block, the coordinator has two problems at once: who is still unaccounted for, and where the families who cannot go home will sleep tonight. Today that is phone calls, spreadsheets and a language barrier.

Aftershock does both. A voice agent calls residents in their own language, in the voice of their building warden, and asks three things: are you safe, who is with you, is anyone trapped. Each answer turns a square on a live register of every resident, and anyone trapped goes to a coordinator queue for a human decision.

Then the families who cannot stay. An allocation engine matches all of them to rooms together, so the one step-free room is not given to a household that has other options. It shows why a room fits and why the others did not. The coordinator approves, the room is locked so two households cannot take it, and the family gets a personal video from their warden with the address and how they get there.

Watch this: a room is withdrawn. The affected household is flagged, re-planned into another room that still meets their needs, and told again. The old instruction stops being valid.

Why now: voice agents now speak the languages of a block, and lip-synced video renders in about a minute.

## Devpost description (under 250 words)
**Aftershock** gets every resident of a quake-hit block accounted for, and every displaced family into a bed that fits them.

**Roll call.** An ElevenLabs voice agent calls residents in their own language, in their building warden's voice. It records safe, injured or trapped, who is with them and what they need. Each answer lands on a live register of all 340 residents and on a map. Anyone trapped goes to a coordinator queue; a person approves every rescue dispatch. Residents who cannot take a call can tap a check-in page in 25 languages instead.

**Placement.** An allocation engine places displaced households together: hard needs first (capacity, step-free access, pets, transport), scarce rooms protected, then nearest. Each proposal shows what it must have, what it prefers and why the alternatives lost. Approval books the room with an atomic hold, so two households cannot take the last one.

**Re-plan.** When a provider withdraws a room, only the affected households are re-planned and the old instruction stops being valid.

**Briefing.** After approval the family gets a page with the address, check-in steps and transport as text beside a lip-synced video of their warden (ElevenLabs speech, VEED Fabric), plus an acknowledgement call. A preview audit screen shows who has and has not confirmed.

**Built with** ElevenLabs Agents, speech and sound effects, VEED Fabric, Supabase (Postgres, realtime, Edge Functions), React, Vite, Leaflet.

**Simulated for the demo:** the quake trigger, the 340 residents, three providers and their rooms, most background calls (labelled), the room withdrawal button, and the audit screen's arrivals. UI translations are machine-written and not yet checked by native speakers. External booking and transport are not integrated.

## Before you present, confirm these are true
- [ ] Live call works (needs agent id, `record_status` deployed). If not, do not say "live call".
- [ ] A real VEED render finished (needs `render_briefing` deployed plus both API keys as Supabase secrets). If not, say "pre-rendered".
- [ ] The warden's voice is a consented clone (`WARDEN_VOICE_ID`). If it is the stock voice, drop "in the voice of their warden".
- [x] Live URL opens: https://archive-to-launchpad-13.lovable.app (runs on Lovable's own database; the video render and the live agent are only on the team's Supabase app, so demo those from the repo app)

## Judge Q&A (answers that stay inside what is true)
**Is this real or a mock?** The matching, room holds, re-planning, realtime map and household page are real code running on a live database. The 340 residents, three providers, the quake trigger, most background calls and the withdrawal button are simulated, and the calls are labelled `Simulated` on screen.

**Does the voice agent really call people?** It runs in the coordinator's browser and talks to one resident, the judge, in their language. It does not dial phone numbers: there is no telephony in this build. Phone calls are the next step.

**What stops two families getting the same room?** The room is held with a single atomic database update, and approving twice returns the same result. That covers rooms inside Aftershock. A real provider would also have to confirm against its own booking system, which is not integrated.

**Who decides?** A person. The agent proposes and records; the coordinator approves every rescue dispatch and every placement.

**What if the AI gets a need wrong?** Missing or unclear needs (for example access) are shown as unconfirmed rather than guessed, and the written briefing is always available beside the video. Scripts come from approved templates with slots filled in; the model does not write new safety advice.

**Why would someone pay?** First customer to test: housing associations or estate operators who run temporary relocations. Pilot measures: coordinator time per placement, unresolved needs, failed placements, time to tell a household about a change. These are hypotheses for a pilot, not results.

**What would you build next?** Real outbound calls, provider confirmations, and an audit of whether the aid arrived.

**Is the warden's voice cloned without consent?** The warden recorded a sample and agreed to the clone for this demo, and every call states that it is automated. (Confirm this is true before saying it; see the checklist above.)
