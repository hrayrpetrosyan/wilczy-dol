import Link from 'next/link'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import type { Locale } from '@/lib/translations'
import { t } from '@/lib/translations'

type Props = {
  locale: Locale
  translations: Record<string, string>
}

const navKeys = [
  { href: '/', key: 'header.navFeast' },
  { href: '/menu', key: 'header.navPotions' },
  { href: '/menu#legends', key: 'header.navChronicles' },
  { href: '/experience', key: 'header.navLair' },
] as const

export function Header({ locale, translations }: Props) {
  const _t = (key: string) => t(translations, key)
  return (
    <header className="fixed top-0 z-50 w-full flex items-center justify-between whitespace-nowrap border-b border-white/10 bg-background-dark/80 backdrop-blur-md px-6 md:px-20 py-4">
      <Link href="/" className="flex items-center gap-3 text-primary">
        <span className="material-symbols-outlined text-3xl">shield_moon</span>
        <h2 className="text-slate-100 text-xl font-bold leading-tight tracking-tight italic">
          {_t('header.brand')}
        </h2>
      </Link>
      <div className="flex flex-1 justify-end gap-6 items-center">
        <nav className="hidden lg:flex items-center gap-8">
          {navKeys.map(({ href, key }) => (
            <Link
              key={key}
              href={href}
              className="text-slate-300 hover:text-primary transition-colors text-sm font-medium uppercase tracking-widest"
            >
              {_t(key)}
            </Link>
          ))}
        </nav>
        <LanguageSwitcher currentLocale={locale} />
        <Link
          href="/reservations"
          className="flex min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded bg-primary hover:bg-primary/90 text-background-dark h-11 px-6 text-sm font-bold uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(236,156,19,0.3)]"
        >
          <span className="truncate">{_t('header.secureTable')}</span>
        </Link>
      </div>
    </header>
  )
}
