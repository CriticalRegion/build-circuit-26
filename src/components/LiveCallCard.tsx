import { useEffect, useRef, useState } from 'react'
import scenario from '@contracts/fixtures/scenario.json'
import { useRollCall as useCall, WARDEN_NAME } from '@/lib/agent/RollCall'
import { residents } from '@/lib/rollcall'
import type { StatusState } from '@contracts/types'

const judge = residents.find(r => r.id === scenario.judgeResidentId)!
const LANG: Record<string, string> = { en: 'English', bn: 'Bengali', tr: 'Turkish', pl: 'Polish', so: 'Somali', es: 'Spanish' }
const LANGS = ['en', 'tr', 'pl', 'bn'] as const
const clock = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })

export function LiveCallCard() {
  const call = useCall()
  const [err, setErr] = useState<string | null>(null)
  const q = new URLSearchParams(location.search).get('lang') as (typeof LANGS)[number] | null
  const [lang, setLang] = useState<(typeof LANGS)[number]>(q && LANGS.includes(q) ? q : 'en')
  const seen = useRef(0)
  const live = call.status === 'connected'
  // Without Supabase the agent only answers "saved"; mirror its tool results onto the local map.
  useEffect(() => {
    call.events.slice(seen.current).forEach(e => {
      if (e.tool === 'record_status' && e.ok && call.resident)
        window.dispatchEvent(new CustomEvent('aftershock:status', { detail: { residentId: call.resident.id, state: e.detail as StatusState, withPeople: [], trappedCount: 0, note: '' } }))
    })
    seen.current = call.events.length
  }, [call.events, call.resident])
  const need = call.events.filter(e => e.tool === 'record_needs' && e.ok).at(-1)
  const start = async () => {
    setErr(null)
    // Ask for the microphone first so a refusal shows a clear message instead of a stuck "Connecting".
    try { (await navigator.mediaDevices.getUserMedia({ audio: true })).getTracks().forEach(t => t.stop()) }
    catch { setErr('The call did not connect. Check the microphone, then Start live call again.'); return }
    try { call.start({ ...judge, language: lang }) } catch (e) { setErr(e instanceof Error ? e.message : String(e)) }
  }
  // Safety net: a call that never connects is ended and reported.
  useEffect(() => {
    if (call.status !== 'connecting') return
    const t = window.setTimeout(() => { call.end(); setErr('The call did not connect. Check the microphone, then Start live call again.') }, 15000)
    return () => clearTimeout(t)
  }, [call.status]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="p-6 border-b border-rule">
      <h2 className="text-rail font-semibold">Live call <span className="text-meta text-ink-muted border border-rule rounded-[2px] px-1 align-middle">Live</span></h2>
      {call.status === 'disconnected' && <p className="text-row text-ink-muted mt-2">Call {judge.name}, {judge.flat}, in {LANG[lang]} in {WARDEN_NAME}'s voice. This call says it is automated.</p>}
      {call.status === 'disconnected' && <div className="flex gap-3 mt-2 text-row">{LANGS.map(l => <button key={l} onClick={() => setLang(l)} className={l === lang ? 'font-semibold underline' : 'text-ink-muted'}>{LANG[l]}</button>)}</div>}
      {call.status === 'connecting' && <p className="text-row mt-2">Connecting the call</p>}
      {live && <p className="text-row mt-2">Live call with {judge.name}. Speaking {LANG[lang]} in {WARDEN_NAME}'s voice. This call says it is automated.</p>}
      {need && <p className="text-row font-semibold mt-2">Need logged: {need.detail}, {clock()}</p>}
      {err && <p className="text-row text-trapped mt-2" role="alert">{err}</p>}
      {call.transcript.length > 0 && <p className="text-meta text-ink-muted mt-2 line-clamp-2">{call.transcript.at(-1)!.text}</p>}
      {live
        ? <button className="mt-3 border border-ink rounded-[4px] px-4 py-2 text-row font-semibold" onClick={call.end}>End call</button>
        : <button disabled={call.status === 'connecting'} className="mt-3 border border-ink rounded-[4px] px-4 py-2 text-row font-semibold disabled:opacity-50" onClick={start}>Start live call</button>}
    </section>
  )
}
