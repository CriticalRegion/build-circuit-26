# Judging: 3 minutes STRICT, questions included. Aim: 2:15 demo, 45 s questions.

Rubric: depth 30 · problem and impact 20 · originality 20 · works live 15 · track craft 15.

## Script (one presenter talks, one drives)
| Time | Do | Say |
|---|---|---|
| 0:00 | Console, reset beforehand | "After a quake, a coordinator has to know who is missing and where families sleep tonight, across many languages. Today: phone calls and spreadsheets." |
| 0:15 | `Quake: M6.8` | "340 residents, all unaccounted for. Most of these calls are simulated, and labelled." |
| 0:30 | `Start live call` in the judge's language | "This is a real voice agent, in our warden's cloned voice, with their consent." Judge: "Yes, I'm safe." then "I use a wheelchair and have no transport." then "No, nobody." |
| 1:10 | Open judge's household | HARDEST PART: "Speech became constraints. The engine re-planned this room: step-free, pickup added, and shows why others lost. Rooms are held atomically in the database." |
| 1:30 | `Approve placement`, show phone page and a PRE-RENDERED warden video | "A fresh video takes about 50 seconds, so this one was rendered earlier." |
| 1:50 | `Provider withdraws room` | "Only the affected household is re-planned, and the old instruction stops being valid." |
| 2:05 | Reunion card or `/r/r007` (only if rehearsed) | "Families can search for relatives; a human confirms before anything is shared. No smartphone call? Tap-to-report in your language." |
| 2:15 | Stop | "Next: real phone numbers, and auditing whether aid arrived." Invite questions. |

## Opening framing (say it first)
"Aftershock is emergency relief for any crisis. Today's scenario is an earthquake. Floods, tsunamis and conflict need their own scripts, safety advice and stronger privacy: that is next, not built."

## Depth (30): what to name if asked
1. Live voice agent writing structured data through tools; the app, not the model, supplies IDs. About 1 s reply delay (one measured test).
2. Allocation engine: hard constraints, scarce rooms first, swaps, atomic hold, partial re-plan; a need heard on the call changes the placement.
3. Async video pipeline: script -> ElevenLabs speech (voice model chosen per language, checked by transcribing it back) -> VEED lip-sync -> storage, live updates to every screen.
4. Fuzzy-name reunion matching with human confirmation.

## Originality (20), one line
"Alert tools broadcast. Aftershock holds a conversation, turns it into who gets which room, and closes the loop with a face the family trusts."

## Be upfront (works live, 15)
Simulated: quake, residents, providers, rooms, most calls, withdrawal. No phone dialling or booking integration. Translations not native-checked; language tests used synthesized speech. Demo-grade security, fake data. /audit is a preview.

## Before judges arrive
Local app (NOT the Lovable site), `Reset demo`, mic allowed, headset, `?lang=` set if needed, phone page open, backup video and a pre-rendered clip open in tabs, laptop charged, phone hotspot ready.
If the call fails: type answers into the call card; if that fails, say so and play the backup video.
