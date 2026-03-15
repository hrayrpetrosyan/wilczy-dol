import { Header } from '@/components/Header'
import { MenuContent } from '@/components/MenuContent'
import { getTranslations, t } from '@/lib/translations'
import { DEFAULT_LOCALE } from '@/lib/translations'

export function generateMetadata() {
  const translations = getTranslations(DEFAULT_LOCALE)
  return {
    title: t(translations, 'meta.menuTitle'),
    description: t(translations, 'meta.menuDescription'),
  }
}

export default function MenuPage() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden candle-shadow">
      <div className="layout-container flex h-full grow flex-col">
        <Header />
        <MenuContent />
      </div>
    </div>
  )
}
