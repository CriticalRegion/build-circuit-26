# Pre-rendered backup briefings (28 Nov 14:05, warden voice + VEED Fabric, 480p)

One per displaced household, rendered by the live `approve` -> `render_briefing` path. The files stay in
Supabase Storage (public bucket `briefings`) after Reset demo, which only deletes the `briefings` rows.
If a live render fails on stage, open the household's file directly and play it from the phone/laptop.

| Household | Resident | Video |
|---|---|---|
| h003 | Emma Hughes (judge) | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/848b724e-785b-4d62-b78d-f87092c4d07f.mp4 |
| h005 | Tom Baker (5) | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/df1ffcf3-2ca4-430d-b591-26504a4b47c6.mp4 |
| h008 | Sarah Collins | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/e0ba5317-5094-4761-b078-78254f9beb37.mp4 |
| h011 | Mizanur Rahman | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/a7b4623a-d4f1-42fe-a282-f6398aaf086a.mp4 |
| h015 | Grace Turner | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/e2aaa6de-15fd-48e5-846f-f26c11927089.mp4 |
| h017 | Mohamed Farah | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/c2fe30ce-2a91-4741-a14a-9c57686a916a.mp4 |
| h020 | Ruksana Ali | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/dc9f1fd3-e6ca-4a2a-8d40-efa1361dbe4e.mp4 |
| h023 | Daniel Price | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/7b7b64c4-7886-436b-b38d-9a74d17c8139.mp4 |
| h027 | Shahid Miah | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/0f56a0b8-16f9-45a6-afb3-da9124d4fd0e.mp4 |
| h029 | Tom Baker (3) | https://dqxuiyfmwyjhmnajjyrc.supabase.co/storage/v1/object/public/briefings/18a429a2-8356-403d-bee3-fbd80ae1b34f.mp4 |

Resident-to-household names are as shown in the console; the video content is the same arrival script template per household.
