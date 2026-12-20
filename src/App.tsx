import { useEffect, useRef, useState } from 'react'
import { CustomBand } from '@/components/CustomBand'
import { Features } from '@/components/Features'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { HowItWorks } from '@/components/HowItWorks'
import { OpenSource } from '@/components/OpenSource'
import { Pricing } from '@/components/Pricing'
import { Quote } from '@/components/Quote'
import { Waitlist } from '@/components/Waitlist'
import { useLang } from '@/i18n/lang'
import * as voice from '@/lib/voice'

// How long her mouth moves after a demo line is picked when its voice clip can't play.
const TALK_MS = 2400

export default function App() {
  const { lang } = useLang()
  const [picked, setPicked] = useState(0)
  const [talking, setTalking] = useState(false)
  const talkTimer = useRef<number | undefined>(undefined)

  const turn = useRef(0)

  useEffect(
    () => () => {
      window.clearTimeout(talkTimer.current)
      voice.stop()
    },
    [],
  )

  // Picking a line (a click, so the browser lets her speak) plays her reply in her voice.
  function pick(i: number) {
    const mine = ++turn.current
    setPicked(i)
    setTalking(true)
    window.clearTimeout(talkTimer.current)
    voice
      .play(voice.clipUrl(lang, i))
      .then(() => {
        if (turn.current === mine) setTalking(false)
      })
      .catch(() => {
        if (turn.current === mine)
          talkTimer.current = window.setTimeout(() => setTalking(false), TALK_MS)
      })
  }

  return (
    <>
      <Header />
      <main>
        <Hero picked={picked} talking={talking} onPick={pick} />
        <Features />
        <HowItWorks picked={picked} onPick={pick} />
        <CustomBand />
        <OpenSource />
        <Pricing />
        <Quote />
        <Waitlist />
      </main>
      <Footer />
    </>
  )
}
