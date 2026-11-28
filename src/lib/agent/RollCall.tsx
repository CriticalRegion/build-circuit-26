// Live roll-call call in the browser (ElevenLabs Agents, @elevenlabs/react 1.24). Owner: @abhit-7.
//
// Usage (UI, @ntizzy):
//   <RollCallProvider> ...app... </RollCallProvider>            once, near the root
//   const call = useRollCall()
//   call.start(resident)        // resident: Resident from fixtures (judge: r007)
//   call.end()
//   call.status                 // 'disconnected' | 'connecting' | 'connected' | ...
//   call.isSpeaking             // agent talking: animate the warden
//   call.resident               // who is on the line
//   call.transcript             // [{ role: 'agent' | 'user', text, at }]
//   call.events                 // tool results: [{ tool, ok, detail, at }] for a "saved to map" ticker
//
// The agent's client tools record_status / record_needs POST to the Edge Functions of the same
// name. The resident id always comes from the active call, never from the model, so a misheard id
// can't write to the wrong flat. Without Supabase configured, tools answer "saved" and only the
// local events update, so the call still works for a dry run.
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  ConversationProvider,
  useConversationControls,
  useConversationMode,
  useConversationStatus,
} from '@elevenlabs/react'
import type { RecordNeedsArgs, RecordStatusArgs, Resident } from '@contracts/types'
import { supabase } from '@/lib/supabase'
import buildingsJson from '@contracts/fixtures/buildings.json'
import { firstMessage } from './languages'

const AGENT_ID = import.meta.env.VITE_ELEVENLABS_AGENT_ID as string | undefined
// Optional: a cloned warden voice to use instead of the agent's default (needs the tts override on).
const WARDEN_VOICE_ID = import.meta.env.VITE_ELEVENLABS_WARDEN_VOICE_ID as string | undefined
export const WARDEN_NAME = (import.meta.env.VITE_WARDEN_NAME as string | undefined) ?? 'Sam'

const buildingName = (id: string) =>
  (buildingsJson as { id: string; name: string }[]).find((b) => b.id === id)?.name ?? 'your building'

export interface TranscriptLine { role: 'agent' | 'user'; text: string; at: string }
export interface ToolEvent { tool: 'record_status' | 'record_needs'; ok: boolean; detail: string; at: string }

interface Shared {
  resident: Resident | null
  setResident: (r: Resident | null) => void
  transcript: TranscriptLine[]
  pushLine: (l: TranscriptLine) => void
  events: ToolEvent[]
  pushEvent: (e: ToolEvent) => void
  reset: () => void
}
const Ctx = createContext<Shared | null>(null)

export function RollCallProvider({ children }: { children: ReactNode }) {
  const [resident, setResident] = useState<Resident | null>(null)
  const [transcript, setTranscript] = useState<TranscriptLine[]>([])
  const [events, setEvents] = useState<ToolEvent[]>([])
  const pushLine = useCallback((l: TranscriptLine) => setTranscript((t) => [...t, l]), [])
  const pushEvent = useCallback((e: ToolEvent) => setEvents((x) => [...x, e]), [])
  const reset = useCallback(() => { setTranscript([]); setEvents([]) }, [])
  const shared = useMemo(
    () => ({ resident, setResident, transcript, pushLine, events, pushEvent, reset }),
    [resident, transcript, events, pushLine, pushEvent, reset],
  )
  return (
    <Ctx.Provider value={shared}>
      <ConversationProvider
        onMessage={({ role, message }: { role: 'agent' | 'user'; message: string }) => pushLine({ role, text: message, at: new Date().toISOString() })}
        onError={(message: string) => console.error('[roll-call agent]', message)}
      >
        {children}
      </ConversationProvider>
    </Ctx.Provider>
  )
}

async function invoke(fn: 'record_status' | 'record_needs', body: RecordStatusArgs | RecordNeedsArgs):Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: true } // dry run without a backend
  const { data, error } = await supabase.functions.invoke(fn, { body })
  if (error) return { ok: false, error: error.message }
  return data?.ok ? { ok: true } : { ok: false, error: data?.error ?? 'unknown error' }
}

export function useRollCall() {
  const shared = useContext(Ctx)
  if (!shared) throw new Error('useRollCall must be used inside <RollCallProvider>')
  const { startSession, endSession } = useConversationControls()
  const { status } = useConversationStatus()
  const { isSpeaking } = useConversationMode()
  const residentRef = useRef<Resident | null>(null)

  const start = useCallback((resident: Resident) => {
    if (!AGENT_ID) throw new Error('Set VITE_ELEVENLABS_AGENT_ID in .env.local (run agent/setup.mjs)')
    residentRef.current = resident
    shared.setResident(resident)
    shared.reset()
    const first = resident.name.split(' ')[0]
    const stamp = () => new Date().toISOString()

    startSession({
      agentId: AGENT_ID,
      connectionType: 'webrtc',
      dynamicVariables: {
        resident_id: resident.id,
        resident_name: first,
        flat: resident.flat,
        building_name: buildingName(resident.buildingId),
        warden_name: WARDEN_NAME,
      },
      overrides: {
        agent: { language: resident.language, firstMessage: firstMessage(resident.language, first, WARDEN_NAME) },
        ...(WARDEN_VOICE_ID ? { tts: { voiceId: WARDEN_VOICE_ID } } : {}),
      },
      clientTools: {
        record_status: async (p: Record<string, unknown>) => {
          const args = { ...(p as Partial<RecordStatusArgs>), residentId: resident.id } as RecordStatusArgs
          const r = await invoke('record_status', args)
          shared.pushEvent({ tool: 'record_status', ok: r.ok, detail: r.ok ? args.state : r.error!, at: stamp() })
          return r.ok ? `Saved: ${args.state}.` : 'Could not save. Tell them you will pass it to the warden by hand, then continue.'
        },
        record_needs: async (p: Record<string, unknown>) => {
          const args = { ...(p as Partial<RecordNeedsArgs>), residentId: resident.id } as RecordNeedsArgs
          const r = await invoke('record_needs', args)
          const list = (args.needs ?? []).map((n) => `${n.kind}: ${n.detail}`).join(', ')
          shared.pushEvent({ tool: 'record_needs', ok: r.ok, detail: r.ok ? list : r.error!, at: stamp() })
          return r.ok ? `Saved ${args.needs?.length ?? 0} needs.` : 'Could not save. Tell them you will pass it to the warden by hand, then continue.'
        },
      },
    })
  }, [shared, startSession])

  const end = useCallback(() => { endSession() }, [endSession])

  return {
    start, end, status, isSpeaking,
    resident: shared.resident, transcript: shared.transcript, events: shared.events,
    configured: Boolean(AGENT_ID),
  }
}
