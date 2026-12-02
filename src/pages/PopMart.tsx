import { useState } from 'react'
import { Link } from 'react-router'
import { ChevronLeft, ShoppingBag, Globe, ShieldCheck, Receipt, BadgeCheck } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'
import CartDrawer from '../components/CartDrawer'
import Reveal from '../components/Reveal'
import { POPMART_PRODUCTS, priceFor, fmt, type Product, type UrgencyId } from '../data/products'
import { useCart } from '../lib/store'
import { useLang } from '../lib/i18n'

const RED = '#E4002B'
const HERO_PRODUCT = POPMART_PRODUCTS[0]
const CHIP_ICONS = [BadgeCheck, ShieldCheck, Receipt]

export default function PopMart() {
  const [cart, setCart] = useCart()
  const [cartOpen, setCartOpen] = useState(false)
  const [selected, setSelected] = useState<Product | null>(null)
  const { t, tarr, lang, setLang } = useLang()
  const chips = tarr<string[]>('pm.chips')
  const count = cart.reduce((a, b) => a + b.qty, 0)

  const addToCart = (p: Product, urgency: UrgencyId) => {
    setCart(
      cart.some((c) => c.productId === p.id)
        ? cart.map((c) => (c.productId === p.id ? { ...c, qty: Math.min(9, c.qty + 1), urgency } : c))
        : [...cart, { productId: p.id, qty: 1, urgency }],
    )
    setSelected(null)
    setCartOpen(true)
  }

  return (
    <div id="top" className="min-h-screen bg-[#FFF7F3] font-body text-ink">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 shadow-sm backdrop-blur">
        <div className="container-x flex h-16 items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <Link to="/toys" className="inline-flex items-center gap-1 text-[12px] font-semibold text-steel transition-colors hover:text-[#E4002B]">
              <ChevronLeft size={14} aria-hidden="true" />
              <span className="hidden sm:inline">{t('pm.back')}</span>
            </Link>
            <a href="#top" className="font-display text-lg font-bold tracking-tight text-ink">
              POP<span style={{ color: RED }}>MART</span>
              <span className="ml-2 hidden text-[11px] font-semibold uppercase tracking-widest text-steel sm:inline">× OWshop</span>
            </a>
          </div>
          <div className="flex items-center gap-1">
            <div className="flex items-center gap-1 text-[12px] font-bold" role="group" aria-label="Language">
              <Globe size={15} className="mr-0.5 text-steel/60" aria-hidden="true" />
              <button
                onClick={() => setLang('ru')}
                aria-pressed={lang === 'ru'}
                className={`px-1.5 py-1 transition-colors ${lang === 'ru' ? 'text-[#E4002B] underline underline-offset-4' : 'text-steel/70 hover:text-ink'}`}
              >
                RU
              </button>
              <button
                onClick={() => setLang('zh')}
                aria-pressed={lang === 'zh'}
                className={`px-1.5 py-1 transition-colors ${lang === 'zh' ? 'text-[#E4002B] underline underline-offset-4' : 'text-steel/70 hover:text-ink'}`}
              >
                中文
              </button>
            </div>
            <button
              onClick={() => setCartOpen(true)}
              className="relative inline-flex h-11 w-11 items-center justify-center text-ink transition-colors hover:text-[#E4002B]"
              aria-label={`${t('cart.title')}, ${count}`}
            >
              <ShoppingBag size={21} />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E4002B] px-1 text-[11px] font-bold text-white">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#E4002B]/10 blur-[100px]" aria-hidden="true" />
        <div className="absolute -bottom-40 -right-32 h-[420px] w-[420px] rounded-full bg-[#FFB3C2]/30 blur-[100px]" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
          <div>
            <p className="kicker !text-[#E4002B]">{t('pm.kicker')}</p>
            <h1 className="mt-4 font-display text-[32px] font-bold leading-[1.08] text-ink sm:text-[46px] lg:text-[52px]">
              {t('pm.t1')} <span style={{ color: RED }}>{t('pm.t2')}</span> {t('pm.t3')}
            </h1>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-steel sm:text-[16px]">
              {t('pm.sub')}
            </p>
            <ul className="mt-8 grid max-w-lg grid-cols-1 gap-3 sm:grid-cols-3">
              {chips.map((text, i) => {
                const Icon = CHIP_ICONS[i] ?? BadgeCheck
                return (
                  <li key={text} className="flex items-center gap-2.5 border border-[#E4002B]/15 bg-white px-3.5 py-3 shadow-sm">
                    <Icon size={17} className="shrink-0 text-[#E4002B]" aria-hidden="true" />
                    <span className="text-[12px] font-semibold leading-snug text-ink/80">{text}</span>
                  </li>
                )
              })}
            </ul>
          </div>
          </Reveal>

          <Reveal delay={180}>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl border border-[#E4002B]/25" aria-hidden="true" />
            <button
              onClick={() => setSelected(HERO_PRODUCT)}
              className="animate-float relative block w-full cursor-pointer"
              aria-label={t('card.open', { name: HERO_PRODUCT.name })}
            >
              <img
                src={HERO_PRODUCT.image}
                alt={HERO_PRODUCT.name}
                className="relative w-full rounded-3xl object-cover shadow-2xl shadow-[#E4002B]/20"
              />
              <span className="absolute bottom-4 left-4 rounded-2xl bg-white/95 px-4 py-2.5 text-left shadow-lg backdrop-blur">
                <span className="block text-[11px] font-bold uppercase tracking-wide text-[#E4002B]">{t('hero.hit')}</span>
                <span className="mt-0.5 block text-[13px] font-bold text-ink">{HERO_PRODUCT.name}</span>
                <span className="mt-0.5 block font-display text-[16px] font-bold text-[#E4002B]">
                  {fmt(priceFor(HERO_PRODUCT).total)} <span className="text-[10.5px] font-semibold text-steel">{t('hero.landed')}</span>
                </span>
              </span>
            </button>
          </div>
          </Reveal>
        </div>
      </section>

      {/* Catalog */}
      <section id="catalog" className="scroll-mt-24 bg-white py-14 md:py-20">
        <div className="container-x">
          <Reveal>
          <p className="kicker !text-[#E4002B]">{t('pm.catalogK')}</p>
          <h2 className="mt-3 font-display text-[26px] font-bold text-ink sm:text-[34px]">
            {t('pm.catalogT')}
          </h2>
          <p className="mt-2 max-w-lg text-[13.5px] leading-relaxed text-steel">
            {t('pm.catalogSub')}
          </p>
          </Reveal>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {POPMART_PRODUCTS.map((p, i) => (
              <div key={p.id} className="card-in h-full" style={{ animationDelay: `${Math.min(i, 8) * 70}ms` }}>
                <ProductCard p={p} onOpen={setSelected} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer note */}
      <footer className="border-t border-black/5 bg-[#FFF7F3] py-8">
        <div className="container-x">
          <p className="max-w-3xl text-[11.5px] leading-relaxed text-steel/80">
            {t('pm.note')}
          </p>
          <p className="mt-2 text-[11.5px] text-steel/60">
            <Link to="/" className="font-semibold text-ink/70 hover:text-[#E4002B]">OWshop</Link>
            {' · '}
            <Link to="/toys" className="font-semibold text-ink/70 hover:text-[#E4002B]">OWTOYS</Link>
          </p>
        </div>
      </footer>

      {selected && (
        <ProductModal p={selected} onClose={() => setSelected(null)} onAdd={addToCart} onSwitch={setSelected} />
      )}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  )
}
