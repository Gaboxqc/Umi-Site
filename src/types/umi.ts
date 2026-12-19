// Mirrors gabox-api's api/umi/models.py.

export type UmiLang = 'en' | 'es'

export type UmiWaitlistCreate = {
  email: string
  lang: UmiLang
  // Honeypot: hidden from people, so only a bot fills it in. gabox-api drops those.
  website?: string
}

export type UmiQuoteCreate = {
  name: string
  email: string
  // Who the companion should be, in their own words.
  description: string
  // Free text, e.g. "Spanish and Japanese".
  languages: string
  lang: UmiLang
  website?: string
}
