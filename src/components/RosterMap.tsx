import { MapContainer, TileLayer, Polygon, CircleMarker, Tooltip } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { buildings, residents, type Shown } from '@/lib/rollcall'
import { STATE } from '@/lib/states'

// One dot per building flat, offset inside the polygon (FAKE: positions are derived, not surveyed).
const flats = (() => {
  const seen = new Map<string, number>()
  return residents.filter(r => { const k = r.buildingId + r.flat; if (seen.has(k)) return false; seen.set(k, 1); return true })
})()

export function RosterMap({ status, damaged }: { status: Record<string, Shown>; damaged: Set<string> }) {
  return (
    <MapContainer center={[51.5262, -0.0735]} zoom={17} scrollWheelZoom={false} className="h-full w-full">
      <TileLayer attribution="&copy; OpenStreetMap" url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {buildings.map(b => (
        <Polygon key={b.id + (damaged.has(b.id) ? 'd' : '')} positions={b.polygon}
          className={damaged.has(b.id) ? 'as-quake-flash' : ''}
          pathOptions={{ color: damaged.has(b.id) ? '#B3141B' : '#14212E', weight: damaged.has(b.id) ? 3 : 1.5, dashArray: damaged.has(b.id) ? '4 3' : undefined, fillOpacity: 0.12 }}>
          <Tooltip sticky>{b.name}{damaged.has(b.id) ? ', damaged' : ''}</Tooltip>
        </Polygon>
      ))}
      {flats.map((r, i) => {
        const b = buildings.find(x => x.id === r.buildingId)!
        const [[a1, o1], , [a2, o2]] = b.polygon
        const f = ((i * 37) % 100) / 100
        const g = ((i * 53) % 100) / 100
        const s = status[r.id] ?? 'unknown'
        return (
          <CircleMarker key={r.id} center={[a1 + (a2 - a1) * (0.1 + 0.8 * f), o1 + (o2 - o1) * (0.1 + 0.8 * g)]}
            radius={s === 'trapped' ? 8 : 5}
            pathOptions={{ color: s === 'trapped' ? '#fff' : STATE[s].hex, weight: s === 'trapped' ? 2 : 1, fillColor: STATE[s].hex, fillOpacity: 1 }}>
            <Tooltip>{r.flat}, {b.name}: {STATE[s].word}</Tooltip>
          </CircleMarker>
        )
      })}
    </MapContainer>
  )
}
