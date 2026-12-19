import { useLang } from '@/i18n/lang'

type Props = { label: string; picked: number; onPick: (i: number) => void }

// The clickable demo lines. Hero and "How it works" share the same pick.
export function DemoChips({ label, picked, onPick }: Props) {
  const { t } = useLang()
  return (
    <div role='group' aria-label={label} className='flex flex-wrap gap-2.5'>
      {t.demo.map((line, i) => (
        <button
          key={line.you}
          type='button'
          aria-pressed={i === picked}
          onClick={() => onPick(i)}
          className='border-chip text-ink hover:border-lilac aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-night min-h-11 cursor-pointer rounded-full border-2 bg-transparent px-4 py-2.5 text-[15px] font-semibold'
        >
          {line.you}
        </button>
      ))}
    </div>
  )
}
