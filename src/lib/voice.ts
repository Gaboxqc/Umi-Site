// Umi's recorded demo replies (public/voice/, made with her real voice on Gabox's PC). One clip plays
// at a time; level() is its loudness right now, 0..1, which drives the model's mouth.
import type { Lang } from '@/i18n/types'

// Demo lines 2 and 3 have the same text in both languages, so Spanish reuses the English clip.
const SHARED = new Set([2, 3])

export function clipUrl(lang: Lang, line: number): string {
  const l = lang === 'es' && !SHARED.has(line) ? 'es' : 'en'
  return `${import.meta.env.BASE_URL}voice/${l}_${line}.mp3`
}

let ctx: AudioContext | undefined
let analyser: AnalyserNode | undefined
let current: AudioBufferSourceNode | undefined
const buffers = new Map<string, Promise<AudioBuffer>>()
const samples = new Float32Array(1024)

function audio(): { ctx: AudioContext; analyser: AnalyserNode } {
  if (!ctx || !analyser) {
    ctx = new AudioContext()
    analyser = ctx.createAnalyser()
    analyser.fftSize = samples.length
    analyser.connect(ctx.destination)
  }
  return { ctx, analyser }
}

function load(url: string): Promise<AudioBuffer> {
  let p = buffers.get(url)
  if (!p) {
    p = fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`${url}: ${r.status}`)
        return r.arrayBuffer()
      })
      .then((b) => audio().ctx.decodeAudioData(b))
    p.catch(() => buffers.delete(url))
    buffers.set(url, p)
  }
  return p
}

export function stop(): void {
  try {
    current?.stop()
  } catch {
    // already ended
  }
  current = undefined
}

/** Plays the clip; resolves when it ends (or is replaced). Rejects if the clip can't be loaded. */
export async function play(url: string): Promise<void> {
  const { ctx, analyser } = audio()
  if (ctx.state === 'suspended') await ctx.resume()
  stop()
  const buffer = await load(url)
  const src = ctx.createBufferSource()
  src.buffer = buffer
  src.connect(analyser)
  current = src
  await new Promise<void>((resolve) => {
    src.onended = () => resolve()
    src.start()
  })
  if (current === src) current = undefined
}

export function playing(): boolean {
  return current !== undefined
}

export function level(): number {
  if (!analyser || !current) return 0
  analyser.getFloatTimeDomainData(samples)
  let sum = 0
  for (const s of samples) sum += s * s
  const rms = Math.sqrt(sum / samples.length)
  return Math.min(1, rms * 6)
}
