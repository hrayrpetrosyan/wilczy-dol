'use client'

import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { useSearchParams } from 'next/navigation'
import type { Locale } from '@/lib/translations'
import { getTranslations, t } from '@/lib/translations'
import { getLocaleFromSearchParams } from '@/lib/locale'
import { DEFAULT_LOCALE } from '@/lib/translations'

type LocaleContextValue = {
  locale: Locale
  t: (key: string) => string
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const searchParams = useSearchParams()
  const value = useMemo<LocaleContextValue>(() => {
    const params: Record<string, string> = {}
    searchParams.forEach((v, k) => {
      params[k] = v
    })
    const locale = getLocaleFromSearchParams(params)
    const translations = getTranslations(locale)
    return {
      locale,
      t: (key: string) => t(translations, key),
    }
  }, [searchParams])

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  )
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext)
  if (!ctx) {
    const translations = getTranslations(DEFAULT_LOCALE)
    return {
      locale: DEFAULT_LOCALE,
      t: (key: string) => t(translations, key),
    }
  }
  return ctx
}
