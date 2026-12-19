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

// How long her mouth moves after a demo line is picked.
const TALK_MS = 2400

export default function App() {
  const [picked, setPicked] = useState(0)
  const [talking, setTalking] = useState(false)
  const talkTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(talkTimer.current), [])

  function pick(i: number) {
    setPicked(i)
    setTalking(true)
    window.clearTimeout(talkTimer.current)
    talkTimer.current = window.setTimeout(() => setTalking(false), TALK_MS)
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
