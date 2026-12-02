import { ShoppingBag, Menu, X, Globe } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../lib/store'
import { useLang } from '../lib/i18n'

const NAV_KEYS = [
  { href: '#stores', key: 'mnav.stores' },
  { href: '#model', key: 'mnav.model' },
  { href: '#request', key: 'mnav.find' },
  { href: '#track', key: 'mnav.track' },
]

export default function MarketHeader({ onOpenCart }: { onOpenCart: () => void }) {
  const [cart] = useCart()
  const [open, setOpen] = useState(false)
  const count = cart.reduce((a, b) => a + b.qty, 0)
  const { t, lang, setLang } = useLang()

  return (
    <header className="sticky top-0 z-40 bg-ink/95 shadow-lg shadow-ink/10 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="font-display text-lg font-bold text-white">
          OW<span className="text-indigo-3">shop</span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Marketplace">
          {NAV_KEYS.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-[13px] font-semibold text-white/75 transition-colors hover:text-indigo-3"
            >
              {t(n.key)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-[12px] font-bold" role="group" aria-label="Language">
            <Globe size={15} className="mr-0.5 text-white/60" aria-hidden="true" />
            <button
              onClick={() => setLang('ru')}
              aria-pressed={lang === 'ru'}
              className={`px-1.5 py-1 transition-colors ${lang === 'ru' ? 'text-indigo-3 underline underline-offset-4' : 'text-white/60 hover:text-white'}`}
            >
              RU
            </button>
            <button
              onClick={() => setLang('zh')}
              aria-pressed={lang === 'zh'}
              className={`px-1.5 py-1 transition-colors ${lang === 'zh' ? 'text-indigo-3 underline underline-offset-4' : 'text-white/60 hover:text-white'}`}
            >
              中文
            </button>
          </div>
          <button
            onClick={onOpenCart}
            className="relative inline-flex h-11 w-11 items-center justify-center text-white transition-colors hover:text-indigo-3"
            aria-label={`${t('cart.title')}, ${count}`}
          >
            <ShoppingBag size={21} />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-3 px-1 text-[11px] font-bold text-ink">
                {count}
              </span>
            )}
          </button>
          <button
            className="inline-flex h-11 w-11 items-center justify-center text-white lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-ink px-5 pb-5 pt-2 lg:hidden" aria-label="Mobile">
          {NAV_KEYS.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-[15px] font-semibold text-white/85 hover:text-indigo-3"
            >
              {t(n.key)}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
