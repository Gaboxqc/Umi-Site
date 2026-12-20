import { useEffect, useRef, useState } from 'react'
import type { Stage } from '@/lib/live2d'
import * as voice from '@/lib/voice'
import { UmiFigure } from './UmiFigure'

function canUseWebGL(): boolean {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

type Props = { label: string; talking: boolean }

// The hero's character: the Live2D example model once it has loaded, the drawn stand-in before that
// (and for good if WebGL or the model is unavailable). Her mouth follows the voice clip that is playing,
// or moves on its own while `talking` when there is no clip.
export function HeroFigure({ label, talking }: Props) {
  const host = useRef<HTMLDivElement>(null)
  const stage = useRef<Stage | null>(null)
  const talkingRef = useRef(talking)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    talkingRef.current = talking
  }, [talking])

  useEffect(() => {
    const el = host.current
    if (!el || !canUseWebGL()) return
    let gone = false
    let frame = 0
    let seen: IntersectionObserver | undefined

    import('@/lib/live2d')
      .then(({ createStage }) => createStage(el))
      .then((s) => {
        if (gone) return s.destroy()
        stage.current = s
        setReady(true)
        // Don't draw while the hero is off screen.
        seen = new IntersectionObserver(([e]) => s.setRunning(e.isIntersecting))
        seen.observe(el)
        const tick = (t: number) => {
          let open = 0
          if (voice.playing()) open = voice.level()
          else if (talkingRef.current) open = 0.35 + 0.35 * Math.sin(t / 70) * Math.sin(t / 190)
          s.setMouth(open)
          frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      })
      .catch((e: unknown) => console.warn('Live2D model not shown:', e))

    return () => {
      gone = true
      cancelAnimationFrame(frame)
      seen?.disconnect()
      stage.current?.destroy()
      stage.current = null
    }
  }, [])

  return (
    <>
      {!ready && <UmiFigure label={label} talking={talking} />}
      <div
        ref={host}
        role={ready ? 'img' : undefined}
        aria-label={ready ? label : undefined}
        className='absolute inset-0'
      />
    </>
  )
}
