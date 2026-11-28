// Public config. These values are safe to ship in the browser bundle: the Supabase
// publishable key only allows what row-level security allows (read, plus sim inserts).
// Committed on purpose so the Lovable import (which drops .env files) still reaches the
// live backend. .env.local overrides any of them for local work.
// Never put a secret here (no service-role or sb_secret_ keys, no ElevenLabs or VEED keys).
const env = import.meta.env

export const SUPABASE_URL = (env.VITE_SUPABASE_URL as string | undefined) || 'https://dqxuiyfmwyjhmnajjyrc.supabase.co'
export const SUPABASE_ANON_KEY = (env.VITE_SUPABASE_ANON_KEY as string | undefined) || 'sb_publishable_C-zcOyp2jR20dxv97duLpA_72uad4A3'
// ElevenLabs agent ids are public (the browser needs them to start a call). Created with
// agent/setup.mjs by @abhit-7.
export const ELEVENLABS_AGENT_ID = (env.VITE_ELEVENLABS_AGENT_ID as string | undefined) || 'agent_3501m8h3f3dnfpsbb5zj5b2cv6n8'
// The warden: Abhi, voice cloned with their consent. A voice id is not a secret.
export const WARDEN_NAME = (env.VITE_WARDEN_NAME as string | undefined) || 'Abhi'
export const WARDEN_VOICE_ID = (env.VITE_ELEVENLABS_WARDEN_VOICE_ID as string | undefined) || 'rg7AGJMSeN4dAOYJixrZ'
