import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { HomeContent } from '@/components/HomeContent'
import { getTranslations, t } from '@/lib/translations'
import { DEFAULT_LOCALE } from '@/lib/translations'

export function generateMetadata() {
  const translations = getTranslations(DEFAULT_LOCALE)
  return {
    title: t(translations, 'meta.homeTitle'),
    description: t(translations, 'meta.homeDescription'),
  }
}

export default function Home() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root">
      <div className="layout-container flex h-full grow flex-col">
        <Header />
        <HomeContent />
        <Footer />
      </div>
    </div>
  )
}
