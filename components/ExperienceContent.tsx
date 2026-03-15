'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLocale } from '@/lib/LocaleContext'

const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDw-gCtu_rP5l3D88Opb4gh06r5ywau9QLMC6wHhIpYlexTk2-_0vativM8N1LHporjWLn2srM6EyVLLf8i-4Y8u9pliJDPoOkfvHzwq217KvCV1X3P0eog4O2o_jLrdLGSerky_za65GsvJqR1kdEEc-XsfgTCIJPKzQTNYqbWMnPcoHe4TD7nrIEqNA4KsBChecGQmPfC9Iz3TJWIac4H98JggklAy7-0VSJlvuIvWEqZZ2iRbjhUmvwf_DcYhIi8OQcOHG23uwg'
const MAP_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDJMhvLh4mPtHs6J1VRYSriT9ng7kXxWpR1Mvuwao4yZ022U1LVEjdWeVLTfcxQYgzdICTt5mG1cK91Vy3tzz5O6-UEXDd7FmB0nUnMz-GRyfNNDb4VZRBGgIyG9bobVMZnWTbuFblHuPIDJ_Yj6G9Xh2Rq1Z6XyJzQ6n7geP65lizXKP2ubxNSpJnXLvGw0n7RNbQZ3DukLTCEiOZcCPVZHJ17n3lVQ6e8to5Wo-NieRcZUl651q8LneDkeSJshOW_LnZYareRro8'
const AVATARS = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBJXhVwSzCmmuX5T0_RfZUDLXsveS_hd1M8W82-bIsPJ3qAtZGzMS2NniTHFBzBRHgVDF3M3m7Fhmcy-fj_3ACCwvYeiA9_0Yz2SMccnsfxhtwS2TYY95BXzeQO8rxV2MHXFsYISJjINT9SZwWCbtKegKUfEFE3NG04KqNqej53FlnO8V6SSTZZQnTMN1aqJVXQ_4h9oqLlNkCdStCKI8xWQSKUix6K8Pw6YNc3ij2zUIOVw2nPzCIV-uahzfbrg1l2FrOwousyn2I',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBm_YMg-GSJ6qFnqR_SFUJbNu2o0SNdJzpQ24FwxmtTyAlfMcTWiykLI2tdC_OE7wR11A1PV7hdFyFDF3QAbl9LY171jGG8i5xywpHqIx1N6d2tjjcld1wQoNm3yTq4QWXQqWnmgNQaRI1vNQqw7PSFxgqqB-CAbPcipYd1rSiXK8A3tflBxBpa2eChaHQeHwWDCMvyALkdmJULOi07qyh7urp4EnU34MMPC-RDLeDqmDz1YMX4Qj6m1VKXUQfjurfJ_jfSDLhnMpI',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD1jjWGlg-XGPo-NRbmSzkFE-qGSgAPtRzTiPqTZVi1mpUlIwSs17onwVpqc0M2zPwwsiVkspYlGe65Qx028YbEd_WlulJ4FEWXtcNT7-OF6qHdFzQN98G51aGaZsGRUuUZrPgzCP7OcJPKIWQGtVGfajZB4Qfk4GZtFBQFLO7OErlpipxkhgQrHxd6QF0gBhkwkOPfTOfQqePd11nyaWQyh5affNNcTiIcDtVWnYFhLL2MyydvBB_f8txIHwZ1Z6SPnFzBJv5J8ek',
]

const QUEST_KEYS = [
  { icon: 'science', titleKey: 'experience.brewPotions', descKey: 'experience.brewPotionsDesc', rankKey: 'experience.rankNovice' },
  { icon: 'swords', titleKey: 'experience.axeThrowing', descKey: 'experience.axeThrowingDesc', rankKey: 'experience.rankWarrior' },
  { icon: 'dinner_dining', titleKey: 'experience.medievalFeast', descKey: 'experience.medievalFeastDesc', rankKey: 'experience.rankNoble' },
  { icon: 'playing_cards', titleKey: 'experience.tavernGames', descKey: 'experience.tavernGamesDesc', rankKey: 'experience.rankGambler' },
] as const

export function ExperienceContent() {
  const { t } = useLocale()
  return (
    <main className="flex-1 px-4 md:px-20 lg:px-40 py-12 pt-24">
      <div className="mb-16">
        <div
          className="bg-cover bg-center flex flex-col justify-end overflow-hidden bg-stone rounded-xl min-h-[400px] relative border border-primary/10"
          style={{
            backgroundImage: `linear-gradient(0deg, rgba(26, 22, 17, 0.9) 0%, rgba(26, 22, 17, 0.2) 100%), url("${HERO_IMAGE}")`,
          }}
          aria-label="Atmospheric medieval tavern interior with candlelight and stone walls"
        >
          <div className="p-8 md:p-12">
            <span className="inline-block px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-bold uppercase tracking-widest mb-4">
              {t('experience.undergroundRealm')}
            </span>
            <h1 className="text-slate-100 text-5xl md:text-7xl font-black leading-tight tracking-tight font-display mb-4">
              {t('experience.heroTitle')}
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl font-display italic">
              {t('experience.heroSubtitle')}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="p-8 rounded-xl bg-stone/40 border-l-4 border-primary/60 backdrop-blur-sm relative overflow-hidden">
            <span className="material-symbols-outlined absolute -right-4 -top-4 text-9xl text-primary/5 rotate-12">auto_stories</span>
            <h2 className="text-primary text-3xl font-bold font-display mb-6">{t('experience.aboutTitle')}</h2>
            <div className="space-y-6 text-slate-300 leading-relaxed text-lg">
              <p>{t('experience.about1')}</p>
              <p className="font-display italic text-primary/80 border-l-2 border-primary/20 pl-4">{t('experience.aboutQuote')}</p>
              <p>{t('experience.about2')}</p>
            </div>
            <div className="mt-8 pt-6 border-t border-primary/10 flex items-center gap-4">
              <div className="flex -space-x-3">
                {AVATARS.map((src, i) => (
                  <div key={i} className="size-10 rounded-full border-2 border-stone bg-slate-400 overflow-hidden">
                    <Image src={src} alt="Tavern patron" width={40} height={40} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-400">
                <span className="text-primary font-bold">1,200+</span> {t('experience.adventurersJoined')}
              </p>
            </div>
          </div>
          <Link href="/reservations" className="rounded-xl overflow-hidden h-48 border border-primary/10 relative group cursor-pointer block">
            <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors z-10" />
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${MAP_IMAGE}')` }} aria-label="Vintage map of Kraków Old Town" />
            <div className="absolute bottom-4 left-4 z-20">
              <span className="bg-background-dark/80 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold text-primary flex items-center gap-2 border border-primary/20">
                <span className="material-symbols-outlined text-sm">location_on</span>
                Kraków Old Town
              </span>
            </div>
          </Link>
        </div>

        <div className="lg:col-span-7">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-slate-100 text-3xl font-bold font-display">{t('experience.activeQuests')}</h2>
            <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded text-xs font-bold uppercase tracking-tighter">
              {t('experience.available')}: 6
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {QUEST_KEYS.map(({ icon, titleKey, descKey, rankKey }) => (
              <div key={titleKey} className="quest-card p-6 rounded-xl bg-stone/60 border border-primary/10 transition-all group flex flex-col justify-between h-56 relative overflow-hidden">
                <div className="absolute -right-6 -bottom-6 opacity-5 group-hover:opacity-10 transition-opacity">
                  <span className="material-symbols-outlined text-9xl">{icon}</span>
                </div>
                <div>
                  <div className="size-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary mb-4">
                    <span className="material-symbols-outlined text-3xl">{icon}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-100 mb-2">{t(titleKey)}</h3>
                  <p className="text-slate-400 text-sm">{t(descKey)}</p>
                </div>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-xs font-bold text-primary tracking-widest uppercase">Rank: {t(rankKey)}</span>
                  <button type="button" className="text-primary text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                    {t('experience.acceptQuest')} <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-primary/5 border border-primary/10 rounded-lg flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">info</span>
              <p className="text-sm text-slate-300">{t('experience.newQuestsInfo')}</p>
            </div>
            <Link href="#" className="text-primary text-xs font-bold uppercase tracking-widest hover:underline">
              {t('experience.viewAllQuests')}
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
