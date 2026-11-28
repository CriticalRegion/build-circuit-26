// Per-language opening lines for the roll-call agent. Owner: @abhit-7.
// All six codes are valid ElevenLabs agent languages (checked against @elevenlabs/client 1.24 types).
// Translations are NOT checked by native speakers yet; Bengali and Somali are the least certain.
import type { Lang } from '@contracts/types'

export const LANG_NAME: Record<Lang, string> = {
  en: 'English', bn: 'Bengali', tr: 'Turkish', pl: 'Polish', so: 'Somali', es: 'Spanish',
}

// The demo plan uses one of these for the live judge call (PLAN.md beat 3).
export const DEMO_LANGS: Lang[] = ['bn', 'tr', 'pl']

const OPENERS: Record<Lang, (name: string, warden: string) => string> = {
  en: (n, w) => `Hello ${n}, this is an automated call on behalf of ${w}, your building warden, after the earthquake. Are you safe?`,
  es: (n, w) => `Hola ${n}, esta es una llamada automática de parte de ${w}, la persona responsable de su edificio, después del terremoto. ¿Está a salvo?`,
  tr: (n, w) => `Merhaba ${n}, depremden sonra bina sorumlunuz ${w} adına yapılan otomatik bir arama. Güvende misiniz?`,
  pl: (n, w) => `Dzień dobry, ${n}. To automatyczne połączenie w imieniu ${w}, opiekuna Państwa budynku, po trzęsieniu ziemi. Czy są Państwo bezpieczni?`,
  bn: (n, w) => `হ্যালো ${n}, ভূমিকম্পের পরে আপনার বিল্ডিংয়ের ওয়ার্ডেন ${w}-এর পক্ষ থেকে এটি একটি স্বয়ংক্রিয় কল। আপনি কি নিরাপদ আছেন?`,
  so: (n, w) => `Salaan ${n}, kani waa wac toos ah oo laga soo diray ${w}, masuulka dhismahaaga, dhulgariirka kadib. Ma nabad baad tahay?`,
}

export function firstMessage(lang: Lang, firstName: string, warden: string): string {
  return OPENERS[lang](firstName, warden)
}
