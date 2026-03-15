'use client'

import { useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { LANG_SEARCH_PARAM } from '@/lib/locale'
import type { Locale } from '@/lib/translations'

export function SetHtmlLang() {
  const searchParams = useSearchParams()

  useEffect(() => {
    if (typeof document === 'undefined') return
    const lang = searchParams.get(LANG_SEARCH_PARAM)
    const locale: Locale = lang === 'en' ? 'en' : 'pl'
    document.documentElement.lang = locale
  }, [searchParams])

  return null
}
