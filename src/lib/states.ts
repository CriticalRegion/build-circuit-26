import type { StatusState } from '@contracts/types'
// Status is never colour alone: shape + word + colour (DESIGN.md). `unreachable` renders as "No answer".
export const STATE: Record<StatusState, { word: string; shape: string; bg: string; hex: string }> = {
  safe: { word: 'Safe', shape: '●', bg: 'bg-safe', hex: '#17703F' },
  injured: { word: 'Injured', shape: '▲', bg: 'bg-injured', hex: '#A35200' },
  trapped: { word: 'Trapped', shape: '◆', bg: 'bg-trapped', hex: '#B3141B' },
  unreachable: { word: 'No answer', shape: '○', bg: 'bg-ink-muted', hex: '#4A5866' },
  unknown: { word: 'Not reached', shape: '■', bg: 'bg-unknown', hex: '#9AA3AB' },
}
