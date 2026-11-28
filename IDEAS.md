# Ideas

Status key: SHORTLIST = team likes it. PENDING = waiting for the team's verdict. REJECTED = team said no (reason noted).

Every idea must fit 5 hours of build time, a 2-minute live demo, and use ElevenLabs and VEED natively. VEED jobs are async, so face video is generated clips, not live.

## SHORTLIST

### Roll Call (CHOSEN by @sanjiv, building with @abhit-7)
After an earthquake or building collapse, rescuers don't know who was inside. Every minute spent digging in the wrong place costs lives.
- An alert fires for a damaged area. ElevenLabs agents call every registered resident of the affected blocks in their own language: "Are you safe? Who was with you? Is anyone trapped?"
- Each building on a big live map shows its count of people unaccounted for. Relatives calling in about someone missing are matched to the same records.
- VEED: a lip-synced instruction per block, in its languages, for people who don't pick up ("if you're safe, say safe").
- Demo: a city block goes from "unaccounted: 340" to 6 red flats, and rescuers are sent to exactly those 6. Judges take live calls as residents.
- Prior art: satellite damage mapping (Microsoft HASTE) and rubble sensors exist; we found no voice roll call. Differs from The Switchboard and Sentinel because it calls out and accounts for every person.
- Real: agents, the roll-call logic, the map, the VEED videos. Simulated: the residents and the quake.
- Risk: close to The Switchboard in Q&A. Answer: accountability for every person, not triage of whoever calls in.

### The Switchboard
When a disaster hits, thousands call at once and emergency lines collapse.
- Hundreds of ElevenLabs realtime voice agents answer in each caller's own language.
- Each call becomes a structured incident: location, need, people involved.
- Live map clusters incidents in real time; a language heatmap shows hidden pockets of need.
- VEED generates a lip-synced safety briefing per cluster in the right language (async, lands in minutes).
- Demo: judges play callers in different languages and watch the map fill.
- Real: voice agents and clustering. Scripted: the callers.
- Risk: big build, needs 3+ people in parallel.

### Famine Radio
Aid agencies know where hunger is, but people in need often can't read, have no smartphone and speak a local dialect. A basic phone line is all they have.
- A person calls and speaks; an ElevenLabs realtime agent in their language checks the household (food, water, sick children) and logs structured data.
- Live hunger map fills in call by call, pulsing where a village's reports tip into crisis: early warning built from voices.
- VEED generates a short lip-synced local-language video per crisis cluster (where distribution is, how to make water safe). Async, lands in minutes.
- Limit: dialect coverage. Demo uses supported languages and simulated map data.

### Triage Chorus
One nurse, 400 chronic patients, nobody checking on them. Missed doses kill.
- Agents call every patient daily in their language, listen for slurred speech, cough, breathlessness, confusion, and escalate the worst 5 to the nurse.
- Wall of 400 waveforms turning amber or red; the nurse's queue re-sorts live.
- Limit: a triage prioritiser, not a validated diagnostic. Scripted patients, no real health data.

### Babel FM: an autonomous emergency broadcaster (shortlisted)
Warnings in the wrong language don't reach people. Hundreds of millions have no smartphone but have a radio or a basic phone.
- A wall of live "channels", each a newsreader in a different language reading a bulletin generated from a real live feed (e.g. USGS earthquakes) minutes ago. World map in the centre.
- ElevenLabs writes and speaks each bulletin in each language; the same agent takes callers' questions live (the Switchboard), e.g. a judge asks in Arabic "is my village safe?".
- VEED: Fabric turns each language's anchor portrait into a lip-synced video (async, lands about 2 minutes after the event). Demo shows the pipeline running unattended.
- Real: data feed, scripts, voices, videos. Scripted: fill-in callers.
- Risk: biggest build, 3+ people in parallel from minute one. About 2-3 USD per 30 s video at 480p.

### Hunger Before Headlines (shortlisted)
Find famine weeks before it is officially declared.
- Combine phone calls from villages with public rainfall or crop data. Where calls say "we ate once yesterday" and rainfall failed, the map turns red before any official report exists.
- ElevenLabs realtime agents take calls in the caller's language and score each household.
- VEED: each red zone gets a lip-synced briefing video in that region's language with the actual numbers, for local leaders and aid workers.
- Risk: not sure a free rainfall feed is reachable in time. If not, that layer is simulated and we tell the judges.

### The Last Mile Evacuation (shortlisted)
Voice as the coordination layer when floods or fires hit. People die because they cannot leave: no car, can't walk, language, no trust.
- A town of about 2,000 dots on a big screen. An alert fires; agents phone every resident in their own language ("do you have a car? can anyone in your house not walk?"). Red dots are people who are stranded.
- The system then phones neighbours with spare seats ("Mrs Okafor at no. 14 needs a lift, you pass her street") and red dots turn green as matches are made. Counter: stranded 214 -> 0.
- ElevenLabs: thousands of individual conversations plus the matching calls.
- VEED: lip-synced street-by-street briefing from a local councillor's face for people who don't answer the phone (async).
- Real data: possibly a real flood-warning feed such as the UK Environment Agency open API (access not confirmed). Residents are simulated.
- Risk: the matching engine is the real build.

### Ground Truth: an aid audit built from beneficiaries' own voices (shortlisted)
Nobody can check whether aid actually reached the people it was meant for.
- ElevenLabs agents phone a sample of recipients in their own language and ask what they received, how much, and whether anything was demanded.
- The system compares those answers with the agency's delivery ledger and flags villages where the two disagree. Map: green where they match, red where they do not.
- VEED: each flagged village gets an anonymised testimonial video (synthetic face, converted voice) so donors see a human account without exposing a source who could face retaliation.
- Prior art (checked): phone-based monitoring of aid delivery is proven (J-PAL Telangana study: 7.8% fewer farmers missing their transfers) and WFP mVAM and Sarvam's voice-AI programme already do phone surveys at scale. Novelty must be the AI agents plus anonymised evidence video, not the calling.
- Real: calls, ledger comparison, flagging. Scripted: the recipients (teammates) and the ledger (synthetic).
- Risk: the anonymisation will be judged hard; unchecked whether an AI-agent version already exists.

## PENDING (newest, awaiting verdict)

### Aftershock: Roll Call extended into a disaster relief platform (PROPOSAL, for @sanjiv's agent to review)
Full spec: `AFTERSHOCK.md`. Roll Call stays chosen and unchanged; this adds layers on the same records.
- Roll Call finds who is unaccounted for; the same call captures needs (accessibility, pets, transport, medicine).
- Haven (from a teammate's proposal): a provider agent calls hotels and shelters, a real allocation engine places displaced households with no double-booking and re-plans when a room is withdrawn, and a coordinator approves.
- Trusted voices: pre-consented wardens, cloned by ElevenLabs, speak to residents in their language.
- VEED: a personal arrival video per household (warden's face, their name, destination, check-in), plus per-language block videos.
- Reunion and the Ground Truth audit are stretch or pitch-only.
- Risk: big. Build layers in order; cut reunion first, then the live re-plan.

### 1. Your Own Voice: a vaccine against AI voice scams (recommended by Claude)
Voice-clone scams are rising and people only believe the danger when it is their own voice.
- A judge sits for 20 seconds. Two minutes later a video of their own face and voice tells their mum to wire money urgently. Then the app sets up a family safe-word.
- ElevenLabs: instant voice clone from 20 seconds of audio. VEED: Fabric animates the selfie to that audio.
- Only a consenting volunteer is ever cloned.
- Risk: VEED render time. Start rendering as they sit down; keep a pre-rendered backup.

### 2. A Doctor in Every Phone
Health messages only work from someone the community trusts. A health worker records 30 seconds once; her face and voice become a realtime agent that answers villagers' questions in their language. VEED makes per-village lip-synced videos (async).
- Risk: safe-use rules. She must approve answer templates, so the demo is a scoped set of questions.

### 3. Left-Behind Parent
A migrant parent's cloned voice and animated face reads to the child each night and answers questions in the parent's voice. Most emotional, least engineering. Risk: may feel too soft.

### 4. The Mediator
Two sides of a conflict each hear the other in their own language and the speaker's own voice. VEED lip-synced faces arrive about 30 seconds late. Risk: translation tools exist; has to win on voice identity.

### 5. The Missing Appeal
A family's plea for a missing person becomes a lip-synced video in 15 languages, each in the mother's voice, to share along migration routes. Narrow build, strong impact, single-moment demo.

## REJECTED
- **Veil** (anonymous but verifiable testimony): not ambitious enough and not enough force for good.
- **Rosetta Ledger** (voice-recorded land claims): not liked.
- **Sign-language emergency relay:** too similar to Veil and too weak; recognition is mostly fake in a day.
- **The Honeypot** (AI grandparents waste scammers' time), **Letters from 2100**, **The Living Wall:** not ambitious or good enough.
- **The Crowd, The Round Table, The Live Editor:** not ambitious or force-for-good enough.
