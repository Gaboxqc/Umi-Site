import { useEffect, useState, type ReactNode } from 'react'
import { LANG_KEY, LangContext, dictionaries, initialLang } from './lang'
import type { Lang } from './types'

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)
  const t = dictionaries[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [lang, t])

  function setLang(next: Lang) {
    localStorage.setItem(LANG_KEY, next)
    setLangState(next)
  }

  return <LangContext.Provider value={{ lang, t, setLang }}>{children}</LangContext.Provider>
}
