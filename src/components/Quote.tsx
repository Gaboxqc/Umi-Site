import { useState, type FormEvent } from 'react'
import { useRequestQuote } from '@/hooks/useRequestQuote'
import { useLang } from '@/i18n/lang'
import { Honeypot } from './Honeypot'

const field =
  'border-chip bg-night text-ink placeholder:text-placeholder w-full rounded-[14px] border-2 px-4 py-3 text-[17px]'
const label = 'text-[15px] font-semibold'

// The quote request for a custom companion. "Ask for a quote" in Pricing links here.
export function Quote() {
  const { lang, t } = useLang()
  const [form, setForm] = useState({ name: '', email: '', description: '', languages: '' })
  const [website, setWebsite] = useState('')
  const quote = useRequestQuote()

  function set(key: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    quote.mutate({ ...form, lang, website: website || undefined })
  }

  return (
    <section id='quote' className='px-5 pb-24 sm:px-8'>
      <div className='bg-panel border-line mx-auto flex max-w-[1200px] flex-wrap gap-x-14 gap-y-8 rounded-[28px] border p-8 sm:p-12'>
        <div className='flex min-w-0 flex-[1_1_320px] flex-col gap-4'>
          <h2 className='font-display m-0 text-[30px] leading-[1.1] font-extrabold tracking-[-0.6px] sm:text-[38px]'>
            {t.quote.title}
          </h2>
          <p className='text-muted m-0 max-w-[28em]'>{t.quote.lead}</p>
        </div>

        <div className='min-w-0 flex-[2_1_480px]'>
          {quote.isSuccess ? (
            <p role='status' className='font-display text-ink m-0 text-2xl font-extrabold'>
              {t.quote.sent}
            </p>
          ) : (
            <form onSubmit={submit} className='flex flex-col gap-4'>
              <div className='flex flex-wrap gap-4'>
                <div className='flex min-w-0 flex-[1_1_220px] flex-col gap-1.5'>
                  <label htmlFor='quote-name' className={label}>
                    {t.quote.name}
                  </label>
                  <input
                    id='quote-name'
                    required
                    maxLength={100}
                    autoComplete='name'
                    value={form.name}
                    onChange={(event) => set('name', event.target.value)}
                    className={field}
                  />
                </div>
                <div className='flex min-w-0 flex-[1_1_220px] flex-col gap-1.5'>
                  <label htmlFor='quote-email' className={label}>
                    {t.quote.email}
                  </label>
                  <input
                    id='quote-email'
                    type='email'
                    required
                    maxLength={254}
                    autoComplete='email'
                    placeholder={t.quote.emailPlaceholder}
                    value={form.email}
                    onChange={(event) => set('email', event.target.value)}
                    className={field}
                  />
                </div>
              </div>
              <div className='flex flex-col gap-1.5'>
                <label htmlFor='quote-description' className={label}>
                  {t.quote.description}
                </label>
                <textarea
                  id='quote-description'
                  required
                  rows={4}
                  maxLength={2000}
                  aria-describedby='quote-description-hint'
                  value={form.description}
                  onChange={(event) => set('description', event.target.value)}
                  className={`${field} resize-y`}
                />
                <p id='quote-description-hint' className='text-muted m-0 text-[15px]'>
                  {t.quote.descriptionHint}
                </p>
              </div>
              <div className='flex flex-col gap-1.5'>
                <label htmlFor='quote-languages' className={label}>
                  {t.quote.languages}
                </label>
                <input
                  id='quote-languages'
                  required
                  maxLength={200}
                  placeholder={t.quote.languagesPlaceholder}
                  value={form.languages}
                  onChange={(event) => set('languages', event.target.value)}
                  className={field}
                />
              </div>
              <Honeypot id='quote-website' value={website} onChange={setWebsite} />
              <div className='flex flex-wrap items-center gap-4'>
                <button
                  type='submit'
                  disabled={quote.isPending}
                  className='bg-strawberry text-night hover:bg-strawberry-soft min-h-[52px] cursor-pointer rounded-full border-0 px-7 py-3.5 font-semibold disabled:cursor-wait disabled:opacity-70'
                >
                  {quote.isPending ? t.quote.sending : t.quote.submit}
                </button>
                <div aria-live='polite' className='text-[15px]'>
                  {quote.isPending && quote.slow && (
                    <p className='text-muted m-0'>{t.quote.slow}</p>
                  )}
                  {quote.isError && <p className='text-strawberry m-0'>{t.quote.error}</p>}
                </div>
              </div>
              <p className='text-muted m-0 text-[13px]'>{t.privacy}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
