import { useMutation } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { joinWaitlist } from '@/services/umi.service'

// After this long without an answer, the form says the server is waking up.
export const SLOW_MS = 4000

export function useJoinWaitlist() {
  const mutation = useMutation({ mutationFn: joinWaitlist })
  const [slow, setSlow] = useState(false)

  useEffect(() => {
    if (!mutation.isPending) return
    const timer = window.setTimeout(() => setSlow(true), SLOW_MS)
    return () => {
      window.clearTimeout(timer)
      setSlow(false)
    }
  }, [mutation.isPending])

  return { ...mutation, slow }
}
