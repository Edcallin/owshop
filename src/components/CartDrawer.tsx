import { useState } from 'react'
import { X, Trash2, CheckCircle2 } from 'lucide-react'
import { ALL_PRODUCTS, URGENCY, priceFor, fmt } from '../data/products'
import { useCart, addOrder, nextId, type Order } from '../lib/store'
import { useLang } from '../lib/i18n'

export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [cart, setCart] = useCart()
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [error, setError] = useState('')
  const [placed, setPlaced] = useState<Order | null>(null)
  const { t, tarr, lang } = useLang()
  const urgencyNames = tarr<string[]>('urgency')

  const lines = cart
    .map((c) => {
      const p = ALL_PRODUCTS.find((x) => x.id === c.productId)
      return p ? { ...c, product: p, price: priceFor(p, c.urgency) } : null
    })
    .filter(Boolean) as { productId: string; qty: number; urgency: (typeof cart)[number]['urgency']; product: (typeof ALL_PRODUCTS)[number]; price: ReturnType<typeof priceFor> }[]

  const total = lines.reduce((a, l) => a + l.price.total * l.qty, 0)

  const remove = (id: string) => setCart(cart.filter((c) => c.productId !== id))
  const setQty = (id: string, qty: number) =>
    setCart(cart.map((c) => (c.productId === id ? { ...c, qty: Math.max(1, Math.min(9, qty)) } : c)))

  const submit = () => {
    if (!name.trim()) return setError(t('cart.errName'))
    if (!contact.trim() || contact.trim().length < 5) return setError(t('cart.errContact'))
    const order: Order = {
      id: nextId('OW'),
      createdAt: new Date().toLocaleString(lang === 'zh' ? 'zh-CN' : 'ru-RU'),
      customer: { name: name.trim(), contact: contact.trim() },
      lines: lines.map((l) => ({
        productId: l.productId,
        qty: l.qty,
        urgency: l.urgency,
        name: l.product.name,
        total: l.price.total * l.qty,
      })),
      total,
      statusStep: 1,
    }
    addOrder(order)
    setCart([])
    setPlaced(order)
    setError('')
  }

  const close = () => {
    setPlaced(null)
    setError('')
    onClose()
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 bg-deep/60 backdrop-blur-sm" onClick={close} role="dialog" aria-modal="true" aria-label={t('cart.title')}>
      <aside
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#C9CEDA] px-5 py-4">
          <h3 className="font-display text-[17px] font-semibold text-ink">{t('cart.title')}</h3>
          <button
            onClick={close}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#C9CEDA] text-steel hover:border-rust hover:text-rust"
            aria-label={t('cart.close')}
          >
            <X size={18} />
          </button>
        </div>

        {placed ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <CheckCircle2 size={56} className="text-indigo" aria-hidden="true" />
            <h4 className="mt-5 font-display text-[19px] font-semibold text-ink">{t('cart.placedTitle', { id: placed.id })}</h4>
            <p className="mt-3 text-[13.5px] leading-relaxed text-steel">
              {t('cart.placedSub', { contact: placed.customer.contact })}
            </p>
            <a href="#track" onClick={close} className="btn-primary mt-6">
              {t('cart.placedCta')}
            </a>
          </div>
        ) : lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="font-display text-[17px] font-semibold text-ink">{t('cart.emptyTitle')}</p>
            <p className="mt-2 text-[13.5px] text-steel">{t('cart.emptySub')}</p>
            <a href="#catalog" onClick={close} className="btn-primary mt-6">
              {t('cart.emptyCta')}
            </a>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {lines.map((l) => {
                const uIdx = URGENCY.findIndex((u) => u.id === l.urgency)
                return (
                  <div key={l.productId} className="mb-4 flex gap-3 border-b border-[#C9CEDA] pb-4">
                    <img src={l.product.image} alt={l.product.name} className="h-20 w-20 shrink-0 object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13.5px] font-bold text-ink">{l.product.name}</p>
                      <p className="mt-0.5 text-[11.5px] text-steel">
                        {urgencyNames[uIdx] ?? URGENCY[uIdx]?.name} · {fmt(l.price.total)} {t('cart.perUnit')}
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center border border-[#C9CEDA]">
                          <button onClick={() => setQty(l.productId, l.qty - 1)} className="h-8 w-8 text-[15px] font-bold text-steel hover:text-indigo" aria-label={t('cart.minus')}>−</button>
                          <span className="w-8 text-center text-[13px] font-bold">{l.qty}</span>
                          <button onClick={() => setQty(l.productId, l.qty + 1)} className="h-8 w-8 text-[15px] font-bold text-steel hover:text-indigo" aria-label={t('cart.plus')}>+</button>
                        </div>
                        <span className="text-[14px] font-bold text-indigo">{fmt(l.price.total * l.qty)}</span>
                        <button onClick={() => remove(l.productId)} className="inline-flex h-8 w-8 items-center justify-center text-steel hover:text-rust" aria-label={t('cart.remove')}>
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="border-t border-[#C9CEDA] px-5 py-4">
              <div className="mb-4 flex items-baseline justify-between">
                <span className="text-[14px] font-bold">{t('cart.total')}</span>
                <span className="font-display text-[22px] font-bold text-indigo">{fmt(total)}</span>
              </div>
              <label className="label" htmlFor="cart-name">{t('cart.name')}</label>
              <input id="cart-name" className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('cart.namePh')} />
              <label className="label mt-3" htmlFor="cart-contact">{t('cart.contact')}</label>
              <input id="cart-contact" className="field" value={contact} onChange={(e) => setContact(e.target.value)} placeholder={t('cart.contactPh')} />
              {error && <p className="mt-2 text-[12.5px] font-semibold text-rust" role="alert">{error}</p>}
              <button onClick={submit} className="btn-lime mt-4 w-full">
                {t('cart.submit', { total: fmt(total) })}
              </button>
              <p className="mt-2.5 text-[11px] leading-relaxed text-steel">
                {t('cart.note')}
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
