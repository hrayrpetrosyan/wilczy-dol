import { Header } from '@/components/Header'
import { ReservationsContent } from '@/components/ReservationsContent'
import { getTranslations, t } from '@/lib/translations'
import { DEFAULT_LOCALE } from '@/lib/translations'

export function generateMetadata() {
  const translations = getTranslations(DEFAULT_LOCALE)
  return {
    title: t(translations, 'meta.reservationsTitle'),
    description: t(translations, 'meta.reservationsDescription'),
  }
}

export default function ReservationsPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col">
      <Header />
      <ReservationsContent />
    </div>
  )
}
