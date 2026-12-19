import { useState, type FormEvent } from 'react'
import { useJoinWaitlist } from '@/hooks/useJoinWaitlist'
import { useLang } from '@/i18n/lang'

export function Waitlist() {
  const { lang, t } = useLang()
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('')
  const join = useJoinWaitlist()

  function submit(event: FormEvent) {
    event.preventDefault()
    join.mutate({ email, lang, website: website || undefined })
  }

  return (
    <section id='waitlist' className='bg-band px-5 py-24 sm:px-8'>
      <div className='mx-auto flex max-w-[1200px] flex-wrap gap-14'>
        <div className='flex min-w-0 flex-[1_1_420px] flex-col gap-5'>
          <h2 className='font-display m-0 text-[34px] leading-[1.1] font-extrabold tracking-[-0.8px] sm:text-[44px]'>
            {t.waitlist.title}
          </h2>
          <p className='text-muted m-0 max-w-[26em]'>{t.waitlist.lead}</p>
          {join.isSuccess ? (
            <p role='status' className='font-display text-ink m-0 text-2xl font-extrabold'>
              {t.waitlist.joined}
            </p>
          ) : (
            <form onSubmit={submit} className='flex flex-col gap-3'>
              <div className='flex flex-wrap items-end gap-3'>
                <div className='flex flex-[1_1_260px] flex-col gap-1.5'>
                  <label htmlFor='email' className='text-[15px] font-semibold'>
                    {t.waitlist.email}
                  </label>
                  <input
                    id='email'
                    type='email'
                    required
                    autoComplete='email'
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder={t.waitlist.placeholder}
                    aria-describedby='waitlist-feedback'
                    className='border-chip bg-night text-ink placeholder:text-placeholder rounded-[14px] border-2 px-4 py-3 text-[17px]'
                  />
                </div>
                {/* Honeypot: off screen and out of the tab order, so only a bot fills it in. */}
                <div
                  aria-hidden='true'
                  className='absolute -left-[9999px] h-px w-px overflow-hidden'
                >
                  <label htmlFor='website'>{t.waitlist.honeypot}</label>
                  <input
                    id='website'
                    name='website'
                    type='text'
                    tabIndex={-1}
                    autoComplete='off'
                    value={website}
                    onChange={(event) => setWebsite(event.target.value)}
                  />
                </div>
                <button
                  type='submit'
                  disabled={join.isPending}
                  className='bg-strawberry text-night hover:bg-strawberry-soft min-h-[52px] cursor-pointer rounded-full border-0 px-7 py-3.5 font-semibold disabled:cursor-wait disabled:opacity-70'
                >
                  {join.isPending ? t.waitlist.sending : t.waitlist.submit}
                </button>
              </div>
              <div id='waitlist-feedback' aria-live='polite' className='text-[15px]'>
                {join.isPending && join.slow && <p className='text-muted m-0'>{t.waitlist.slow}</p>}
                {join.isError && <p className='text-strawberry m-0'>{t.waitlist.error}</p>}
              </div>
            </form>
          )}
        </div>

        <div className='flex min-w-0 flex-[1_1_420px] flex-col gap-1'>
          <h3 className='font-display m-0 mb-2 text-[22px] font-extrabold'>{t.faq.title}</h3>
          {t.faq.items.map((item, i) => (
            <details
              key={item.q}
              className={`border-line border-t-2 py-3.5 ${i === t.faq.items.length - 1 ? 'border-b-2' : ''}`}
            >
              <summary className='flex min-h-7 justify-between gap-4 font-semibold'>
                {item.q}
                <span aria-hidden='true' className='plus text-strawberry text-2xl leading-none'>
                  +
                </span>
              </summary>
              <p className='text-muted mt-2.5 mb-0'>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
