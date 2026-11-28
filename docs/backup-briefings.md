# Pre-rendered backup briefings (28 Nov 14:05, warden voice + VEED Fabric, 480p)

One per displaced household, rendered by the live `approve` -> `render_briefing` path. The files stay in
Supabase Storage (public bucket `briefings`) after Reset demo, which only deletes the `briefings` rows.
If a live render fails on stage, open the household's file directly and play it from the phone/laptop.

| Household | Resident | Video |
|---|---|---|
| h003 | Emma Hughes (1, Flat 1C) - judge | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/848b724e-785b-4d62-b78d-f87092c4d07f.mp4 |
| h005 | Tom Baker (3, Flat 1C) | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/df1ffcf3-2ca4-430d-b591-26504a4b47c6.mp4 |
| h008 | Sarah Collins (3, Flat 1B) | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/e0ba5317-5094-4761-b078-78254f9beb37.mp4 |
| h011 | Mizanur Rahman (1, Flat 1D) | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/a7b4623a-d4f1-42fe-a282-f6398aaf086a.mp4 |
| h015 | Tom Baker (5, Flat 2D) | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/e2aaa6de-15fd-48e5-846f-f26c11927089.mp4 |
| h017 | Mohamed Farah (3, Flat 2D) | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/a6c6fd18-9765-49cc-986e-abecc678e674.mp4 |
| h020 | Grace Turner (5, Flat 2C) | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/dc9f1fd3-e6ca-4a2a-8d40-efa1361dbe4e.mp4 |
| h023 | Ruksana Ali (4, Flat 2D) | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/7b7b64c4-7886-436b-b38d-9a74d17c8139.mp4 |
| h027 | Daniel Price (4, Flat 3A) | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/0f56a0b8-16f9-45a6-afb3-da9124d4fd0e.mp4 |
| h029 | Shahid Miah (4, Flat 3B) | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/18a429a2-8356-403d-bee3-fbd80ae1b34f.mp4 |

Names are the lead resident of each household in `contracts/fixtures`; each video reads the arrival script template for that household's room.

h017 (Somali) was re-rendered at 14:08 after the 25-language redeploy: the first render (c2fe30ce) had garbled audio and is no longer listed. @abhit-7 to confirm the new one with his transcription check.

## Reunion video (t12)
- Pre-rendered backup, Polish, relative Ola hears that Ben (r010) is safe at St Leonard's Community Hall, with his own message: https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/80b6525a-b0cb-4d22-8576-58e8597d7762.mp4
- Live: confirm_reunion with decision confirm on a SAFE resident queues the render (about 45 s); the result returns briefingId. Templates: en, pl, tr, bn, so, es, ar (others fall back to English).
