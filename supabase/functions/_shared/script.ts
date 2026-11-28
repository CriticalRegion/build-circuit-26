// Arrival briefing script in the household's language. Pure (no I/O): Edge Functions and
// node tests both import it. Slots only: the model never writes new medical or safety advice,
// and these fixed sentences are the pre-approved template.
// UNCHECKED: translations are not yet reviewed by native speakers. Ask a speaker before real use.

export type ScriptLang = 'en' | 'bn' | 'tr' | 'pl' | 'so' | 'es'
type Transport = 'none' | 'provider_pickup' | 'volunteer_lift'

interface Template {
  intro: (name: string, destination: string) => string
  how: Record<Transport, string>
  arrive: (checkin: string) => string
  close: string
  checkin: Record<string, string> // known room check-in texts (contracts/fixtures/rooms.json)
}

const T: Record<ScriptLang, Template> = {
  en: {
    intro: (n, d) => `Hello ${n}. This is an automated message on behalf of your building warden. You have a safe place to stay tonight at ${d}.`,
    how: {
      provider_pickup: 'A car from the hotel will collect you from outside your building.',
      volunteer_lift: 'A volunteer driver will collect you from outside your building.',
      none: 'You can walk there, or go with someone you trust.',
    },
    arrive: (c) => `When you arrive: ${c}.`,
    close: 'Take your medicines and documents if you can do so safely.',
    checkin: {},
  },
  pl: {
    intro: (n, d) => `Dzień dobry, ${n}. To automatyczna wiadomość w imieniu opiekuna Twojego budynku. Masz bezpieczne miejsce na dzisiejszą noc: ${d}.`,
    how: {
      provider_pickup: 'Samochód z hotelu odbierze Cię sprzed Twojego budynku.',
      volunteer_lift: 'Kierowca-wolontariusz odbierze Cię sprzed Twojego budynku.',
      none: 'Możesz tam dojść pieszo albo pójść z kimś, komu ufasz.',
    },
    arrive: (c) => `Po przyjeździe: ${c}.`,
    close: 'Jeśli możesz to zrobić bezpiecznie, zabierz leki i dokumenty.',
    checkin: {
      'Front desk, ask for Aftershock': 'recepcja, zapytaj o Aftershock',
      'Main hall entrance, Shoreditch High St': 'wejście do głównej sali, Shoreditch High Street',
      'Reception, show your text message': 'recepcja, pokaż swoją wiadomość SMS',
    },
  },
  tr: {
    intro: (n, d) => `Merhaba ${n}. Bu, bina görevliniz adına gönderilen otomatik bir mesajdır. Bu gece kalabileceğiniz güvenli bir yer var: ${d}.`,
    how: {
      provider_pickup: 'Otelden bir araç sizi binanızın önünden alacak.',
      volunteer_lift: 'Gönüllü bir sürücü sizi binanızın önünden alacak.',
      none: 'Oraya yürüyerek ya da güvendiğiniz biriyle gidebilirsiniz.',
    },
    arrive: (c) => `Vardığınızda: ${c}.`,
    close: 'Güvenli bir şekilde yapabilirseniz ilaçlarınızı ve belgelerinizi yanınıza alın.',
    checkin: {
      'Front desk, ask for Aftershock': "resepsiyona gidin ve Aftershock'u sorun",
      'Main hall entrance, Shoreditch High St': 'ana salon girişi, Shoreditch High Street',
      'Reception, show your text message': 'resepsiyonda kısa mesajınızı gösterin',
    },
  },
  bn: {
    intro: (n, d) => `হ্যালো ${n}। এটি আপনার ভবনের ওয়ার্ডেনের পক্ষ থেকে একটি স্বয়ংক্রিয় বার্তা। আজ রাতে থাকার জন্য আপনার একটি নিরাপদ জায়গা আছে: ${d}।`,
    how: {
      provider_pickup: 'হোটেল থেকে একটি গাড়ি আপনার ভবনের বাইরে থেকে আপনাকে নিয়ে যাবে।',
      volunteer_lift: 'একজন স্বেচ্ছাসেবক চালক আপনার ভবনের বাইরে থেকে আপনাকে নিয়ে যাবেন।',
      none: 'আপনি হেঁটে যেতে পারেন, অথবা বিশ্বস্ত কারও সঙ্গে যেতে পারেন।',
    },
    arrive: (c) => `পৌঁছানোর পর: ${c}।`,
    close: 'নিরাপদে সম্ভব হলে আপনার ওষুধ ও কাগজপত্র সঙ্গে নিন।',
    checkin: {
      'Front desk, ask for Aftershock': 'সামনের ডেস্কে Aftershock-এর কথা বলুন',
      'Main hall entrance, Shoreditch High St': 'প্রধান হলের প্রবেশপথ, Shoreditch High Street',
      'Reception, show your text message': 'রিসেপশনে আপনার টেক্সট মেসেজটি দেখান',
    },
  },
  so: {
    intro: (n, d) => `Salaan ${n}. Kani waa fariin toos ah oo laga soo diray magaca ilaaliyaha dhismahaaga. Caawa waxaad haysataa meel ammaan ah oo aad ku hoyato: ${d}.`,
    how: {
      provider_pickup: 'Baabuur ka yimid hoteelka ayaa kaa qaadi doona bannaanka dhismahaaga.',
      volunteer_lift: 'Darawal tabarucaad ah ayaa kaa qaadi doona bannaanka dhismahaaga.',
      none: 'Waad lugeyn kartaa, ama waxaad la socon kartaa qof aad aaminsan tahay.',
    },
    arrive: (c) => `Markaad gaarto: ${c}.`,
    close: 'Haddii aad si ammaan ah u sameyn karto, qaado daawooyinkaaga iyo dukumentiyadaada.',
    checkin: {
      'Front desk, ask for Aftershock': 'miiska soo dhaweynta, weydii Aftershock',
      'Main hall entrance, Shoreditch High St': 'albaabka hoolka weyn, Shoreditch High Street',
      'Reception, show your text message': 'soo dhaweynta, tus fariintaada qoraalka ah',
    },
  },
  es: {
    intro: (n, d) => `Hola, ${n}. Este es un mensaje automático en nombre del responsable de su edificio. Tiene un lugar seguro donde pasar esta noche: ${d}.`,
    how: {
      provider_pickup: 'Un coche del hotel le recogerá en la puerta de su edificio.',
      volunteer_lift: 'Un conductor voluntario le recogerá en la puerta de su edificio.',
      none: 'Puede ir caminando o con alguien de confianza.',
    },
    arrive: (c) => `Al llegar: ${c}.`,
    close: 'Si puede hacerlo de forma segura, lleve sus medicamentos y documentos.',
    checkin: {
      'Front desk, ask for Aftershock': 'en recepción, pregunte por Aftershock',
      'Main hall entrance, Shoreditch High St': 'entrada del salón principal, Shoreditch High Street',
      'Reception, show your text message': 'en recepción, muestre su mensaje de texto',
    },
  },
}

export const SCRIPT_LANGS = Object.keys(T) as ScriptLang[]

export function scriptLang(lang: string | null | undefined): ScriptLang {
  return (SCRIPT_LANGS as string[]).includes(lang ?? '') ? (lang as ScriptLang) : 'en'
}

export function arrivalScript(o: { name: string; destination: string; transport: string; checkin: string; language?: string }) {
  const t = T[scriptLang(o.language)]
  const how = t.how[(o.transport as Transport)] ?? t.how.none
  return [t.intro(o.name, o.destination), how, t.arrive(t.checkin[o.checkin] ?? o.checkin), t.close].join(' ')
}
