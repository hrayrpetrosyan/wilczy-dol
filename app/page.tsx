import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { getLocaleFromSearchParams } from '@/lib/locale'
import { getTranslations, t } from '@/lib/translations'

const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBOgyjcqGVP4drNi55VYH98b-uKFbeA3Cd-ZApy2Ie9qzzBoR1oDWyYlJXHGmbSUjjzfwfEjRas-imDUqB2WCZfQnYDYyUJElw16TNDaAi5isXkUW9j7fb8eXuj4zTQTZjHKXX1aIg-Jt4KofgAg_r2--SCwL-PxY6WVh4yUOSL0gkSGqcFbT_543Tc-Q-25GaIDyBfMNk7go1QwPV2xptvOTY3BD_NRy3aIj2VFjA1j-ynqcQ-loOfpeEl1B6EUDpm7NOopsi-nMg'
const FEAST_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDCyusSr7rW-xtQ0-NfF0FwOznZqrtjubnkeZeXojAjsIzBd7Yd9eRC5V-dgOQ5izBN0BA0zkg4Q_qYtaqm0c82ToovDrQUuJJqkSPdp0mh2t7ToMOi6uEtM_UTApKoNnozdLkYYjku5esWZZNWsmLtygMys-W4VbK_xWdcFk3bWWpEhgVjyUd0fVdhrr9wIULoimG8msr6t6WE3adZdYRMG7mAGzxyhtzbi_vIlIE4ER4u3gs1GbA7avbdvNxnalbkguMHvpe1ndQ'

type PageProps = { searchParams?: Promise<{ lang?: string }> | { lang?: string } }

export async function generateMetadata({ searchParams }: PageProps) {
  const params = searchParams && typeof (searchParams as Promise<unknown>)?.then === 'function'
    ? await (searchParams as Promise<{ lang?: string }>)
    : (searchParams as { lang?: string }) ?? {}
  const locale = getLocaleFromSearchParams(params)
  const translations = getTranslations(locale)
  return {
    title: t(translations, 'meta.homeTitle'),
    description: t(translations, 'meta.homeDescription'),
  }
}

export default async function Home(props: PageProps) {
  const params = props.searchParams && typeof (props.searchParams as Promise<unknown>)?.then === 'function'
    ? await (props.searchParams as Promise<{ lang?: string }>)
    : (props.searchParams as { lang?: string }) ?? {}
  const locale = getLocaleFromSearchParams(params)
  const translations = getTranslations(locale)
  const _t = (key: string) => t(translations, key)

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root">
      <div className="layout-container flex h-full grow flex-col">
        <Header locale={locale} translations={translations} />
        <main className="relative flex-1">
          <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            <div
              className="absolute inset-0 bg-cover bg-center z-0 scale-105"
              style={{ backgroundImage: `url("${HERO_IMAGE}")` }}
              aria-label="Moody candlelit underground tavern with stone walls and wooden tables"
            />
            <div className="absolute inset-0 hero-gradient z-10" />
            <div className="absolute inset-0 ember-overlay z-20" />
            <div className="relative z-30 text-center px-4 max-w-4xl mx-auto flex flex-col items-center gap-8">
              <div className="flex flex-col gap-4">
                <span className="text-primary uppercase tracking-[0.4em] text-xs font-bold mb-2 block animate-pulse">
                  {_t('home.legendSince')}
                </span>
                <h1 className="text-slate-100 text-6xl md:text-8xl font-black leading-tight tracking-tight italic drop-shadow-2xl">
                  {_t('home.heroTitle')}
                </h1>
                <p className="text-slate-300 text-lg md:text-2xl font-light italic max-w-2xl mx-auto leading-relaxed">
                  {_t('home.heroSubtitle')}
                </p>
              </div>
              <div className="flex flex-wrap gap-6 justify-center mt-4">
                <Link
                  href="/reservations"
                  className="flex min-w-[200px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 bg-primary text-background-dark text-base font-bold uppercase tracking-widest shadow-[0_0_25px_rgba(236,156,19,0.5)] hover:scale-105 transition-transform"
                >
                  {_t('home.reserveTable')}
                </Link>
                <Link
                  href="/experience"
                  className="flex min-w-[200px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 border-2 border-primary/40 bg-white/5 backdrop-blur-sm text-primary text-base font-bold uppercase tracking-widest hover:border-primary hover:bg-white/10 transition-all"
                >
                  {_t('home.exploreTavern')}
                </Link>
              </div>
            </div>
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2">
              <span className="text-slate-400 text-[10px] uppercase tracking-[0.3em]">
                {_t('home.descendFurther')}
              </span>
              <span className="material-symbols-outlined text-primary animate-bounce">
                keyboard_double_arrow_down
              </span>
            </div>
          </section>

          <section className="bg-background-dark px-6 md:px-20 py-24 relative">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div className="flex flex-col gap-8">
                  <div className="space-y-4">
                    <h4 className="text-primary font-bold tracking-[0.2em] text-sm uppercase">
                      {_t('home.theSetting')}
                    </h4>
                    <h2 className="text-slate-100 text-4xl md:text-5xl font-bold leading-tight italic">
                      {_t('home.stepIntoEra')}
                    </h2>
                    <p className="text-slate-400 text-lg leading-relaxed">
                      {_t('home.settingDesc')}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-3 p-6 rounded-xl border border-white/5 bg-charcoal/50 hover:bg-charcoal transition-colors group">
                      <span className="material-symbols-outlined text-primary text-3xl group-hover:scale-110 transition-transform">
                        fireplace
                      </span>
                      <h3 className="text-slate-100 font-bold text-lg italic">
                        {_t('home.authenticRituals')}
                      </h3>
                      <p className="text-slate-400 text-sm">{_t('home.authenticRitualsDesc')}</p>
                    </div>
                    <div className="flex flex-col gap-3 p-6 rounded-xl border border-white/5 bg-charcoal/50 hover:bg-charcoal transition-colors group">
                      <span className="material-symbols-outlined text-primary text-3xl group-hover:scale-110 transition-transform">
                        skull
                      </span>
                      <h3 className="text-slate-100 font-bold text-lg italic">
                        {_t('home.wolfsLegend')}
                      </h3>
                      <p className="text-slate-400 text-sm">{_t('home.wolfsLegendDesc')}</p>
                    </div>
                  </div>
                </div>
                <div className="relative group">
                  <div className="absolute -inset-4 bg-primary/20 blur-2xl rounded-full group-hover:bg-primary/30 transition-all" />
                  <div className="relative aspect-square rounded-2xl overflow-hidden border-2 border-primary/20">
                    <Image
                      src={FEAST_IMAGE}
                      alt="Heavy wooden tavern platter with rustic breads and meats"
                      width={600}
                      height={600}
                      className="w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-700"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[#1f1a14] py-16 px-6 border-y border-white/5">
            <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">award_star</span>
                <span className="text-slate-300 font-bold tracking-widest uppercase text-sm">
                  {_t('home.awardMedieval')}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">restaurant</span>
                <span className="text-slate-300 font-bold tracking-widest uppercase text-sm">
                  {_t('home.awardMichelin')}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">history_edu</span>
                <span className="text-slate-300 font-bold tracking-widest uppercase text-sm">
                  {_t('home.awardHeritage')}
                </span>
              </div>
            </div>
          </section>
        </main>
        <Footer translations={translations} />
      </div>
    </div>
  )
}
