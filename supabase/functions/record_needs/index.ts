// POST RecordNeedsArgs -> { ok: true, needs: Need[] }  (contracts/types.ts)
// Called by the roll-call agent's client tool record_needs in the browser. Owner: @abhit-7.
// Side effect so the live call changes the family's placement: a pet mentioned on the call sets
// households.pets >= 1, and a transport need sets households.has_transport = false. (Mobility needs
// are already read by the allocation engine from the needs table.)
import { serve } from '../_shared/haven.ts'

const KINDS = ['water', 'food', 'medicine', 'shelter', 'mobility', 'transport', 'other']
const PET = /\b(dog|dogs|cat|cats|pet|pets|puppy|kitten|rabbit|bird)\b/i

serve(async (sb, a) => {
  const residentId = typeof a.residentId === 'string' ? a.residentId.trim() : ''
  if (!residentId) throw new Error('residentId required')
  if (!Array.isArray(a.needs) || a.needs.length === 0) throw new Error('needs must be a non-empty array')

  const rows = (a.needs as Record<string, unknown>[]).slice(0, 10).map((n) => {
    const kind = typeof n?.kind === 'string' ? n.kind.toLowerCase().trim() : 'other'
    const u = Math.round(Number(n?.urgency ?? 2))
    return {
      resident_id: residentId,
      kind: KINDS.includes(kind) ? kind : 'other',
      detail: typeof n?.detail === 'string' ? n.detail.slice(0, 200) : '',
      urgency: Number.isFinite(u) ? Math.max(1, Math.min(3, u)) : 2,
    }
  })

  const { data, error } = await sb.from('needs').insert(rows).select()
  if (error) throw new Error(error.message)

  const hasPet = rows.some((r) => PET.test(r.detail))
  const needsTransport = rows.some((r) => r.kind === 'transport')
  if (hasPet || needsTransport) {
    const { data: res } = await sb.from('residents').select('household_id').eq('id', residentId).single()
    if (res) {
      const { data: hh } = await sb.from('households').select('pets').eq('id', res.household_id).single()
      const patch: Record<string, unknown> = {}
      if (hasPet && hh && hh.pets < 1) patch.pets = 1
      if (needsTransport) patch.has_transport = false
      if (Object.keys(patch).length) await sb.from('households').update(patch).eq('id', res.household_id)
    }
  }

  return {
    ok: true,
    needs: data.map((d) => ({ id: d.id, residentId: d.resident_id, kind: d.kind, detail: d.detail, urgency: d.urgency, at: d.at })),
  }
})
