import Link from 'next/link'
import Image from 'next/image'
import { Header } from '@/components/Header'
import { getLocaleFromSearchParams } from '@/lib/locale'
import { getTranslations, t } from '@/lib/translations'

const MEALS_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAMdhMgUGAZy2omMFNWHG_yt78oLesMEQbbt7mJiPWTbDGHtjKCLPgP7RKrabN0dpVBqPyUGgdd3tBDXG8MOpyec9B5mzuJxdb4SmdGUtxcscpJhG1n6mDa3RMUIJiq5jf1jKXWUC9h2jeL0qVCpNWqN_mGw-n87ndXmPAPpXlnvhEnl7ZLelq4xMXaa2wzw3fMHX2dMldM_ERlVqo9dyHAVfOqPIACGnv2mDzvICtmJqqCye3vWKHMumknvISJxaMENApJIK2ckSI'
const PUPS_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuARsz7E9C1QS6BfHg1rkgQ1zLs_NnrFrCx1PMy0F0ZanC31CnN6djW-k4TLaxlnCjac6X4kGf6Ljrnqg_iSWS7tt8E9yvRuU2HlrWREga2o0t3u-GR1MBmpaAk51sjpYOAczecaYzILLsx_d8Ei3GdsvD-z6t77_1Or6gasd5d9HIZTjGvIPZZqEloDGr3-fdXCHMa5afCi6qYwb_Gh1yU-9I1nMTSazQRPvUl5oiBbvtxGvCtE4AdyZIpfRA1Ynga3PYt8kZWeQuA'
const POTIONS_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD37RyVUbim_LabRcDQ8PU_38Zm7ZVB10Kne0uT2PVtrZMpCdE1PtnyQGyk7DOG_aVQ0ddeFfSHHRoW0PgyHybi2k500EBzFkYDnzHkHbsotr7vv2JcKQObn3XqG9PgNSThobeRu6gAMS_IftakyqUwtZGOlxInmoBOibY6TCUkDKkogp7Z69tdzTWY8HmZEvN5DLJmMBW4itZliPMKKD3aiGmB5mkWpD0cRgJ2FihWM3_mSKuEuDx_lgQq_fSfD9woIuoF2HwxHj0'

type PageProps = { searchParams?: Promise<{ lang?: string }> | { lang?: string } }

export async function generateMetadata({ searchParams }: PageProps) {
  const params = searchParams && typeof (searchParams as Promise<unknown>)?.then === 'function'
    ? await (searchParams as Promise<{ lang?: string }>)
    : (searchParams as { lang?: string }) ?? {}
  const locale = getLocaleFromSearchParams(params)
  const translations = getTranslations(locale)
  return {
    title: t(translations, 'meta.menuTitle'),
    description: t(translations, 'meta.menuDescription'),
  }
}

export default async function MenuPage(props: PageProps) {
  const params = props.searchParams && typeof (props.searchParams as Promise<unknown>)?.then === 'function'
    ? await (props.searchParams as Promise<{ lang?: string }>)
    : (props.searchParams as { lang?: string }) ?? {}
  const locale = getLocaleFromSearchParams(params)
  const translations = getTranslations(locale)
  const _t = (key: string) => t(translations, key)

  const testimonials = [
    { quote: _t('menu.testimonial1'), author: _t('menu.author1') },
    { quote: _t('menu.testimonial2'), author: _t('menu.author2') },
    { quote: _t('menu.testimonial3'), author: _t('menu.author3') },
  ]

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden candle-shadow">
      <div className="layout-container flex h-full grow flex-col">
        <Header locale={locale} translations={translations} />
        <main className="flex-1 justify-center py-12 px-4 md:px-10 pt-24">
          <div className="layout-content-container flex flex-col max-w-[1100px] flex-1 gap-16 mx-auto">
            <section>
              <div className="flex flex-col items-center mb-10 text-center">
                <span className="text-primary uppercase tracking-[0.4em] text-xs mb-2">
                  {_t('menu.scribedBy')}
                </span>
                <h2 className="text-slate-100 text-5xl font-bold leading-tight tracking-tighter italic">
                  {_t('menu.greatScroll')}
                </h2>
                <div className="h-px w-24 bg-primary/40 mt-4" />
              </div>
              <div className="parchment-bg rounded-xl p-8 md:p-12 parchment-edge text-background-dark border-8 border-double border-[#8b7355]/30">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                  <div className="flex flex-col gap-6 group">
                    <div className="relative w-full aspect-[4/5] rounded-sm grayscale-[0.2] sepia-[0.3] shadow-lg border-2 border-background-dark/10 overflow-hidden">
                      <Image
                        src={MEALS_IMAGE}
                        alt={_t('menu.hungryWolf')}
                        fill
                        className="object-cover group-hover:grayscale-0 group-hover:sepia-0 transition-all"
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                    </div>
                    <div className="text-center border-t border-background-dark/20 pt-4">
                      <h3 className="text-2xl font-bold italic mb-2 tracking-tight">
                        {_t('menu.hungryWolf')}
                      </h3>
                      <p className="text-background-dark/70 text-base leading-relaxed italic">
                        {_t('menu.hungryWolfDesc')}
                      </p>
                      <span className="inline-block mt-4 text-xs font-bold uppercase tracking-widest border-b border-background-dark">
                        {_t('menu.viewFeasts')}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-6 group">
                    <div className="relative w-full aspect-[4/5] rounded-sm grayscale-[0.2] sepia-[0.3] shadow-lg border-2 border-background-dark/10 overflow-hidden">
                      <Image
                        src={PUPS_IMAGE}
                        alt={_t('menu.puppyMeals')}
                        fill
                        className="object-cover group-hover:grayscale-0 group-hover:sepia-0 transition-all"
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                    </div>
                    <div className="text-center border-t border-background-dark/20 pt-4">
                      <h3 className="text-2xl font-bold italic mb-2 tracking-tight">
                        {_t('menu.puppyMeals')}
                      </h3>
                      <p className="text-background-dark/70 text-base leading-relaxed italic">
                        {_t('menu.puppyMealsDesc')}
                      </p>
                      <span className="inline-block mt-4 text-xs font-bold uppercase tracking-widest border-b border-background-dark">
                        {_t('menu.viewPupsMenu')}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-6 group">
                    <div className="relative w-full aspect-[4/5] rounded-sm grayscale-[0.2] sepia-[0.3] shadow-lg border-2 border-background-dark/10 overflow-hidden">
                      <Image
                        src={POTIONS_IMAGE}
                        alt={_t('menu.potionsCocktails')}
                        fill
                        className="object-cover group-hover:grayscale-0 group-hover:sepia-0 transition-all"
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                    </div>
                    <div className="text-center border-t border-background-dark/20 pt-4">
                      <h3 className="text-2xl font-bold italic mb-2 tracking-tight">
                        {_t('menu.potionsCocktails')}
                      </h3>
                      <p className="text-background-dark/70 text-base leading-relaxed italic">
                        {_t('menu.potionsCocktailsDesc')}
                      </p>
                      <span className="inline-block mt-4 text-xs font-bold uppercase tracking-widest border-b border-background-dark">
                        {_t('menu.uncorkPotions')}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-12 flex justify-center">
                  <div className="w-16 h-16 opacity-30 flex items-center justify-center">
                    <span className="material-symbols-outlined text-4xl">history_edu</span>
                  </div>
                </div>
              </div>
            </section>

            <section id="legends">
              <div className="flex flex-col items-center mb-10 text-center">
                <span className="text-primary uppercase tracking-[0.4em] text-xs mb-2">
                  {_t('menu.echoesOfHall')}
                </span>
                <h2 className="text-slate-100 text-4xl font-bold leading-tight tracking-tighter italic">
                  {_t('menu.legendsSpeak')}
                </h2>
                <div className="h-px w-24 bg-primary/40 mt-4" />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 wood-plaque p-8 rounded-lg flex flex-col items-center text-center">
                  <p className="text-primary text-7xl font-black leading-none mb-2 font-display">
                    4.8
                  </p>
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4].map((i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined text-primary"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                    <span
                      className="material-symbols-outlined text-primary/50"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  </div>
                  <p className="text-primary/70 text-sm font-medium tracking-widest uppercase mb-8">
                    {_t('menu.fromTravelers')}
                  </p>
                  <div className="w-full space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-primary/60 w-4">V</span>
                      <div className="flex-1 h-1.5 bg-black/40 rounded-full overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: '85%' }} />
                      </div>
                      <span className="text-xs text-primary/60 w-8">85%</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-primary/60 w-4">IV</span>
                      <div className="flex-1 h-1.5 bg-black/40 rounded-full overflow-hidden">
                        <div className="h-full bg-primary/70" style={{ width: '10%' }} />
                      </div>
                      <span className="text-xs text-primary/60 w-8">10%</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-primary/60 w-4">III</span>
                      <div className="flex-1 h-1.5 bg-black/40 rounded-full overflow-hidden">
                        <div className="h-full bg-primary/40" style={{ width: '3%' }} />
                      </div>
                      <span className="text-xs text-primary/60 w-8">3%</span>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {testimonials.map(({ quote, author }) => (
                    <div
                      key={author}
                      className="wood-plaque p-6 rounded-lg relative overflow-hidden group"
                    >
                      <span className="material-symbols-outlined absolute -right-2 -bottom-2 text-primary/5 text-7xl rotate-12">
                        format_quote
                      </span>
                      <p className="text-slate-100 italic text-lg leading-relaxed mb-4 relative z-10">
                        {quote}
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                          <span className="material-symbols-outlined text-primary text-sm">
                            person
                          </span>
                        </div>
                        <p className="text-primary/60 text-xs font-bold uppercase tracking-wider">
                          {author}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div className="wood-plaque p-6 rounded-lg border-dashed border-primary/20 bg-transparent flex flex-col items-center justify-center text-center cursor-pointer hover:bg-primary/5 transition-colors group">
                    <span className="material-symbols-outlined text-primary text-3xl mb-2 group-hover:scale-110 transition-transform">
                      edit_square
                    </span>
                    <p className="text-primary font-bold uppercase tracking-widest text-sm">
                      {_t('menu.etchLegend')}
                    </p>
                    <p className="text-slate-500 text-xs italic mt-1">{_t('menu.joinHallOfFame')}</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="flex flex-col md:flex-row items-center justify-between p-10 bg-primary/10 rounded-xl border border-primary/20 mb-20">
              <div className="mb-6 md:mb-0">
                <h3 className="text-2xl font-bold italic text-slate-100">
                  {_t('menu.foundInWolfPit')}
                </h3>
                <p className="text-slate-400 italic">{_t('menu.locatedOldTown')}</p>
              </div>
              <div className="flex gap-4">
                <Link
                  href="/reservations#map"
                  className="bg-primary/20 hover:bg-primary/30 text-primary border border-primary/40 px-6 py-3 rounded-lg font-bold text-sm tracking-widest uppercase transition-colors flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-sm">map</span>{' '}
                  {_t('menu.openMap')}
                </Link>
                <Link
                  href="/reservations"
                  className="bg-primary hover:bg-primary/90 text-background-dark px-8 py-3 rounded-lg font-bold text-sm tracking-widest uppercase transition-colors shadow-lg shadow-primary/20"
                >
                  {_t('menu.reserveHall')}
                </Link>
              </div>
            </section>
          </div>
        </main>
        <footer className="border-t border-primary/10 py-10 px-10 text-center">
          <div className="flex justify-center gap-6 mb-6">
            <span className="material-symbols-outlined text-primary/40 hover:text-primary transition-colors cursor-pointer">
              temple_hindu
            </span>
            <span className="material-symbols-outlined text-primary/40 hover:text-primary transition-colors cursor-pointer">
              liquor
            </span>
            <span className="material-symbols-outlined text-primary/40 hover:text-primary transition-colors cursor-pointer">
              skillet
            </span>
          </div>
          <p className="text-primary/40 text-xs tracking-[0.2em] uppercase mb-2">
            {_t('menu.yearOfWolf')}
          </p>
          <p className="text-primary/20 text-[10px] italic">{_t('menu.byMoonQuote')}</p>
        </footer>
      </div>
    </div>
  )
}
