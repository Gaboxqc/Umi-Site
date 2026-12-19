import { useMutation } from '@tanstack/react-query'
import { joinWaitlist } from '@/services/umi.service'
import { useSlow } from './useSlow'

export function useJoinWaitlist() {
  const mutation = useMutation({ mutationFn: joinWaitlist })
  return { ...mutation, slow: useSlow(mutation.isPending) }
}
