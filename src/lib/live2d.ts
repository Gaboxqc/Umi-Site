// The hero's Live2D model on a canvas. Loaded only when the hero mounts (dynamic imports), so the
// ~600 KB renderer never blocks the first paint. Live2D's Cubism Core must be on the page before
// pixi-live2d-display/cubism4 is imported, so it is added as a plain script first.
// The model is Live2D Inc.'s free sample "Mao" (public/live2d/README.md), a stand-in until Umi's own
// commissioned model exists.

const BASE = import.meta.env.BASE_URL
const CORE_URL = `${BASE}live2d/live2dcubismcore.min.js`
export const MODEL_URL = `${BASE}live2d/mao/Mao.model3.json`
const MOUTH = 'ParamA' // Mao's lip-sync parameter (Mao.model3.json, group "LipSync")

export type Stage = {
  /** 0..1, read every frame: how open her mouth is. */
  setMouth: (open: number) => void
  /** Stop or restart drawing (off screen, hidden tab). */
  setRunning: (on: boolean) => void
  destroy: () => void
}

function loadCore(): Promise<void> {
  if ((window as { Live2DCubismCore?: unknown }).Live2DCubismCore) return Promise.resolve()
  return new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = CORE_URL
    s.onload = () => resolve()
    s.onerror = () => reject(new Error(`Could not load ${CORE_URL}`))
    document.head.appendChild(s)
  })
}

export async function createStage(host: HTMLElement): Promise<Stage> {
  await loadCore()
  const PIXI = await import('pixi.js')
  const { Live2DModel } = await import('pixi-live2d-display/cubism4')
  Live2DModel.registerTicker(PIXI.Ticker)

  const app = new PIXI.Application({
    resizeTo: host,
    backgroundAlpha: 0,
    antialias: true,
    autoDensity: true,
    resolution: Math.min(window.devicePixelRatio || 1, 2),
  })
  const canvas = app.view as HTMLCanvasElement
  canvas.setAttribute('aria-hidden', 'true')
  canvas.className = 'absolute inset-0 h-full w-full'
  host.appendChild(canvas)

  let model: InstanceType<typeof Live2DModel>
  try {
    model = await Live2DModel.from(MODEL_URL, { autoInteract: true })
  } catch (e) {
    app.destroy(true)
    throw e
  }
  app.stage.addChild(model as unknown as import('pixi.js').DisplayObject)

  // Frame her from the hat to the waist, right of centre on wide boxes (the action chip is top left,
  // the subtitle below her face).
  const natural = { w: model.width, h: model.height }
  function place() {
    const w = host.clientWidth
    const h = host.clientHeight
    const scale = (h * 2.1) / natural.h
    model.scale.set(scale)
    const x = w > h ? w * 0.64 : w * 0.5
    model.x = x - (natural.w * scale) / 2
    model.y = h * 0.02
  }
  place()
  const ro = new ResizeObserver(place)
  ro.observe(host)

  let mouth = 0
  let shown = 0
  const core = model.internalModel.coreModel as unknown as {
    setParameterValueById: (id: string, v: number) => void
  }
  // After motions and expressions have written their values, so the mouth always wins.
  model.internalModel.on('beforeModelUpdate', () => {
    shown += (mouth - shown) * 0.5
    core.setParameterValueById(MOUTH, shown)
  })

  return {
    setMouth: (v) => {
      mouth = Math.max(0, Math.min(1, v))
    },
    setRunning: (on) => (on ? app.start() : app.stop()),
    destroy: () => {
      ro.disconnect()
      app.destroy(true, { children: true })
    },
  }
}
