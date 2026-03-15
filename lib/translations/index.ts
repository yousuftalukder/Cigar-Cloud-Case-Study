import { en } from './en'
import { de } from './de'
import { bn } from './bn'

export type Language = 'en' | 'de' | 'bn'

export const translations = {
  en,
  de,
  bn,
}

export type TranslationKeys = typeof en
