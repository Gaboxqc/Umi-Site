import { api } from '@/lib/api'
import type { UmiQuoteCreate, UmiWaitlistCreate } from '@/types/umi'

// Both answer an empty 201 on success.
export async function joinWaitlist(payload: UmiWaitlistCreate): Promise<void> {
  await api.post('/umi/waitlist', payload)
}

export async function requestQuote(payload: UmiQuoteCreate): Promise<void> {
  await api.post('/umi/quotes', payload)
}
