import Link from 'next/link'
import { Header } from '@/components/Header'
import { getLocaleFromSearchParams } from '@/lib/locale'
import { getTranslations, t } from '@/lib/translations'

const MAP_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBL9WLj_X45VcA-s5ubo1eCCG3WlWO9WRarC3WlzTtl43_HE809G6Zyn8NP_8NSW2kJrzHvcMqjo-N4g0K_7W4gDx0tHqrHO-9AgqG4vwvQZ7prNDskS7KcncQakucfTCaocZQqDGJFKczZN8XSBTYKE6f_02pbDKHcdvFryAEauSMiq6wTP_3ESY2pVH60ly4M8D0eE4MiToz6Sv1L1DgQp1y9n5LQ_M9s8dPyY3dlU6hal6KP5m3WtBzcWrnOIQItgdtKF6HbAjg'

type PageProps = { searchParams?: Promise<{ lang?: string }> | { lang?: string } }

export async function generateMetadata({ searchParams }: PageProps) {
  const params = searchParams && typeof (searchParams as Promise<unknown>)?.then === 'function'
    ? await (searchParams as Promise<{ lang?: string }>)
    : (searchParams as { lang?: string }) ?? {}
  const locale = getLocaleFromSearchParams(params)
  const translations = getTranslations(locale)
  return {
    title: t(translations, 'meta.reservationsTitle'),
    description: t(translations, 'meta.reservationsDescription'),
  }
}

export default async function ReservationsPage(props: PageProps) {
  const params = props.searchParams && typeof (props.searchParams as Promise<unknown>)?.then === 'function'
    ? await (props.searchParams as Promise<{ lang?: string }>)
    : (props.searchParams as { lang?: string }) ?? {}
  const locale = getLocaleFromSearchParams(params)
  const translations = getTranslations(locale)
  const _t = (key: string) => t(translations, key)

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col">
      <Header locale={locale} translations={translations} />
      <div className="pt-[73px] w-full max-w-[1280px] px-6 lg:px-20 py-10 mx-auto">
        <main className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <section className="flex flex-col gap-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{_t('reservations.title')}</h1>
              <p className="text-slate-400 max-w-md italic">{_t('reservations.intro')}</p>
            </div>
            <div className="bg-accent-charcoal p-8 rounded-xl iron-border shadow-2xl">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <label className="flex flex-col gap-2">
                    <span className="text-primary text-sm uppercase tracking-widest font-bold">
                      {_t('reservations.patronName')}
                    </span>
                    <input
                      type="text"
                      placeholder={_t('reservations.patronPlaceholder')}
                      className="bg-accent-iron/30 border border-accent-iron rounded-lg p-4 text-slate-100 focus:ring-primary focus:border-primary placeholder:text-slate-600"
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="text-primary text-sm uppercase tracking-widest font-bold">
                      {_t('reservations.arrivalDate')}
                    </span>
                    <input
                      type="date"
                      className="bg-accent-iron/30 border border-accent-iron rounded-lg p-4 text-slate-100 focus:ring-primary focus:border-primary"
                    />
                  </label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <label className="flex flex-col gap-2">
                    <span className="text-primary text-sm uppercase tracking-widest font-bold">
                      {_t('reservations.timeOfFeast')}
                    </span>
                    <input
                      type="time"
                      className="bg-accent-iron/30 border border-accent-iron rounded-lg p-4 text-slate-100 focus:ring-primary focus:border-primary"
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="text-primary text-sm uppercase tracking-widest font-bold">
                      {_t('reservations.partySize')}
                    </span>
                    <select className="bg-accent-iron/30 border border-accent-iron rounded-lg p-4 text-slate-100 focus:ring-primary focus:border-primary">
                      <option>{_t('reservations.guest1')}</option>
                      <option>{_t('reservations.guests2')}</option>
                      <option>{_t('reservations.guests4')}</option>
                      <option>{_t('reservations.guests6')}</option>
                    </select>
                  </label>
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-background-dark py-5 rounded-lg font-bold text-lg shadow-[0_0_20px_rgba(236,156,19,0.3)] transition-all flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined">shield</span>
                  {_t('reservations.securePlace')}
                </button>
              </form>
            </div>
          </section>

          <section className="flex flex-col gap-8">
            <div>
              <h2 className="text-4xl font-bold mb-4">{_t('reservations.findDen')}</h2>
              <p className="text-slate-400 italic">{_t('reservations.findDenIntro')}</p>
            </div>
            <div className="relative group h-[500px] w-full rounded-xl overflow-hidden iron-border">
              <div
                className="absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-80"
                style={{ backgroundImage: `url('${MAP_IMAGE}')` }}
                aria-label="Stylized ancient parchment map of Krakow city center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 to-transparent" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <div className="bg-primary/90 p-3 rounded-full shadow-lg mb-2 inline-block">
                  <span className="material-symbols-outlined text-background-dark text-3xl">
                    location_on
                  </span>
                </div>
                <div className="bg-accent-charcoal/90 backdrop-blur-md px-6 py-4 rounded-xl border border-primary/30 shadow-2xl">
                  <p className="text-lg font-bold text-white">Szpitalna 22</p>
                  <p className="text-primary text-sm">31-024 Kraków</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm italic text-slate-400 border-t border-accent-iron pt-6 flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">directions_walk</span>
                <span>{_t('reservations.minutesFromSquare')}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">hiking</span>
                <span>{_t('reservations.carriageDropoff')}</span>
              </div>
            </div>
          </section>
        </main>

        <div className="divider-ornament" />

        <footer id="contact" className="grid grid-cols-1 md:grid-cols-3 gap-12 py-10">
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined">schedule</span>
              {_t('reservations.hoursOfRevelry')}
            </h3>
            <ul className="space-y-2 text-slate-300">
              <li className="flex justify-between border-b border-accent-iron/30 pb-1">
                <span>{_t('reservations.monThu')}</span>
                <span className="font-bold">12:00 - 23:00</span>
              </li>
              <li className="flex justify-between border-b border-accent-iron/30 pb-1">
                <span>{_t('reservations.friSat')}</span>
                <span className="font-bold">12:00 - 01:00</span>
              </li>
              <li className="flex justify-between">
                <span>{_t('reservations.sunday')}</span>
                <span className="font-bold">13:00 - 22:00</span>
              </li>
            </ul>
          </div>
          <div className="flex flex-col items-center gap-6">
            <h3 className="text-xl font-bold text-primary">{_t('reservations.criersPost')}</h3>
            <div className="flex gap-6">
              <a
                href="#"
                className="wax-seal size-14 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="Facebook"
              >
                <span className="material-symbols-outlined text-white text-2xl">share</span>
              </a>
              <a
                href="#"
                className="wax-seal size-14 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="Instagram"
              >
                <span className="material-symbols-outlined text-white text-2xl">photo_camera</span>
              </a>
              <a
                href="#"
                className="wax-seal size-14 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="X"
              >
                <span className="material-symbols-outlined text-white text-2xl">tag</span>
              </a>
            </div>
            <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
              {_t('reservations.spreadWord')}
            </p>
          </div>
          <div className="flex flex-col gap-4 text-right md:text-right">
            <h3 className="text-xl font-bold text-primary flex items-center justify-end gap-2">
              {_t('reservations.summonKeeper')}
              <span className="material-symbols-outlined">mail</span>
            </h3>
            <p className="text-slate-300">karczma@wilczydol.pl</p>
            <p className="text-slate-300">+48 12 345 67 89</p>
            <div className="mt-4 flex flex-col items-end">
              <div className="size-16 opacity-50">
                <svg className="fill-primary" viewBox="0 0 100 100">
                  <path
                    d="M50 0 L93.3 25 L93.3 75 L50 100 L6.7 75 L6.7 25 Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <text className="font-bold" fontSize="12" textAnchor="middle" x="50" y="55">
                    WD
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </footer>
        <div className="text-center pt-10 pb-4 text-slate-600 text-xs tracking-widest uppercase">
          {_t('reservations.copyright')}
        </div>
      </div>
    </div>
  )
}
