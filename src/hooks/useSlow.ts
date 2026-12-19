import { useEffect, useState } from 'react'

// After this long without an answer, a form says the server is waking up.
export const SLOW_MS = 4000

// True once `pending` has lasted SLOW_MS; false again when it ends.
export function useSlow(pending: boolean): boolean {
  const [slow, setSlow] = useState(false)

  useEffect(() => {
    if (!pending) return
    const timer = window.setTimeout(() => setSlow(true), SLOW_MS)
    return () => {
      window.clearTimeout(timer)
      setSlow(false)
    }
  }, [pending])

  return slow
}
