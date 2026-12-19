// Mirrors gabox-api's api/umi/models.py.

export type UmiLang = 'en' | 'es'

export type UmiWaitlistCreate = {
  email: string
  lang: UmiLang
  // Honeypot: hidden from people, so only a bot fills it in. gabox-api drops those.
  website?: string
}
