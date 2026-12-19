import { createContext, useContext } from 'react'
import { en } from './en'
import { es } from './es'
import type { Dict, Lang } from './types'

export const dictionaries: Record<Lang, Dict> = { en, es }

export const LANG_KEY = 'umi-lang'

// First visit: Spanish if the browser asks for Spanish, else English. After that, the saved choice.
export function initialLang(): Lang {
  const saved = localStorage.getItem(LANG_KEY)
  if (saved === 'en' || saved === 'es') return saved
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export type LangState = { lang: Lang; t: Dict; setLang: (lang: Lang) => void }

export const LangContext = createContext<LangState | null>(null)

export function useLang(): LangState {
  const value = useContext(LangContext)
  if (!value) throw new Error('useLang must be used inside <LangProvider>')
  return value
}
