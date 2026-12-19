import { useLang } from '@/i18n/lang'

export function CustomBand() {
  const { t } = useLang()
  return (
    <section className='bg-lilac text-night px-5 py-24 sm:px-8'>
      <div className='mx-auto flex max-w-[1200px] flex-wrap gap-14'>
        <div className='min-w-0 flex-[1_1_340px]'>
          <h2 className='font-display m-0 mb-4 text-[34px] leading-[1.1] font-extrabold tracking-[-0.8px] sm:text-[44px]'>
            {t.custom.title}
          </h2>
          <p className='text-lilac-ink m-0 max-w-[26em]'>{t.custom.lead}</p>
        </div>
        <ol className='m-0 flex min-w-0 flex-[2_1_560px] list-none flex-col gap-7 p-0'>
          {t.custom.steps.map((step, i) => (
            <li key={step.title} className='flex items-baseline gap-6'>
              <span
                aria-hidden='true'
                className='font-display text-berry flex-[0_0_32px] text-[32px] font-extrabold'
              >
                {i + 1}
              </span>
              <div>
                <h3 className='font-display m-0 mb-1.5 text-[22px] font-extrabold'>{step.title}</h3>
                <p className='text-lilac-ink m-0'>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
