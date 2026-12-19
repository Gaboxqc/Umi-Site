import { useMutation } from '@tanstack/react-query'
import { requestQuote } from '@/services/umi.service'
import { useSlow } from './useSlow'

export function useRequestQuote() {
  const mutation = useMutation({ mutationFn: requestQuote })
  return { ...mutation, slow: useSlow(mutation.isPending) }
}
