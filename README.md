# OWshop — маркетплейс товаров из-за рубежа

Демо-пилот маркетплейса с тематическими витринами. Публичная версия: https://ynr363trvma76.ok.kimi.link

## Витрины

| Маршрут | Описание |
| --- | --- |
| `/` | Главная маркетплейса OWshop (витрины, модель, сорсинг, трекинг) |
| `/#/toys` | **OWTOYS** — коллекционные игрушки и арт-тои (чёрный + фиолетовый) |
| `/#/popmart` | **Pop Mart** — бренд-витрина с 12 фигурками (красное оформление) |

## Стек

- React 19 + TypeScript + Vite 7
- Tailwind CSS 3 (+ набор компонентов `src/components/ui`)
- HashRouter (SPA, статический хостинг)
- Двуязычие RU / 中文 — словари в `src/lib/i18n.tsx`, выбор языка хранится в `localStorage`
- Корзина, заказы, заявки и избранное — локально в браузере (`src/lib/store.ts`)

## Запуск

```bash
npm install
npm run dev      # дев-сервер с hot-reload
```

## Сборка

```bash
npm run build    # продакшен-сборка в dist/
```

## Структура

```
src/
  pages/         Marketplace.tsx, Toys.tsx, PopMart.tsx
  components/    Header, Catalog, ProductCard, ProductModal, CartDrawer,
                 RequestForm, TrackOrder, HowItWorks, TrustSection, Reveal
  data/products.ts   # каталог товаров + правила цены «под ключ»
  lib/i18n.tsx       # словари RU / ZH всего интерфейса
  lib/store.ts       # корзина, заказы, заявки, избранное (localStorage)
public/
  products/      фото товаров (p1..p6 + ракурсы b/c, pm1..pm12)
  media/         фоны и обложки
```

## Как добавить товар

1. Положите фото в `public/products/` (квадрат, `.jpg`).
2. Добавьте объект в `PRODUCTS` (OWTOYS) или `POPMART_PRODUCTS` (Pop Mart) в `src/data/products.ts`.
3. Цена «под ключ» считается автоматически: товар + сбор 15% + доставка по весу + пошлина.

Дополнительные ракурсы для галереи карточки: добавьте файлы `<фото>b.jpg` и `<фото>c.jpg` и id товара в `GALLERY_3` в `src/data/products.ts`.

## Тексты и перевод

Все строки интерфейса — в `src/lib/i18n.tsx` (объекты `RU` и `ZH` с одинаковой структурой). Названия и описания товаров — данные каталога, хранятся в `src/data/products.ts` на русском.
