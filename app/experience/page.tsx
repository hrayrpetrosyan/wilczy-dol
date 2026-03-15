import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ExperienceContent } from '@/components/ExperienceContent'
import { getTranslations, t } from '@/lib/translations'
import { DEFAULT_LOCALE } from '@/lib/translations'

export function generateMetadata() {
  const translations = getTranslations(DEFAULT_LOCALE)
  return {
    title: t(translations, 'meta.experienceTitle'),
    description: t(translations, 'meta.experienceDescription'),
  }
}

export default function ExperiencePage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen relative">
      <div className="fixed inset-0 texture-overlay pointer-events-none" />
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <Header />
          <ExperienceContent />
          <Footer />
        </div>
      </div>
    </div>
  )
}
