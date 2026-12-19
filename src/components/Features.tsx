import { useLang } from '@/i18n/lang'

export function Features() {
  const { t } = useLang()
  return (
    <section id='what' className='bg-band px-5 py-24 sm:px-8'>
      <div className='mx-auto flex max-w-[1200px] flex-wrap gap-14'>
        <div className='min-w-0 flex-[1_1_320px]'>
          <h2 className='font-display m-0 mb-4 text-[34px] leading-[1.1] font-extrabold tracking-[-0.8px] sm:text-[44px]'>
            {t.features.title}
          </h2>
          <p className='text-muted m-0 max-w-[26em]'>{t.features.lead}</p>
        </div>
        <div className='grid min-w-0 flex-[2_1_560px] grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-x-12 gap-y-10'>
          {t.features.items.map((item) => (
            <div key={item.title}>
              <h3 className='font-display m-0 mb-2 text-[22px] font-extrabold'>{item.title}</h3>
              <p className='text-muted m-0'>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
