import { useLang } from '@/i18n/lang'
import { DemoChips } from './DemoChips'

const WAVE = [
  [20, 16],
  [12, 32],
  [4, 48],
  [16, 24],
  [8, 40],
  [22, 12],
  [10, 36],
  [2, 52],
  [14, 28],
  [20, 16],
  [6, 44],
  [16, 24],
  [10, 36],
  [22, 12],
  [12, 32],
  [18, 20],
  [24, 8],
  [22, 12],
  [25, 6],
]

type Props = { picked: number; onPick: (i: number) => void }

// The live trace of the picked line: what she heard, what she did, what she said.
export function HowItWorks({ picked, onPick }: Props) {
  const { t } = useLang()
  const line = t.demo[picked]
  const card = 'bg-panel border-line flex flex-col gap-[18px] rounded-3xl border p-7'
  const cardTitle = 'font-display m-0 text-[22px] font-extrabold'
  const note = 'text-muted mt-auto mb-0 text-[15px]'

  return (
    <section id='how' className='px-5 py-28 sm:px-8'>
      <div className='mx-auto flex max-w-[1200px] flex-col gap-9'>
        <div className='flex max-w-[760px] flex-col gap-4'>
          <h2 className='font-display m-0 text-[34px] leading-[1.12] font-extrabold tracking-[-0.8px] sm:text-[44px]'>
            {t.how.titleBefore}
            {line.you}
            {t.how.titleAfter}
          </h2>
          <p className='text-muted m-0'>{t.how.lead}</p>
        </div>
        <DemoChips label={t.how.group} picked={picked} onPick={onPick} />
        <ol
          aria-live='polite'
          className='m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-5 p-0'
        >
          <li className={card}>
            <h3 className={cardTitle}>{t.how.heard}</h3>
            <svg
              className='wave'
              aria-hidden='true'
              width='100%'
              height='56'
              viewBox='0 0 260 56'
              preserveAspectRatio='none'
              fill='#FF7A90'
            >
              {WAVE.map(([y, h], i) => (
                <rect key={i} x={i * 14} y={y} width='6' height={h} rx='3' />
              ))}
            </svg>
            <p className='font-display text-ink m-0 text-[26px] leading-[1.3] font-medium'>
              "{line.heard}"
            </p>
            <p className={note}>{t.how.heardNote}</p>
          </li>

          <li className={card}>
            <h3 className={cardTitle}>{line.didTitle}</h3>
            <ul className='m-0 flex list-none flex-col gap-2 p-0'>
              {line.rows.map((row) => (
                <li
                  key={row.label}
                  className={`flex items-center justify-between gap-3 rounded-[14px] px-3.5 py-3 text-base ${
                    row.hit ? 'bg-strawberry text-night' : 'bg-panel-row text-muted'
                  }`}
                >
                  <span className='font-semibold'>{row.label}</span>
                  <span className='text-right text-sm'>{row.state}</span>
                </li>
              ))}
            </ul>
            <p className={note}>{line.didNote}</p>
          </li>

          <li className={card}>
            <div className='flex flex-wrap items-center justify-between gap-3'>
              <h3 className={cardTitle}>{t.how.answered}</h3>
              <span className='bg-lilac text-night rounded-full px-3 py-1 text-sm font-semibold'>
                {t.how.face}: {line.mood}
              </span>
            </div>
            <p className='subtitle font-display bg-night-deep m-0 rounded-2xl px-5 py-[22px] text-center text-[22px] leading-[1.3] font-extrabold text-white'>
              {line.umi}
            </p>
            <p className={note}>{t.how.answeredNote}</p>
          </li>
        </ol>
      </div>
    </section>
  )
}
