# Ideas (from /hackathon:kickoff; /hackathon:pivot reads the runners-up)

Sources: the team's root IDEAS.md (shortlist and pending), one new combination (Amber Signal), web-checked for prior art, scored by the judge agent at about 11:45.

Assumed weights: live MVP 40, pain 30, growth 15, sponsor fit and VEED-judge appeal 15. Scores are out of 10.

## Scored shortlist

| # | Idea | Score | Live MVP / pain / growth / sponsor (each out of 5) | Verdict |
|---|---|---|---|---|
| 1 | Amber Signal | 8.9 | 4 / 5 / 4 / 5 | GO, minus the hotline |
| 2 | Your Own Voice | 8.6 | 4 / 5 / 3 / 5 | GO, the safest |
| 3 | Babel FM | 7.8 | 3 / 4 / 5 / 5 | GO only with a hard cut |
| 4 | Hunger Before Headlines | 5.2 | 2 / 3 / 4 / 2 | NO-GO |

### 1. Amber Signal: 8.9
**Pitch:** when someone goes missing, one 30-second plea from a parent becomes a lip-synced appeal in 10+ languages, in the parent's own voice, ready to share along migration routes.

**Pipeline:** ElevenLabs voice clone → translate and dub → VEED Fabric renders each language in parallel. 10 languages of 30 s cost about $24 at 480p.

- **Demo moment:** a parent records one plea, then a grid fills with the same parent pleading in 10 languages.
- **Biggest risk:** the emotional weight, and the Q&A question "who's the buyer?". Answer: charities (Missing People UK, NCMEC) and refugee family reunification.
- **Fake:** a teammate plays the parent of a clearly fictional child. Pre-render most languages and render 1-2 live. A static map of share routes.
- **Cut:** the sightings hotline. It overlaps the prior winners Sentinel and 911 Overflow, so add it only if there's time.

### 2. Your Own Voice: 8.6
**Pitch:** a vaccine against AI voice scams. You sit for 20 seconds, and 2 minutes later your own face and voice are begging your mum for money. Then the app sets up a family safe word.

- **Demo moment:** the VEED judge sees his own face saying "Mum, I need £500".
- **Biggest risk:** the render eating the 2-minute slot. Capture in the first 15 seconds, walk through the safe-word flow while it renders, then reveal it. Keep a teammate's video as a fallback.
- **Ethics:** an explicit consent screen, a watermark, auto-delete, and nothing ever sent outbound.
- **Growth (the weakest part):** B2B anti-fraud drills for banks and telcos.
- **Fake:** the "call" plays on screen and is never actually dialled.
- **Prior art:** safe-word education exists (ScamDrill, news coverage), but we found no live "clone yourself" inoculation.

### 3. Babel FM: 7.8
**Pitch:** an autonomous emergency broadcaster. A real USGS quake comes in, a bulletin is written for each language, and a VEED lip-synced anchor reads it on a wall of channels around a world map.

- **Demo moment:** a live quake fires and a new channel lights up in Tagalog.
- **Biggest risk:** too much to build, and 1-2 minute renders could leave the wall empty during the demo.
- **Fake:** pre-render most channels, replay a recorded quake if USGS is quiet, and cut the call-in agent.
- **Prior art:** multilingual text alerts exist (FCC WEA, NWS AI translation, BEACON, ReachWell), but not lip-synced anchors.

### 4. Hunger Before Headlines: 5.2 (NO-GO)
- VEED is bolted on rather than native.
- It's close to the hotline-plus-map prior winners.
- The calls would be visibly staged, and rainfall data is risky to get in time.

## Dropped in the originality check
- **The Switchboard, Famine Radio:** voice intake plus an incident map is close to Sentinel (global winner of the ElevenLabs Worldwide Hackathon) and 911 Overflow (Devpost).
- **Triage Chorus, A Doctor in Every Phone, Left-Behind Parent, The Mediator:** not scored. They're in the team's root IDEAS.md for /hackathon:pivot.

## Note from the judge
Amber Signal and Your Own Voice share about 80% of their core pipeline (clone → script → Fabric). Build that core first and the team can switch between them at 14:00 without losing work.

## Chosen
(none yet; reply with /hackathon:kickoff <number or name>)
