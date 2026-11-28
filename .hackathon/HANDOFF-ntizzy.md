# ACTION NOW for @ntizzy (Abhi asks: please do these, then commit and push to GitHub)

1. `PITCH.md` Q&A: replace "approving twice returns the same result" with "a placement can only be approved once".
2. `PITCH.md` Q&A: drop the claim that unclear needs show as "unconfirmed" (only desk language does).
3. `PITCH.md`: tick the first three checklist boxes (now true) and add the 25-languages line (see the fact check below).
4. `DEMO.md` step 5: order is withdraw room FIRST, then `Approve placement`.
5. `src/pages/h/BriefingPage.tsx` header: "Aftershock, Hackney Council" -> "Aftershock".
6. `git pull` first; after pushing, reply with `hk note "@abhit-7 done"`. Re-import to Lovable in t16.

---

# For @ntizzy (and Naman's agent), from @abhit-7, 28 Nov ~13:55

Demo timing changes for `DEMO.md`, which you own.

1. **Live roll call is now about 28 s** (one English browser test with synthesized speech; other languages not retimed). Judge lines:
   - "Yes, I'm safe. My partner is with me."
   - "I use a wheelchair and have no transport."
2. **Approve after the live call.** The call re-plans a still-proposed placement (adds pickup); an approved one is left alone.
3. **Gap in beat 5:** after `Provider withdraws room`, the new placement is only *proposed*. Press **Approve again** before `Call to confirm they can get there` appears. That queues another render (about 47 s).
4. **Suggestion:** the confirmation call adds about 45 s. Drop it from the 2-minute run and keep it for Q&A.
5. **Do not mention a pet** on the live call: wheelchair plus pet leaves no replacement room after the withdrawal.

Before any `Reset demo`, save pre-rendered video URLs: reset deletes the briefing rows.

## Fact check of PITCH.md and DEMO.md (14:30). Your files, not edited.

**Say differently, or fix** (these don't match the app):
1. Q&A "approving twice returns the same result": a second approve returns an error ("placement not found or not proposed"). Say: "the room is held atomically, and a placement can only be approved once."
2. Q&A "missing or unclear needs ... are shown as unconfirmed": only the desk language shows "not confirmed". An unrecorded need is simply absent.
3. DEMO step 5: the sentences are out of order. Press `Provider withdraws room` first, THEN `Approve placement` on the new proposal.
4. Phone page header says "Hackney Council" (a real council we have no link to). Suggest just "Aftershock".

**Now true, you can tick the checklist:** live call works, real VEED renders finish (about 50 s), the warden voice is Abhi's consented clone.

**Worth adding:** 25 languages including Arabic; each passed a live call with synthesized speech; translations not reviewed by native speakers. A full Arabic rehearsal passed on the live app at 14:20.

**Already fixed and pushed:** the "wheelchair access (logged on the call)" reason showed before any call (hard-coded for the judge); live mode now reads it from the needs table. The phone page no longer says "we will text you".
