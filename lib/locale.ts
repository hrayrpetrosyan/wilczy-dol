import type { Locale } from './translations'
import { DEFAULT_LOCALE } from './translations'

export const LANG_SEARCH_PARAM = 'lang'

export function getLocaleFromSearchParams(
  searchParams: { [key: string]: string | string[] | undefined } | null | undefined
): Locale {
  if (!searchParams) return DEFAULT_LOCALE
  const lang = searchParams[LANG_SEARCH_PARAM]
  const value = Array.isArray(lang) ? lang[0] : lang
  if (value === 'en' || value === 'pl') return value
  return DEFAULT_LOCALE
}
