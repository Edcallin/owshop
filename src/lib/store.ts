import { useEffect, useState } from 'react'
import type { UrgencyId } from '../data/products'

// Демонстрационное хранилище пилота: корзина, заказы и заявки живут в localStorage
// этого браузера. Для реальных платежей и общей базы нужен сервер (см. README).

export interface CartItem {
  productId: string
  qty: number
  urgency: UrgencyId
}

export interface OrderLine extends CartItem {
  name: string
  total: number
}

export interface Order {
  id: string
  createdAt: string
  customer: { name: string; contact: string }
  lines: OrderLine[]
  total: number
  statusStep: number // 0..7 — индекс статуса из ORDER_STEPS
}

export interface ProductRequest {
  id: string
  createdAt: string
  title: string
  brand: string
  series: string
  variant: string
  link: string
  imageName: string
  comment: string
  country: string
  contact: string
}

const CART_KEY = 'owtoys_cart'
const ORDERS_KEY = 'owtoys_orders'
const REQUESTS_KEY = 'owtoys_requests'
const WISHLIST_KEY = 'owtoys_wishlist'

export const ORDER_STEPS = [
  'Заявка получена',
  'Оффер подтверждён',
  'Оплата получена',
  'Выкуп агентом',
  'Склад: приём и инспекция',
  'Консолидация и экспорт',
  'Таможня и last-mile',
  'Выдан клиенту',
]

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function write(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
  window.dispatchEvent(new Event('owtoys-store'))
}

function useStored<T>(key: string, fallback: T): T {
  const [value, setValue] = useState<T>(() => read(key, fallback))
  useEffect(() => {
    const sync = () => setValue(read(key, fallback))
    window.addEventListener('owtoys-store', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('owtoys-store', sync)
      window.removeEventListener('storage', sync)
    }
  }, [key, fallback])
  return value
}

export function useCart(): [CartItem[], (items: CartItem[]) => void] {
  const items = useStored<CartItem[]>(CART_KEY, [])
  return [items, (v) => write(CART_KEY, v)]
}

export function useOrders(): Order[] {
  return useStored<Order[]>(ORDERS_KEY, [])
}

export function addOrder(o: Order) {
  write(ORDERS_KEY, [...read<Order[]>(ORDERS_KEY, []), o])
}

export function useRequests(): ProductRequest[] {
  return useStored<ProductRequest[]>(REQUESTS_KEY, [])
}

export function useWishlist(): [string[], (ids: string[]) => void] {
  const ids = useStored<string[]>(WISHLIST_KEY, [])
  return [ids, (v) => write(WISHLIST_KEY, v)]
}

export function useToggleWishlist(): [string[], (id: string) => void] {
  const [ids, setIds] = useWishlist()
  return [ids, (id) => setIds(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id])]
}

export function addRequest(r: ProductRequest) {
  write(REQUESTS_KEY, [r, ...read<ProductRequest[]>(REQUESTS_KEY, [])])
}

export function nextId(prefix: string): string {
  return `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`
}
