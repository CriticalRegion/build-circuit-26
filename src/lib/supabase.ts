import { createClient } from '@supabase/supabase-js'
import { SUPABASE_ANON_KEY, SUPABASE_URL } from '@/config'

// Live mode whenever a URL and key exist (src/config.ts has public defaults). To force the
// offline fixture mode, set VITE_OFFLINE=1 in .env.local.
const offline = import.meta.env.VITE_OFFLINE === '1'
export const supabase = !offline && SUPABASE_URL && SUPABASE_ANON_KEY ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null
