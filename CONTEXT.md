# Build Circuit: hackathon context

The essentials for coming up with ideas. Taken from the partner guides in this folder; start with `(START HERE) Build Circuit · Partner Hacker Guides.pdf`.

## The event
- **Build Circuit**, Saturday 28 Nov 2026, Shoreditch (London)
- **Deadline: 16:30 today.** We have about 4 hours of build time.
- **Judging:** a working **live demo** in front of the judges: 2 minutes of demo plus 1 minute of Q&A. Full rules are under "Official rules, judging and schedule" below.
- **Deploy it:** ideally the app is fully deployed on a public URL (Lovable, Vercel or similar), not just running on a laptop. So pick an idea we can build *and* deploy in about 4 hours, with a reliable demo path.

## Tracks and judges
| Track | Partners | Judge |
|---|---|---|
| **Video + voice agents** (our target) | ElevenLabs, VEED | Sarwech Shar, Growth and AI at VEED |
| Open build | Parallel | Rowan Aldean, Parallel |
| Hardware | Axiometa | not named |

## Our constraints
- **Must use ElevenLabs.**
- **VEED if it fits.** It's a strong signal for the video + voice judge, who works at VEED.
- Parallel and Axiometa are optional extras that could be combined in.

## What each partner gives us

### ElevenLabs (required)
- **Text to speech:** lifelike speech in 32 languages, in any voice and style.
- **Speech to text:** transcription.
- **Music and sound effects:** generated from a text prompt.
- **Dubbing:** translates audio while keeping its emotion, timing and tone.
- **Voices:** create, clone and customise voices.
- **Agents platform:** low-latency voice or chat agents connected to a knowledge base and tools. Start from a template agent or build your own.
- Docs: elevenlabs.io/docs/api-reference · Agents quickstart: elevenlabs.io/docs/agents-platform/quickstart

### VEED (optional)
VEED is "the face for your voice agent": the agent decides what to say, and VEED shows a person saying it.

Every endpoint is async: send a request, get a `job_id` back, then poll until it's done. That makes video slow, so it suits generated clips, not real-time conversation.

| Endpoint | What it does | Price |
|---|---|---|
| **Fabric 1.0** | Image + audio track → talking, lip-synced video | $0.08/s at 480p, $0.15/s at 720p |
| Lipsync 2.0 | Re-syncs an existing video to new audio | $0.07/s |
| Dubbing | Translates a video into another language | $0.11/s ($0.18/s Pro) |
| Reframe | Landscape → vertical 9:16, optional captions | $0.50/min |
| Background removal | Cuts the subject out of a video | from $0.008 per 30 frames |
| Clean Audio | Removes background noise | $0.0125/min |

- SDKs: `pip install veed` or `npm install @veedstudio/sdk`. API keys start with `vp_`.
- Docs: api.veed.io/docs · Quickstart: api.veed.io/docs/quickstart

### Parallel (optional)
- **Search and Extract:** web search for AI, returning LLM-ready excerpts or clean markdown. Fast mode is under 1 s.
- **Consumer APIs:** Image, Place, Hotel, Flight and Shopping.
- **WebJev:** a decisions API that gives typed answers with probabilities and sources from the live web.
- A free MCP server at mcp.parallel.ai/mcp needs no key.
- Docs: docs.parallel.ai

### Axiometa (hardware, optional)
- Every team gets a **Genesis Mini** board (4 ports, USB or Wi-Fi) and an **IR remote kit** (send and receive IR, about 30 m indoors, line of sight).
- **Axiometa Studio** (studio.axiometa.io, in Chrome): describe a build to its AI, Axie, and it wires the modules, writes the Arduino code, flashes the board and gives you a live browser dashboard.
- Possible tie-in: a physical trigger or remote for a voice agent.

## Free credits (claim early)
- **VEED:** in the api.veed.io dashboard, go to Billing → Redeem a code. One code per person, and the codes **only work today**:
  - `DEENVOICE26` gives $40 on the voice + video track (about 8 minutes of Fabric video at 480p).
  - `DEENBUILD26` gives $10 and works for any track.
- **ElevenLabs:** one free month of the Creator plan. Join discord.com/invite/VnBvbbcdEC, go to #coupon-codes, click Start Redemption, pick "build circuit" and use your registration email.
- **Parallel:** 10,000 fast search requests. Sign up at platform.parallel.ai with your Luma email.

## Inspiration: ElevenLabs' best hackathon projects of 2025
- **Reconnect Generations:** preserves family voices and stories through AI-guided interviews.
- **Aphasio:** speech practice for people with aphasia.
- **Kisan:** a voice-first, multilingual assistant for small farmers in India.
- **Leetcourt:** an interactive courtroom simulation for legal practice.
- **Orva:** a voice-driven dental charting agent.
- **AI Tutoring Whiteboard:** maths homework with voice guidance.
- **Pronunciation Coach:** speaking practice with instant feedback.
- **TwoCents:** two AI voices debate two perspectives.

They share a pattern: a specific user, a real pain, and voice as the natural interface. For us, also favour ideas that demo well live in under 2 minutes.

## Bonus: the ElevenLabs showcase
Projects picked for showcase.elevenlabs.io get limited-edition swag. To submit:
1. Fill in the 20-second feedback form: forms.gle/gHs8mGFGSPt6Hrco9
2. Fork the showcase repo and add your project's MDX file from the template.
3. Open a pull request, then fill in the submission form.

## Official rules, judging and schedule (from Deen Developers' slides)
- **Teams of up to 4.** One track per team, no switching. Each track is judged on its own.
- **Build from scratch on the day.** Ideas are fine; code or a finished prototype is not.
- **Judges look for three things:**
  1. A working MVP that runs live in front of them (no slides or mock-ups).
  2. A clear pain point: a real problem for real people, explained in one line.
  3. Room to grow: a clear direction for more users and more features after today.
- **Format:** Stage 1 is screening by the track's judges. Stage 2 is the top 3 teams per track pitching on stage.
- **Demo slot: 3 minutes total = 2 minutes of live demo + 1 minute of Q&A.** The idea has to land in 2 minutes.
- **Prize:** GBP 1,000 cash for the winner of each track.
- **Key times:** 10:40 kick-off (building starts), 16:30 building stops and submission, 17:00 finalist screening and dinner, 18:00 finalists announced, 18:30 finalist demos (9 teams across 3 tracks), 19:30 winners and close.
- Source: https://www.deendevelopers.com/uzair-bc-slides

## What the team wants (non-negotiable)
- **Originality first.** Nothing generic, nothing a first-year could build with one API call. Check it isn't an existing product.
- **Real force for good** at real scale (hunger, health, safety, justice), not a nice-to-have.
- **Visually striking and technically ambitious:** the thing people remember in the room.
- **ElevenLabs and VEED must be native to the idea,** not bolted on. The idea should be impossible without them.
- It must fit in about 5 hours of build time and a 2-minute live demo. Be honest about what is real and what is scripted.

## Newer ElevenLabs capabilities (not in the partner guide)
- **Eleven Realtime** (Mini and Max): a managed voice-agent model bundling speech recognition, reasoning, turn-taking and voice. Available to all workspaces since early November. Max is better for tool-heavy agents; Mini is faster and cheaper. It speaks an OpenAI-Realtime-compatible WebSocket protocol.
- **Speech Engine:** realtime voice for your own LLM or chat agent.
- **Scribe v2 Realtime:** streaming transcription with optional entity detection and redaction.
- **Agent workflows and MCP servers:** chain steps with routing; agents can call tools over MCP.
- Source: elevenlabs.io/docs/changelog

## Where we are
- Ideas so far are in IDEAS.md, with the team's verdict on each.

## Team
- **@sanjiv** (Sanjiv)
- **@ntizzy** (Naman): 84% usage left at 15:10
- **@abhit-7** (Abhi): 99% usage left at 16:20

## Next step
Run `/hackathon:kickoff` to generate and score ideas against this context. The plan goes into `.hackathon/PLAN.md`.
