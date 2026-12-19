import type { en } from './en'

export type Lang = 'en' | 'es'

// The shape of a dictionary: every language must fill in every key of en.ts.
export type Dict = typeof en
