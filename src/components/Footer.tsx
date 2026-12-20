import { useLang } from '@/i18n/lang'
import { GITHUB_URL, Logo } from './icons'

export function Footer() {
  const { t } = useLang()
  return (
    <footer className='text-muted mx-auto flex max-w-[1264px] flex-wrap justify-between gap-4 px-5 pt-10 pb-14 text-[15px] sm:px-8'>
      <span className='font-display text-ink flex items-center gap-2.5 text-[22px] font-extrabold'>
        <Logo width={16} height={29} />
        umi
      </span>
      <span>
        {t.footer.madeFor} {t.footer.contact}.{' '}
        <a href={GITHUB_URL} className='text-strawberry hover:text-strawberry-soft'>
          {t.footer.source}
        </a>
      </span>
      <span className='basis-full text-[13px]'>{t.footer.live2d}</span>
    </footer>
  )
}
