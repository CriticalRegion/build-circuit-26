// Placeholder shell from t0-vite. @ntizzy owns this screen after /hackathon:design.
import type { Resident } from '@contracts/types'
import residentsJson from '@contracts/fixtures/residents.json'
import { supabase } from '@/lib/supabase'

const residents = residentsJson as Resident[]
export default function App() {
  return (
    <main className="min-h-screen grid place-items-center p-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-semibold">Aftershock</h1>
        <p className="text-muted-foreground">Roll call, needs and safe placement after a quake.</p>
        <p className="text-sm">{residents.length} residents in fixtures · Supabase {supabase ? 'connected' : 'not configured'}</p>
      </div>
    </main>
  )
}
