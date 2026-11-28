# Warden recording and live-call rehearsal · owner @abhit-7

## Warden voice sample (30-60 s, quiet room, phone close, normal pace)
The warden reads this in their own voice. The first sentence is their consent: keep it in the recording.

> My name is ____. I agree to my voice being cloned for the Aftershock hackathon demo, to make automated calls and videos to residents.
> Hello, this is your building warden. I am checking that everyone in the building is all right. Take a moment, there is no rush. Can you tell me whether you are safe, and whether anyone with you is hurt? If you need water, food or medicine, say so, and tell me if stairs are a problem for you. We have a place for you to stay tonight. A car will collect you from outside the front door, and the front desk will be expecting you. Please bring your medicines and your documents if you can do it safely. Thank you, and look after each other.

## Judge's lines for beat 3 (say them in the demo language)
1. "Yes, I'm safe. My partner is with me. Nobody is trapped."
2. "I use a wheelchair, so I can't manage stairs. I have no way to get anywhere."

Expect: `record_status` safe; `record_needs` with `mobility` and `transport`; then the agent hangs up.

Do **not** mention a pet while the demo includes the room withdrawal: with the current fixtures, wheelchair plus dog has only one suitable room, so there is no replacement.

## Acknowledgement call
- Pass: "I'm going to <hotel name>, and yes, I can get there."
- Fail on purpose once: answer only "Yes". The agent should ask where you are going.
