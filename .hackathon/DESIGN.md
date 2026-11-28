# Aftershock design

Status: LOCKED 12:26
UI owner: @ntizzy
Revisions: 15:28 console goes dark (see below)

## Who and the job

- **User:** the borough emergency coordinator, standing at a laptop or a wall screen in a rest centre an hour after a quake, with 340 people unaccounted for and a phone that will not stop. Second user: a displaced resident reading their briefing link on a cheap phone, possibly not in English.
- **The moment:** the first 72 hours. The coordinator needs to know who is not yet accounted for, who needs a rescue team now, and which family still has no bed tonight. Every decision that sends people or rooms is theirs; the system proposes, they approve.
- **What a judge must see first (10 seconds, from the back of the room, on a projector):** one block of Shoreditch, every resident drawn as a grey square in a strip across the top, and the words "Unaccounted 340". As calls land, the squares and the map dots turn green, amber or red. That is the whole product in one glance: every person is a square, and the job is to colour all of them.

## Screens

Three screens, in demo-path order. Screen 1 and 2 are the same console; the right rail changes what it shows. Desktop first at 1440x900, and it must still read at 1280x720 (most projectors). The console stacks below 1024px; the briefing page is mobile first at 390px.

### Screen 1: Console, roll call (beats 1, 2, 3)

Job: account for every resident and send rescue teams only where a human approves.

```
+----------------------------------------------------------------------------------------------+
| Aftershock   Arnold Circus block, Shoreditch                              [ Quake: M6.8 ]    |
+----------------------------------------------------------------------------------------------+
| Unaccounted        | ■■■■■■■■■■■■■■ ■■■■■■■■■■■■ ■■■■■■■■■■■■■■■■ ■■■■■■■■ ... (340 squares)  |
| 340                | Arnold     Benthal      Cookham          Delafield   ...  (12 buildings)  |
| of 340 residents   | ● Safe 0   ▲ Injured 0   ◆ Trapped 0   ○ No answer 0   ■ Not reached 340  |
+--------------------+-------------------------------------------------------------------------+
|                                                            | Needs you  3                    |
|                                                            |---------------------------------|
|                                                            | ◆ Trapped: 2 people             |
|           MAP  (Leaflet, OSM tiles in greyscale)           |   Flat 3A, Cookham House        |
|           12 building outlines, one dot per flat           |   Simulated call, 12:43         |
|           damaged buildings: red hatched outline           |   [ Send rescue team ] Not now  |
|                                                            |---------------------------------|
|                                                            | ◆ Trapped: 1 person  ...        |
|                                                            |---------------------------------|
|                                                            | Live call                       |
|  legend bottom-left:                                       | Emma Hughes, Flat 1C, Cookham   |
|  ● safe ▲ injured ◆ trapped ○ no answer ■ not reached      | Speaking Polish, warden's voice |
|                                                            | "needs wheelchair access" logged|
|                                                            | [ Start live call ]             |
|                                                            |---------------------------------|
|                                                            | Calls  (newest first, 6 rows)   |
|                                                            | 12:43 Flat 2D Arnold  Safe  Simulated |
+------------------------------------------------------------+---------------------------------+
   map ~65% width                                                rail 440px fixed
```

- **Primary action:** before the quake `Quake: M6.8` (the only filled button on screen). After it fires the button is replaced by plain text `M6.8 at 12:41, 4 buildings damaged` and the rail's primary becomes `Send rescue team` on the top queue item. Live call card: `Start live call`, then `End call`.
- **Real copy:**
  - Header: `Aftershock` (wordmark, text only) and `Arnold Circus block, Shoreditch`.
  - Counter: `Unaccounted` / `340` / `of 340 residents`. Counts down as statuses arrive; trapped and injured stay counted as accounted (we know where they are) but feed the queue.
  - Register legend: `Safe`, `Injured`, `Trapped`, `No answer`, `Not reached`, each with its count.
  - Queue item (dispatch): `Trapped: 2 people` / `Flat 3A, Cookham House` / `Simulated call, 12:43` / `Send rescue team` and `Not now`. After approval: `Rescue team sent 12:44, approved by you`.
  - Calls feed row: `12:43  Flat 2D, Arnold House  Safe  Simulated`. Every replayed row carries the word `Simulated`; the live call row carries `Live`.
  - Live call card while ringing: `Calling Emma Hughes, Flat 1C, Cookham House`. Connected: `Live call with Emma Hughes`, `Speaking Polish in {wardenName}'s voice. This call says it is automated.` Logged need appears as a line: `Need logged: needs wheelchair access, 12:46`.
- **Empty:** before the quake the map and register are all `Not reached` grey, the queue reads `Nothing needs you yet. Start the roll call with Quake: M6.8.` After the roll call, an empty queue reads `Nothing needs you. 0 people waiting for a decision.`
- **Loading:** fixtures and realtime connecting: the register draws 340 grey squares immediately (from fixtures), and a single muted line under the header reads `Connecting to live updates`. Live call connecting: `Connecting the call` on the card, button disabled.
- **Error:** realtime down: a full-width ink bar under the header `Live updates stopped at 12:47. Statuses on screen may be out of date.` with `Reconnect`. Live call failed: `The call did not connect. Check the microphone, then Start live call again.` Status write failed: the row shows `Not saved` in trapped red with `Retry`.

### Screen 2: Console, placements (beats 4, 5)

Job: get every displaced household a bed that meets its needs, approved by the coordinator, and keep it right when a room disappears.

```
+----------------------------------------------------------------------------------------------+
| Aftershock   Arnold Circus block, Shoreditch      Plan version 3, updated 14:06   M6.8 at 12:41 |
+----------------------------------------------------------------------------------------------+
| Unaccounted 12 | register strip (unchanged, now mostly coloured)                               |
+----------------+------------------------------------+----------------------------------------+
|                                                     | Needs you  2                           |
|   MAP: damaged buildings hatched, 3 providers       |  ! Room withdrawn: Curtain Road Hotel, |
|   as ink squares with names, a thin ink line from   |    room 1. Emma Hughes needs a new     |
|   each placed household to its room                 |    place. [ Review new placement ]     |
|                                                     |  Placement proposed: Hodan Ali, 5 ...  |
|                                                     |----------------------------------------|
|                                                     | Emma Hughes, 1 person, Flat 1C Cookham |
|                                                     | Proposed: Curtain Road Hotel, room 1   |
|                                                     |                                        |
|                                                     | Proposed > Approved > Briefing sent >  |
|                                                     |   On their way > Arrived               |
|                                                     |                                        |
|                                                     | Must have                              |
|                                                     |  ✓ Room for 1 (sleeps 2)               |
|                                                     |  ✓ Step-free, needed for wheelchair    |
|                                                     |  ✓ Pickup arranged, no car at home     |
|                                                     | Preferences                            |
|                                                     |  ✓ 0.6 km from Cookham House           |
|                                                     |  - No language match at front desk     |
|                                                     | Why not the others                     |
|                                                     |  St Leonard's Hall, room 3: step-free, |
|                                                     |   but 1.2 km and no pickup             |
|                                                     |  Hoxton Housing, room 2: held for      |
|                                                     |   Hodan Ali, Flat 4A                   |
|                                                     |                                        |
|                                                     | [ Approve placement ]  Choose another  |
|                                                     |----------------------------------------|
|                                                     | Briefing video   Rendering, 0:41       |
|                                                     | [ warden photo ] ███████░░░            |
|                                                     |                                        |
|   demo control, bottom-left of map, outlined,       |                                        |
|   labelled:  [ Provider withdraws room ]  Demo      |                                        |
+-----------------------------------------------------+----------------------------------------+
```

Below the queue, a compact list `Displaced households  10` (one row each: name, size, need, placement state word). Clicking a row or a queue item opens its detail in the rail. No card grid.

- **Primary action:** `Approve placement`. Secondary: `Choose another` (opens the ranked alternatives list). Demo control: `Provider withdraws room`, always outlined, always tagged `Demo`, so nobody mistakes it for a product feature.
- **Placement states (one stepped track, a real sequence):** `Proposed` > `Approved` > `Briefing sent` > `On their way` > `Arrived`. These map to approved, communicated, acknowledged, arrived. Off-track states: `Needs a new place` (invalidated, trapped red text with a `!` marker) and `Replaced` (superseded, muted, struck through in history).
- **Real copy:**
  - Header meta: `Plan version 3, updated 14:06`. It bumps on every re-plan; the same version shows on the household's link.
  - After approval: toast `Placement approved. Briefing video queued for Emma Hughes.`
  - Briefing block: `Briefing video` with state `Queued`, `Rendering, 0:41`, `Ready`, `Sent to Emma Hughes's phone, 14:09`. Script preview beneath in the household language, collapsed to 2 lines.
  - Withdrawal: the room's map square gets a strike; the queue item reads `Room withdrawn: Curtain Road Hotel, room 1. Emma Hughes needs a new place.` The detail shows the old placement struck through as `Replaced` and the new proposal `Proposed: St Leonard's Community Hall, room 3` with its own reasons. After re-approval: `Placement approved. New briefing queued. Plan version 4.`
- **Empty:** `No displaced households yet. Households appear here when a damaged building's roll call finishes.` No reasons yet: `Reasons appear once the plan runs.`
- **Loading:** plan running: the detail shows `Finding rooms for 10 households` with the button disabled. Render: progress bar with elapsed seconds (`Rendering, 0:41`, VEED takes about a minute).
- **Error:** no feasible room: queue item `No step-free room for 5 people. Call a provider or split the household.` Hold lost: `Room 1 was taken by another plan. Showing the next best room.` Render failed: `The video did not render. The written briefing was sent instead.` with `Render again`. Approve failed: `Not approved: the room is no longer free. Plan re-run, check the new proposal.`

### Screen 3: Household briefing link (`/h/:householdId`)

Job: tell one household where to go tonight, in their language, in a voice they trust, readable without playing the video.

```
390px                                     1440px
+------------------------------+          +--------------------------------------------------+
| Aftershock, Hackney Council  |          | Aftershock, Hackney Council          Polski | EN |
| Polski | English             |          +--------------------------------------------------+
+------------------------------+          |                          |                       |
| Your place tonight           |          |  Your place tonight      |  [ warden video  ]    |
|                              |          |                          |  [ 9:16, 360px   ]    |
| Curtain Road Hotel           |          |  Curtain Road Hotel      |                       |
| 63 Curtain Road, EC2A        |          |  ...same text block...   |  Message from         |
|                              |          |                          |  {wardenName}, warden |
| [ warden video 9:16 ]        |          |  [ I'm on my way ]       |  of Cookham House     |
| Message from {wardenName}    |          |                          |                       |
|                              |          +--------------------------------------------------+
| Go to   Front desk, ask for  |
|         Aftershock           |
| When    From 15:30 today     |
| Getting A volunteer collects |
| there   you from Cookham     |
|         House at 15:30       |
| Room    Step-free, sleeps 2  |
|                              |
| [ I'm on my way ]            |
|                              |
| Plan version 4,              |
| updated 14:12                |
| If this changes we will text |
| you and this page will update|
+------------------------------+
```

The text is the briefing; the video repeats it in the warden's face and voice. Text sits beside the video on desktop and above-and-below it on mobile, never inside it.

- **Primary action:** `I'm on my way` (sets acknowledged). Then `I've arrived` (sets arrived). Then a plain line `Arrived 15:52. Welcome, show this page at the desk if asked.`
- **Real copy (English shown; every string ships in the household language too):** title `Your place tonight`; rows `Go to`, `When`, `Getting there`, `Room`; footer `Plan version 4, updated 14:12. If this changes we will text you and this page will update.` Language switch shows each language in its own name: `Polski`, `Türkçe`, `বাংলা`, `English`.
- **Empty:** no placement yet: `We are finding you a room. Stay where you are safe. This page will update, you do not need to refresh.`
- **Loading:** video rendering: video frame shows the warden photo still with `{wardenName} is recording your message. Everything below is already confirmed.`
- **Error / changed:** plan changed: a full-width banner in ink, top of page, `Your place has changed. Go to the new address below, not Curtain Road Hotel.` and the old place struck through once beneath. Video failed: `The video is not available. Everything you need is written here.` Link invalid: `This link is not active. Call 020 7946 0000 for your placement.` (fake number range, Ofcom drama range.)
- **Privacy:** this page shows one household only and is reached by its own link. No other names.

## Direction

Civil-protection paperwork made live: a council roll-call register on cool survey paper, ink-blue type set in a typeface built for low vision, and colour spent only on human status, so the room can read who is safe from ten metres away.

**The memorable element: the Register.** A strip of 340 squares across the top of the console, one per resident, grouped by building with the building name under each group. It starts all grey. It is the counter, the legend and the proof that the product accounts for every single person, and it changes colour square by square as calls land, in step with the map. The judge's own square (Emma Hughes, Flat 1C, Cookham House) gets an ink outline when they are on the call. Everything else on screen stays quiet: ink, paper, hairlines.

## Tokens

### Colour (light theme only; projectors wash out dark themes)

| Name | Hex | Role | Contrast |
|---|---|---|---|
| Paper | `#F2F4F3` | page background, map surround | base |
| Ink | `#14212E` | all text, primary buttons (white text), outlines, placement lines | 14.8:1 on paper, 16.3:1 white-on-ink |
| Ink muted | `#4A5866` | secondary text, timestamps, `Simulated` tag | 6.6:1 on paper, 5.9:1 on `#E4E8EA` |
| Safe | `#17703F` | safe squares and dots, `✓` marks | 5.6:1 on paper |
| Injured | `#A35200` | injured squares and dots, warnings | 5.1:1 on paper |
| Trapped | `#B3141B` | trapped squares and dots, destructive, `Needs a new place` | 6.3:1 on paper, 6.9:1 white-on-red |

Utilities, not part of the palette: Surface `#FFFFFF` (rail, sheets), Wash `#E4E8EA` (secondary buttons, selected row), Rule `#C9D0D5` (hairlines), Not reached `#9AA3AB` (unknown squares only, never text; always paired with the `Not reached` label), Trapped tint `#F7E3E3` (background of a trapped queue item; ink text 13.3:1).

Status is never colour alone: each state has its shape (● safe, ▲ injured, ◆ trapped, ○ no answer, ■ not reached) on the map and in the legend, and its word in every row.

### Type

- **Atkinson Hyperlegible Next** (variable, 200 to 800), all text. Designed by the Braille Institute for low-vision readers; it reads at distance on a projector and on a cracked phone. Loaded with `@fontsource-variable/atkinson-hyperlegible-next` in `src/index.css`. Covers Latin Extended (Polish, Turkish, Somali, Spanish).
- **Atkinson Hyperlegible Mono** (variable), the Unaccounted counter digits only, so the number does not jitter as it counts down. `@fontsource-variable/atkinson-hyperlegible-mono`.
- Bengali falls back to `"Noto Sans Bengali", "Bangla Sangam MN", system-ui`.
- Scale (px, desktop, roughly 1.25 steps; mobile drops one step above 22): 14 meta (minimum anywhere) / 16 rows / 18 body / 22 rail headings / 28 screen titles and the briefing destination / 40 briefing title on desktop / 72 the counter. Weights: 400 body, 600 headings and names, 700 the counter only. Line height 1.5 body, 1.2 headings. Sentence case everywhere; no all-caps labels, no letter-spacing on text under 22px.

### Space, shape, depth

- Spacing on a 4px grid: 4, 8, 12, 16, 24, 32, 48. Rail padding 24, row padding 12 vertical, gap between rail sections 24 with a Rule hairline.
- Radius by size: 2px register squares, 4px buttons and inputs, 6px rail sections and sheets, 0 on the map.
- Shadow: none on the page. Sheets and popovers only: `0 1px 2px rgb(20 33 46 / 0.12), 0 8px 24px rgb(20 33 46 / 0.12)`. Depth otherwise comes from Paper vs Surface and the hairline.
- Map: OSM tiles in greyscale (`filter: grayscale(1) contrast(0.9) brightness(1.05)` on the tile pane) so the only colour on the map is status.

### The single motion moment

The quake. On `Quake: M6.8`, the four damaged buildings' outlines flash Trapped red twice (2 x 280ms, ease-out, `as-quake-flash`) in sync with the ElevenLabs rumble, then settle into a red hatched outline. Everything else is a 150ms colour transition that answers data (a square or dot changing state) or an action (rail detail swapping). No load-in animations, no pulsing. `prefers-reduced-motion`: the flash becomes a single static outline change.

## Components

Library: shadcn/ui (style base-nova, already in the repo; `button.tsx` exists) on the tokens in `src/index.css`, lucide icons at 20px stroke 1.75 in Ink or Ink muted only.

- To add with `npx shadcn@latest add`: `badge` (only for `Simulated`, `Live`, `Demo`: plain text, outlined, no fill), `progress`, `scroll-area`, `separator`, `sheet` (console stacked below 1024px), `sonner` (toasts), `tooltip`.
- Screen 1: header (custom), `Register` (custom: CSS grid of 340 `div`s, 10x10px squares, 2px gap, grouped per building), `RosterMap` (react-leaflet `MapContainer`, `Polygon`, `CircleMarker`), `NeedsYouQueue` (custom list on `scroll-area`), `LiveCallCard` (custom + `button`), `CallsFeed` (list + `badge`).
- Screen 2: same shell; `PlacementDetail` (`PlacementTrack` stepped list, reasons as three plain lists, `button`), `BriefingStatus` (`progress`), `HouseholdList` (rows, `separator`), demo control (`button` variant outline + `badge`). Toasts via `sonner`.
- Screen 3: `BriefingPage` (`video` element, definition-list rows, `button`), language switch as plain text links.
- Map markers: `CircleMarker` radius 5 for flats (radius 8 with 2px white ring for trapped), providers as 12px Ink squares with a permanent `Tooltip` name label.

## Bans

- Purple, blue or any decorative gradients; glassmorphism; glows; blurred blobs; coloured shadows.
- Emoji anywhere, including as status or icons. Shapes and lucide icons only.
- Identical card grids, stat-card rows with a number, label and sparkline each. The counts live in the Register legend.
- Dark mode for the demo (the `.dark` block in `index.css` stays from the scaffold but is not used).
- Geist and the scaffold's neutral greys; Inter; the cream-and-terracotta and black-and-acid-green looks.
- All-caps eyebrow labels, `A · B · C` meta strings, `WORD — fragment` labels, `→` on buttons, monospace for small labels (mono is the counter only).
- `animate-pulse`, `animate-ping`, `hover:scale`, `transition-all`, entrance animations.
- Colour used for anything that is not status or an action: no coloured section headers, no brand accent.
- Exclamation marks, hype words, `AI-powered`, sparkles.

## Demo moment

The top band of the console. When the judge says their need on the live call, their square in the Register (Cookham House group, outlined in Ink) and their dot on the map turn amber at the same instant, the line `Need logged: needs wheelchair access, 12:46` appears in the live call card, and the Unaccounted counter drops by one. Thirty seconds later the same household shows up in Needs you with `Proposed: Curtain Road Hotel, room 1` and `Step-free, needed for wheelchair` under Must have, and after `Approve placement` the briefing video bar starts filling in the rail. The second wow is beat 5: `Provider withdraws room` strikes the provider square on the map, the household's placement line snaps from Curtain Road to St Leonard's Hall, and `Plan version 4` appears in the header and on the household's link.

## Review against generated-looking defaults

Changed: dropped a hi-vis yellow primary (it fought amber status) and a four-up stat-card row of counts in favour of the Register strip with its own legend, and swapped scaffold Geist for Atkinson Hyperlegible so the type choice comes from the low-vision, at-distance brief.

## Contract gaps for @sanjiv (design needs these; not changed here)

- `Placement.status` needs `communicated | acknowledged | arrived` (or a separate `progress` field) for the stepped track and the briefing page buttons.
- The allocation engine output needs `reasons: { mustHave: {label, ok}[], preferences: {label, ok}[], rejected: {roomId, why}[] }` per proposed placement.
- A `planVersion` number and `updatedAt` (on a plan row or on each placement) for the header and the household link.
- Status `unreachable` renders as `No answer`.


## Revision 15:28: operations console in a dark theme (requested by @abhit-7, UI owner @ntizzy)

Why: a calm, dark operations console reads as a real control room and makes the one big number the hero.
Scope: the console `/` only (class `.ops-dark` in `src/index.css`). The phone pages `/r`, `/h` and `/audit` keep the light tokens above: they are read on a cheap phone in daylight, where light wins. The earlier note that projectors wash out dark themes still applies: check the dark console on the real projector; if it looks washed out, drop the `ops-dark` class in `src/App.tsx` (one word) and the console is light again.

Dark tokens (all text >= 6:1 on Paper): Paper `#0D141C`, Surface `#131D27`, Wash `#1B2733`, Rule `#2B3A49`, Ink `#E9EFF4`, Ink muted `#A3B2C1`; status Safe `#4CC38A`, Injured `#F2A33A`, Trapped `#FF6B6B` (tint `#2E1A1F`), Not reached `#5C6B7A`. Shapes and words still carry status, never colour alone. The Unaccounted counter is 96px. The map tiles are inverted to dark. Everything else (type, spacing, components, bans) is unchanged.


## Console layout (t19-dashboard, 15:45, @sanjiv)
One screen, no page scroll at 1280x720 and 1440x900. Map + register stay visible. The right rail pins the Live call card and a one-line **Next:** hint (what to press now), then tabs (Overview, Households, Reunion, Calls, Audit link) that swap ONE panel; only that panel scrolls. Tabs show waiting counts; the rail jumps to Households once rescues are handled and placements await approval.
