import { useLang } from '@/i18n/lang'

type Props = { id: string; value: string; onChange: (value: string) => void }

// A field people never see: off screen, out of the tab order and hidden from
// screen readers, so only a bot fills it in. gabox-api drops those requests.
export function Honeypot({ id, value, onChange }: Props) {
  const { t } = useLang()
  return (
    <div aria-hidden='true' className='absolute -left-[9999px] h-px w-px overflow-hidden'>
      <label htmlFor={id}>{t.waitlist.honeypot}</label>
      <input
        id={id}
        name='website'
        type='text'
        tabIndex={-1}
        autoComplete='off'
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
