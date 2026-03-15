'use client'

import { useRouter, usePathname } from 'next/navigation'
import type { Locale } from '@/lib/translations'
import { LANG_SEARCH_PARAM } from '@/lib/locale'

type Props = { currentLocale: Locale }

export function LanguageSwitcher({ currentLocale }: Props) {
  const router = useRouter()
  const pathname = usePathname()

  function switchTo(locale: Locale) {
    if (locale === currentLocale) return
    const url = locale === 'pl' ? pathname : `${pathname}?${LANG_SEARCH_PARAM}=${locale}`
    router.push(url)
  }

  return (
    <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 p-0.5">
      <button
        type="button"
        onClick={() => switchTo('pl')}
        aria-label="Polski"
        className={`rounded-md px-2.5 py-1 text-xs font-bold uppercase tracking-wider transition-colors ${
          currentLocale === 'pl'
            ? 'bg-primary text-background-dark'
            : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        PL
      </button>
      <span className="text-slate-500" aria-hidden>
        |
      </span>
      <button
        type="button"
        onClick={() => switchTo('en')}
        aria-label="English"
        className={`rounded-md px-2.5 py-1 text-xs font-bold uppercase tracking-wider transition-colors ${
          currentLocale === 'en'
            ? 'bg-primary text-background-dark'
            : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        EN
      </button>
    </div>
  )
}
