import { api } from '@/lib/api'
import type { UmiWaitlistCreate } from '@/types/umi'

// Always an empty 201 on success, whether the address is new or not.
export async function joinWaitlist(payload: UmiWaitlistCreate): Promise<void> {
  await api.post('/umi/waitlist', payload)
}
