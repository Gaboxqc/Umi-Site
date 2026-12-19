import { useLang } from '@/i18n/lang'

export function Pricing() {
  const { t } = useLang()
  const { umi, custom, specs } = t.pricing
  const plan = 'flex min-w-0 flex-[1_1_340px] flex-col gap-[18px] rounded-[28px] p-9'
  const planName = 'font-display m-0 text-[26px] font-extrabold'
  const price = 'font-display m-0 text-5xl leading-none font-extrabold'

  return (
    <section id='pricing' className='px-5 pt-28 pb-24 sm:px-8'>
      <div className='mx-auto flex max-w-[1200px] flex-col gap-10'>
        <h2 className='font-display m-0 text-[34px] leading-[1.1] font-extrabold tracking-[-0.8px] sm:text-[44px]'>
          {t.pricing.title}
        </h2>
        <div className='flex flex-wrap items-stretch gap-6'>
          <div className={`${plan} bg-panel border-line border`}>
            <h3 className={planName}>{umi.name}</h3>
            <p className={price}>{umi.price}</p>
            <p className='text-muted m-0'>{umi.body}</p>
            <ul className='text-muted m-0 flex list-disc flex-col gap-1.5 pl-5'>
              {umi.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <a
              href='#waitlist'
              className='bg-ink text-night hover:bg-lilac mt-auto self-start rounded-full px-[26px] py-3.5 font-semibold no-underline'
            >
              {umi.cta}
            </a>
          </div>

          <div className={`${plan} bg-lilac text-night`}>
            <h3 className={planName}>{custom.name}</h3>
            <p className={price}>{custom.price}</p>
            <p className='text-lilac-ink m-0'>{custom.body}</p>
            <ul className='text-lilac-ink m-0 flex list-disc flex-col gap-1.5 pl-5'>
              {custom.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <a
              href='#waitlist'
              className='bg-night text-ink hover:bg-panel mt-auto self-start rounded-full px-[26px] py-3.5 font-semibold no-underline'
            >
              {custom.cta}
            </a>
          </div>

          <div className='border-chip flex min-w-0 flex-[1_1_260px] flex-col gap-3 rounded-[28px] border-2 border-dashed p-8'>
            <h3 className='font-display m-0 text-[22px] font-extrabold'>{specs.title}</h3>
            <dl className='m-0 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2.5 text-base'>
              {specs.rows.map((row) => (
                <div key={row.term} className='contents'>
                  <dt className='font-semibold'>{row.term}</dt>
                  <dd className='text-muted m-0'>{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className='text-muted m-0 text-[15px]'>{specs.note}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
