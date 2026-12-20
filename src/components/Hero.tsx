import { useLang } from '@/i18n/lang'
import { DemoChips } from './DemoChips'
import { HeroFigure } from './HeroFigure'

type Props = { picked: number; talking: boolean; onPick: (i: number) => void }

export function Hero({ picked, talking, onPick }: Props) {
  const { t } = useLang()
  const line = t.demo[picked]

  return (
    <section
      id='top'
      className='mx-auto flex max-w-[1264px] flex-wrap items-center gap-14 px-5 pt-10 pb-20 sm:px-8 sm:pb-28'
    >
      <div className='flex min-w-0 flex-[1_1_400px] flex-col gap-6'>
        <h1 className='font-display m-0 text-[44px] leading-[1.04] font-extrabold tracking-[-1.5px] sm:text-[64px]'>
          {t.hero.title}
        </h1>
        <p className='text-muted m-0 max-w-[30em] text-xl'>{t.hero.lead}</p>
        <div className='flex flex-wrap items-center gap-3.5'>
          <a
            href='#waitlist'
            className='bg-strawberry text-night hover:bg-strawberry-soft rounded-full px-7 py-[15px] font-semibold no-underline'
          >
            {t.hero.join}
          </a>
          <a
            href='#how'
            className='text-ink hover:text-strawberry-soft px-2 py-[15px] font-semibold'
          >
            {t.hero.see}
          </a>
        </div>
      </div>

      <div className='flex min-w-0 flex-[1_1_520px] flex-col gap-4'>
        <div className='border-line bg-night-deep relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] rounded-[28px] border'>
          <HeroFigure label={t.hero.figure} talking={talking} />
          <div className='rain pointer-events-none absolute inset-0' aria-hidden='true' />
          <div
            aria-live='polite'
            className='bg-ink text-night absolute top-5 left-5 flex items-center gap-2 rounded-full py-2 pr-4 pl-3 text-[15px] font-semibold'
          >
            <svg
              aria-hidden='true'
              width='18'
              height='18'
              viewBox='0 0 24 24'
              fill='none'
              stroke='#B3264A'
              strokeWidth='2.5'
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <path d='M20 6 9 17l-5-5' />
            </svg>
            <span>{line.action}</span>
          </div>
          <div className='absolute right-0 bottom-6 left-0 flex flex-col items-center gap-1.5 px-7 text-center'>
            <p className='text-lilac m-0 text-base font-semibold'>
              {t.hero.you}: {line.you}
            </p>
            <p className='subtitle font-display m-0 max-w-[22em] text-xl leading-[1.25] font-extrabold text-white sm:text-[27px]'>
              {line.umi}
            </p>
          </div>
        </div>
        <p className='text-muted m-0 -mt-1 text-[13px]'>{t.hero.modelNote}</p>
        <p className='text-muted m-0 text-[15px]'>{t.hero.tryLine}</p>
        <DemoChips label={t.hero.tryGroup} picked={picked} onPick={onPick} />
      </div>
    </section>
  )
}
