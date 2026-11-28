// Live roll-call call in the browser (ElevenLabs Agents, @elevenlabs/react 1.24). Owner: @abhit-7.
//
// Usage (UI, @ntizzy):
//   <RollCallProvider> ...app... </RollCallProvider>            once, near the root
//   const call = useRollCall()
//   call.start(resident)        // resident: Resident from fixtures (judge: r007)
//   call.startAck(household, placement, room)  // after approval + briefing: read the placement, confirm it
//   call.end()
//   call.status                 // 'disconnected' | 'connecting' | 'connected' | ...
//   call.isSpeaking             // agent talking: animate the warden
//   call.resident               // who is on the line
//   call.transcript             // [{ role: 'agent' | 'user', text, at }]
//   call.events                 // tool results: [{ tool, ok, detail, at }] for a "saved to map" ticker
//
// The agent's client tools record_status / record_needs / record_ack POST to the Edge Functions of the same
// name. Resident and placement ids always come from the active call, never from the model, so a
// misheard id can't write to the wrong flat. Without Supabase configured, tools answer "saved" and only the
// local events update, so the call still works for a dry run.
//
// Window event: 'aftershock:ack' fires after a saved record_ack, detail: RecordAckArgs.
// Map updates for record_status come from the UI reading call.events (components/LiveCallCard).
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  ConversationProvider,
  useConversationControls,
  useConversationMode,
  useConversationStatus,
} from '@elevenlabs/react'
import type { Household, Lang, Placement, RecordAckArgs, RecordNeedsArgs, RecordStatusArgs, Resident, Room } from '@contracts/types'
import { supabase } from '@/lib/supabase'
import { ELEVENLABS_AGENT_ID as AGENT_ID, WARDEN_NAME, WARDEN_VOICE_ID } from '@/config'
import buildingsJson from '@contracts/fixtures/buildings.json'
import residentsJson from '@contracts/fixtures/residents.json'
import providersJson from '@contracts/fixtures/providers.json'
import { ackFirstMessage, firstMessage } from './languages'

export { WARDEN_NAME }

const buildingName = (id: string) =>
  (buildingsJson as { id: string; name: string }[]).find((b) => b.id === id)?.name ?? 'your building'

// English on purpose: the agent translates these into the caller's language.
const TRANSPORT: Record<Placement['transport'], string> = {
  none: 'No transport is arranged. Walk there, or go with someone you trust.',
  provider_pickup: 'A car from the provider will collect you from outside your building.',
  volunteer_lift: 'A volunteer driver will collect you from outside your building.',
}

export interface TranscriptLine { role: 'agent' | 'user'; text: string; at: string }
export interface ToolEvent { tool: 'record_status' | 'record_needs' | 'record_ack'; ok: boolean; detail: string; at: string }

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
        // Agent lines carry voice tags such as [happy] or [slow]: spoken style, not text to show.
        onMessage={({ role, message }: { role: 'agent' | 'user'; message: string }) => pushLine({ role, text: role === 'agent' ? message.replace(/\[[a-z ]{2,24}\]\s*/gi, '') : message, at: new Date().toISOString() })}
        onError={(message: string) => console.error('[roll-call agent]', message)}
      >
        {children}
      </ConversationProvider>
    </Ctx.Provider>
  )
}

async function invoke(fn: ToolEvent['tool'], body: RecordStatusArgs | RecordNeedsArgs | RecordAckArgs): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: true } // dry run without a backend
  const { data, error } = await supabase.functions.invoke(fn, { body })
  if (error) return { ok: false, error: error.message }
  return data?.ok ? { ok: true } : { ok: false, error: data?.error ?? 'unknown error' }
}

// The language a household was last called in, so their briefing and follow-up call match it.
const langKey = (householdId: string) => `aftershock:lang:${householdId}`
export const calledLanguage = (householdId: string) => (sessionStorage.getItem(langKey(householdId)) as Lang | null) ?? undefined

export function useRollCall() {
  const shared = useContext(Ctx)
  if (!shared) throw new Error('useRollCall must be used inside <RollCallProvider>')
  const { startSession, endSession } = useConversationControls()
  const { status } = useConversationStatus()
  const { isSpeaking } = useConversationMode()
  const residentRef = useRef<Resident | null>(null)

  // One session setup for both call modes. placementId is null on a roll call.
  const begin = useCallback((resident: Resident, language: Lang, opening: string, placementId: string | null, vars: Record<string, string>) => {
    if (!AGENT_ID) throw new Error('Set VITE_ELEVENLABS_AGENT_ID in .env.local (run agent/setup.mjs)')
    residentRef.current = resident
    shared.setResident(resident)
    shared.reset()
    const stamp = () => new Date().toISOString()

    startSession({
      agentId: AGENT_ID,
      connectionType: 'webrtc',
      // Every variable the prompt names is sent on every call.
      dynamicVariables: {
        resident_id: resident.id,
        resident_name: resident.name.split(' ')[0],
        flat: resident.flat,
        building_name: buildingName(resident.buildingId),
        warden_name: WARDEN_NAME,
        call_mode: 'roll_call',
        placement_id: 'none',
        destination: 'none',
        transport: 'none',
        checkin: 'none',
        ...vars,
      },
      overrides: {
        // The SDK's type lags the API: every Lang is accepted as an agent language preset.
        agent: { language: language as 'en', firstMessage: opening },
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
        record_ack: async (p: Record<string, unknown>) => {
          if (!placementId) return 'This is not an acknowledgement call. Nothing was saved.'
          const args = { ...(p as Partial<RecordAckArgs>), placementId } as RecordAckArgs
          const r = await invoke('record_ack', args)
          const detail = args.understood === true && args.canGetThere === true ? 'confirmed' : 'not confirmed'
          shared.pushEvent({ tool: 'record_ack', ok: r.ok, detail: r.ok ? detail : r.error!, at: stamp() })
          if (r.ok) window.dispatchEvent(new CustomEvent('aftershock:ack', { detail: args }))
          return r.ok ? `Saved: ${detail}.` : 'Could not save. Tell them you will pass it to the warden by hand, then end the call.'
        },
      },
    })
  }, [shared, startSession])

  const start = useCallback((resident: Resident) => {
    sessionStorage.setItem(langKey(resident.householdId), resident.language)
    begin(resident, resident.language, firstMessage(resident.language, resident.name.split(' ')[0], WARDEN_NAME), null, {})
  }, [begin])

  // Calls the household's first resident about an approved placement.
  const startAck = useCallback((household: Household, placement: Placement, room: Room) => {
    const resident = (residentsJson as Resident[]).find((r) => r.id === household.residentIds[0])
    if (!resident) throw new Error(`no resident for household ${household.id}`)
    if (!placement.id || placement.status !== 'approved') throw new Error('startAck needs an approved placement')
    if (room.id !== placement.roomId) throw new Error('room does not match the placement')
    const destination = (providersJson as { id: string; name: string }[]).find((p) => p.id === room.providerId)?.name
    if (!destination) throw new Error(`no provider for room ${room.id}`)
    const language = calledLanguage(household.id) ?? household.language
    begin(resident, language, ackFirstMessage(language, resident.name.split(' ')[0], WARDEN_NAME), placement.id, {
      call_mode: 'ack',
      placement_id: placement.id,
      destination,
      transport: TRANSPORT[placement.transport],
      checkin: room.checkin,
    })
  }, [begin])

  const end = useCallback(() => { endSession() }, [endSession])

  return {
    start, startAck, end, status, isSpeaking,
    resident: shared.resident, transcript: shared.transcript, events: shared.events,
    configured: Boolean(AGENT_ID),
  }
}
