import { useLang } from '@/i18n/lang'
import { GITHUB_URL, GitHubIcon } from './icons'

export function OpenSource() {
  const { t } = useLang()
  return (
    <section id='open-source' className='px-5 pt-28 sm:px-8'>
      <div className='border-line mx-auto flex max-w-[1200px] flex-wrap items-end gap-x-14 gap-y-8 border-b pb-[72px]'>
        <div className='flex min-w-0 flex-[2_1_520px] flex-col gap-4'>
          <h2 className='font-display m-0 text-[34px] leading-[1.1] font-extrabold tracking-[-0.8px] sm:text-[44px]'>
            {t.openSource.title}
          </h2>
          <p className='text-muted m-0 max-w-[34em]'>{t.openSource.body}</p>
        </div>
        <a
          href={GITHUB_URL}
          className='bg-ink text-night hover:bg-lilac flex flex-none items-center gap-2.5 rounded-full px-[26px] py-[15px] font-semibold no-underline'
        >
          <GitHubIcon size={20} />
          {t.openSource.link}
        </a>
      </div>
    </section>
  )
}
