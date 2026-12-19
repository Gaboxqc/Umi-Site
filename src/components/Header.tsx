import { useLang } from '@/i18n/lang'
import type { Lang } from '@/i18n/types'
import { GITHUB_URL, GitHubIcon, Logo } from './icons'

const LANGS: { code: Lang; short: string; name: string }[] = [
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'es', short: 'ES', name: 'Español' },
]

export function Header() {
  const { lang, t, setLang } = useLang()
  const link = 'text-ink no-underline hover:text-strawberry-soft'

  return (
    <header className='mx-auto flex max-w-[1264px] flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-8'>
      <a
        href='#top'
        aria-label={t.header.home}
        className='font-display text-ink flex items-center gap-3 text-[30px] font-extrabold tracking-[-0.5px] no-underline'
      >
        <Logo width={22} height={40} />
        <span>umi</span>
      </a>
      <nav
        aria-label={t.header.nav}
        className='flex flex-wrap items-center gap-x-7 gap-y-3 text-base'
      >
        <a href='#what' className={link}>
          {t.header.what}
        </a>
        <a href='#how' className={link}>
          {t.header.how}
        </a>
        <a href='#pricing' className={link}>
          {t.header.pricing}
        </a>
        <a href={GITHUB_URL} className={`${link} flex items-center gap-1.5`}>
          <GitHubIcon size={18} />
          {t.header.github}
        </a>
        <div
          role='group'
          aria-label={t.header.language}
          className='border-chip flex rounded-full border-2 p-0.5'
        >
          {LANGS.map((l) => (
            <button
              key={l.code}
              type='button'
              lang={l.code}
              aria-label={l.name}
              aria-pressed={lang === l.code}
              onClick={() => setLang(l.code)}
              className='text-muted aria-pressed:bg-ink aria-pressed:text-night min-h-9 min-w-11 cursor-pointer rounded-full px-3 text-sm font-semibold'
            >
              {l.short}
            </button>
          ))}
        </div>
        <a
          href='#waitlist'
          className='bg-strawberry text-night hover:bg-strawberry-soft rounded-full px-5 py-[11px] font-semibold no-underline'
        >
          {t.header.join}
        </a>
      </nav>
    </header>
  )
}
