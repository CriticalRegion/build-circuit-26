// POST ConfirmReunionArgs -> ConfirmReunionResult  (contracts/types.ts)
// The coordinator's decision on a pending reunion, taken once. Owner: @abhit-7.
// Like approve, this has no coordinator login yet (demo only).
import { serve } from '../_shared/haven.ts'
import { reunionSentence } from '../_shared/match.ts'

serve(async (sb, a) => {
  const reunionId = typeof a.reunionId === 'string' ? a.reunionId.trim() : ''
  if (!reunionId) throw new Error('reunionId required')
  if (a.decision !== 'confirm' && a.decision !== 'decline') throw new Error('decision must be confirm or decline')

  const found = await sb.from('reunions').select('resident_id').eq('id', reunionId).eq('status', 'pending').maybeSingle()
  if (found.error) throw new Error(found.error.message)
  if (!found.data) throw new Error('reunion not found or already decided')

  // Read everything first, so a failed read leaves the reunion pending and retryable.
  let status: string | null = null
  let destination: string | null = null
  let message: string | null = null
  let name = ''
  if (a.decision === 'confirm') {
    const residentId = found.data.resident_id
    const [resident, latest, said] = await Promise.all([
      sb.from('residents').select('name,household_id').eq('id', residentId).single(),
      sb.from('latest_statuses').select('state').eq('resident_id', residentId).maybeSingle(),
      sb.from('family_messages').select('message').eq('resident_id', residentId).order('at', { ascending: false }).limit(1).maybeSingle(),
    ])
    const failed = resident.error ?? latest.error ?? said.error
    if (failed) throw new Error(failed.message)
    name = resident.data!.name
    status = latest.data?.state ?? 'unknown'
    message = said.data?.message ?? null

    const placed = await sb.from('placements').select('room_id')
      .eq('household_id', resident.data!.household_id).eq('status', 'approved').limit(1).maybeSingle()
    if (placed.error) throw new Error(placed.error.message)
    if (placed.data) {
      const room = await sb.from('rooms').select('provider_id').eq('id', placed.data.room_id).single()
      if (room.error) throw new Error(room.error.message)
      const provider = await sb.from('providers').select('name').eq('id', room.data.provider_id).single()
      if (provider.error) throw new Error(provider.error.message)
      destination = provider.data.name
    }
  }

  // Atomic: only a still-pending row changes, so two decisions can't both win.
  const { data, error } = await sb.from('reunions')
    .update({ status: a.decision === 'confirm' ? 'confirmed' : 'declined' })
    .eq('id', reunionId).eq('status', 'pending').select().maybeSingle()
  if (error) throw new Error(error.message)
  if (!data) throw new Error('reunion not found or already decided')

  const sentence = reunionSentence(name, status, message)
  // t12: queue the reunion briefing video here (warden face, in data.relative_language, saying
  // `sentence`), only when sentence is not null. Nothing is rendered yet.

  return {
    ok: true,
    reunion: {
      id: data.id, residentId: data.resident_id, relativeName: data.relative_name,
      relativeLanguage: data.relative_language, candidates: data.candidates, status: data.status, at: data.at,
    },
    status, destination, message, sentence,
  }
})
