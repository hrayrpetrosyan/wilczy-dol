import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Newsreader } from 'next/font/google'
import './globals.css'
import { getTranslations, t } from '@/lib/translations'
import { DEFAULT_LOCALE } from '@/lib/translations'
import { SetHtmlLang } from '@/components/SetHtmlLang'
import { PasswordGate } from '@/components/PasswordGate'
import { LocaleProvider } from '@/lib/LocaleContext'

const newsreader = Newsreader({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-newsreader',
})

export const metadata: Metadata = {
  title: t(getTranslations(DEFAULT_LOCALE), 'meta.homeTitle'),
  description: t(getTranslations(DEFAULT_LOCALE), 'meta.homeDescription'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pl" className="dark" suppressHydrationWarning>
      <body
        className={`${newsreader.variable} bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 antialiased overflow-x-hidden`}
      >
        <Suspense fallback={null}>
          <SetHtmlLang />
        </Suspense>
        <PasswordGate>
          <Suspense fallback={null}>
            <LocaleProvider>{children}</LocaleProvider>
          </Suspense>
        </PasswordGate>
      </body>
    </html>
  )
}
