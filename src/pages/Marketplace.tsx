import { useState } from 'react'
import { Link } from 'react-router'
import {
  ArrowRight,
  ArrowDown,
  Store,
  Cpu,
  Sparkles,
  Puzzle,
  Search,
  FileCheck,
  PackageCheck,
  Truck,
  ShieldCheck,
  Receipt,
  Lock,
} from 'lucide-react'
import MarketHeader from '../components/MarketHeader'
import CartDrawer from '../components/CartDrawer'
import RequestForm from '../components/RequestForm'
import TrackOrder from '../components/TrackOrder'
import { PRODUCTS } from '../data/products'
import { useLang } from '../lib/i18n'

const STORE_META = [
  { id: 'owtoys', name: 'OWTOYS', accent: 'bg-deep', badge: 'bg-lime text-deep', live: true, image: PRODUCTS[0]?.image },
  { id: 'owtech', name: 'OWtech', accent: 'bg-indigo', badge: 'bg-white/15 text-white/70', live: false, icon: Cpu },
  { id: 'owbeauty', name: 'OWbeauty', accent: 'bg-rust', badge: 'bg-white/15 text-white/70', live: false, icon: Sparkles },
  { id: 'owhobby', name: 'OWhobby', accent: 'bg-brass', badge: 'bg-white/15 text-white/70', live: false, icon: Puzzle },
]

const PRINCIPLE_ICONS = [Receipt, Lock, ShieldCheck]
const STEP_ICONS = [Search, FileCheck, PackageCheck, Truck]

export default function Marketplace() {
  const [cartOpen, setCartOpen] = useState(false)
  const { t, tarr } = useLang()
  const stats = tarr<[string, string][]>('market.stats')
  const stores = tarr<{ tagline: string; desc: string }[]>('market.stores')
  const principles = tarr<{ title: string; text: string }[]>('market.principles')
  const steps = tarr<{ title: string; text: string }[]>('market.steps')

  return (
    <div id="top" className="min-h-screen bg-mist font-body text-ink">
      <MarketHeader onOpenCart={() => setCartOpen(true)} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink">
        <img
          src="/media/logistics.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink" />
        <div className="container-x relative flex min-h-[84dvh] flex-col justify-center py-20">
          <p className="kicker !text-indigo-3">{t('market.kicker')}</p>
          <h1 className="mt-5 max-w-3xl font-display text-[34px] font-bold leading-[1.08] text-white sm:text-[52px] lg:text-[60px]">
            {t('market.t1')} <span className="text-indigo-3">{t('market.t2')}</span> {t('market.t3')}
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/75 sm:text-[17px]">
            {t('market.sub')}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#stores" className="btn-primary !bg-indigo-3 !text-ink hover:!bg-white">
              {t('market.cta1')}
              <ArrowDown size={16} />
            </a>
            <a href="#model" className="btn-primary !bg-transparent !text-white ring-1 ring-white/40 hover:!text-indigo-3 hover:ring-indigo-3">
              {t('market.cta2')}
            </a>
          </div>
          <dl className="mt-14 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/15 pt-7">
            {stats.map(([v, l]) => (
              <div key={l}>
                <dt className="font-display text-[22px] font-bold text-indigo-3 sm:text-[28px]">{v}</dt>
                <dd className="mt-1 text-[11.5px] leading-snug text-white/60 sm:text-[12.5px]">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Stores */}
      <section id="stores" className="scroll-mt-20 py-16 md:py-24">
        <div className="container-x">
          <p className="kicker">{t('market.storesK')}</p>
          <h2 className="mt-3 font-display text-[26px] font-bold text-ink sm:text-[34px]">
            {t('market.storesT')}
          </h2>
          <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-steel">
            {t('market.storesSub')}
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STORE_META.map((s, i) =>
              s.live ? (
                <Link
                  key={s.id}
                  to="/toys"
                  className={`group flex flex-col ${s.accent} text-white transition-transform hover:-translate-y-1`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.name}
                      className="h-full w-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className={`absolute left-3 top-3 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide ${s.badge}`}>
                      {t('market.open')}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-[20px] font-bold">{s.name}</h3>
                    <p className="mt-1 text-[12px] font-semibold uppercase tracking-wide text-white/60">{stores[i].tagline}</p>
                    <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-white/75">{stores[i].desc}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-bold text-lime">
                      {t('market.go', { count: `${PRODUCTS.length} ${t('market.items')}` })}
                      <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ) : (
                <article
                  key={s.id}
                  className="flex flex-col border border-dashed border-[#C9CEDA] bg-white/60 p-5"
                  aria-disabled="true"
                >
                  <div className="flex items-center justify-between">
                    <span className={`flex h-12 w-12 items-center justify-center ${s.accent} text-white`}>
                      {s.icon && <s.icon size={22} aria-hidden="true" />}
                    </span>
                    <span className="bg-mist px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide text-steel">
                      {t('market.soon')}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[20px] font-bold text-ink">{s.name}</h3>
                  <p className="mt-1 text-[12px] font-semibold uppercase tracking-wide text-steel">{stores[i].tagline}</p>
                  <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-steel">{stores[i].desc}</p>
                  <p className="mt-4 text-[12px] font-semibold text-steel">
                    {t('market.soonNote')}
                  </p>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Marketplace model */}
      <section id="model" className="scroll-mt-20 bg-white py-16 md:py-24">
        <div className="container-x">
          <p className="kicker">{t('market.modelK')}</p>
          <h2 className="mt-3 font-display text-[26px] font-bold text-ink sm:text-[34px]">
            {t('market.modelT')}
          </h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {principles.map((p, i) => {
              const Icon = PRINCIPLE_ICONS[i] ?? Receipt
              return (
                <article key={p.title} className="border border-[#C9CEDA] bg-mist p-6">
                  <Icon size={26} className="text-indigo" aria-hidden="true" />
                  <h3 className="mt-4 text-[15px] font-bold text-ink">{p.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-steel">{p.text}</p>
                </article>
              )
            })}
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => {
              const Icon = STEP_ICONS[i] ?? Search
              return (
                <article key={s.title} className="border border-[#C9CEDA] p-5">
                  <div className="flex items-center justify-between">
                    <Icon size={22} className="text-indigo" aria-hidden="true" />
                    <span className="font-display text-[22px] font-bold text-indigo-3">0{i + 1}</span>
                  </div>
                  <h3 className="mt-4 text-[14px] font-bold text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-steel">{s.text}</p>
                </article>
              )
            })}
          </div>

          <div className="mt-10 flex flex-col items-start gap-4 border border-indigo/25 bg-indigo-soft px-6 py-6 sm:flex-row sm:items-center">
            <Store size={30} className="shrink-0 text-indigo" aria-hidden="true" />
            <p
              className="text-[13.5px] leading-relaxed text-ink"
              dangerouslySetInnerHTML={{ __html: t('market.why').replace(/<b>/g, '<strong>').replace(/<\/b>/g, '</strong>') }}
            />
          </div>
        </div>
      </section>

      {/* Sourcing request */}
      <section id="request" className="scroll-mt-20 bg-ink py-16 md:py-24">
        <div className="container-x">
          <p className="kicker !text-indigo-3">{t('market.reqK')}</p>
          <h2 className="mt-3 max-w-2xl font-display text-[26px] font-bold text-white sm:text-[34px]">
            {t('sec.requestT')}
          </h2>
          <div className="mt-10">
            <RequestForm />
          </div>
        </div>
      </section>

      {/* Tracking */}
      <section id="track" className="scroll-mt-20 py-16 md:py-24">
        <div className="container-x">
          <p className="kicker">{t('sec.trackK')}</p>
          <h2 className="mt-3 font-display text-[26px] font-bold text-ink sm:text-[34px]">
            {t('sec.trackT')}
          </h2>
          <p className="mt-2 max-w-lg text-[13.5px] leading-relaxed text-steel">
            {t('market.trackSub')}
          </p>
          <div className="mt-8">
            <TrackOrder />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-ink py-10">
        <div className="container-x flex flex-col gap-4 text-[12px] leading-relaxed text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="font-display text-[14px] font-bold text-white">
              OW<span className="text-indigo-3">shop</span>
            </span>{' '}
            · {t('market.footerBrand')}
          </p>
          <p className="max-w-xl">
            {t('footer.demo')}
          </p>
        </div>
      </footer>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  )
}
