import Link from 'next/link'
import { t } from '@/lib/translations'

type Props = { translations: Record<string, string> }

export function Footer({ translations }: Props) {
  const _t = (key: string) => t(translations, key)
  return (
    <footer className="bg-background-dark border-t border-white/10 py-12 px-6 md:px-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 text-center md:text-left">
        <div className="space-y-4">
          <div className="flex items-center justify-center md:justify-start gap-2 text-primary">
            <span className="material-symbols-outlined">shield</span>
            <h4 className="font-bold italic text-xl">Wilczy Dół</h4>
          </div>
          <p className="text-slate-500 text-sm italic">{_t('footer.tagline')}</p>
        </div>
        <div className="space-y-4">
          <h5 className="text-slate-100 font-bold uppercase tracking-widest text-xs">
            {_t('footer.findLair')}
          </h5>
          <p className="text-slate-400 text-sm whitespace-pre-line">{_t('footer.address')}</p>
        </div>
        <div className="space-y-4">
          <h5 className="text-slate-100 font-bold uppercase tracking-widest text-xs">
            {_t('footer.openingBells')}
          </h5>
          <p className="text-slate-400 text-sm whitespace-pre-line">{_t('footer.hours')}</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600 uppercase tracking-widest">
        <p>{_t('footer.copyright')}</p>
        <div className="flex gap-6">
          <Link href="#" className="hover:text-primary transition-colors">
            {_t('footer.privacy')}
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            {_t('footer.tavernRules')}
          </Link>
        </div>
      </div>
    </footer>
  )
}
