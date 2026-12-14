# DelAuto — React + Vite + Tailwind

Сайт «Авто из США под ключ в Беларусь», переписанный с единого `index.html` на React-проект.

## Запуск

```bash
npm install
npm run dev       # разработка, http://localhost:5173
npm run build     # продакшен-сборка в папку dist/
npm run preview   # посмотреть собранную версию
```

## Структура

```
public/                 файлы, которые копируются в корень сайта как есть
  .htaccess             сжатие, кеш, SPA-маршрутизация (нужен Apache)
  send.php              приём заявок на почту (нужен PHP)
  robots.txt, sitemap.xml, favicon.svg
src/
  main.jsx              точка входа + BrowserRouter
  App.jsx               маршруты: /, /privacy, 404
  index.css             Tailwind + CSS-переменные ширины контейнера
  config.js             телефон, Telegram, webhook, Метрика, наценка, курс, порты
  data/
    auctions.js         ставки доставки и площадки аукционов (обновлять при новых котировках)
    content.js          тексты: услуги, шаги, FAQ, меню
    cars.js             каталог примеров и фильтры
  lib/
    calc.js             вся математика калькулятора (чистые функции)
    submitLead.js       отправка заявки на send.php, запасной вариант — WhatsApp
    analytics.js        цели Яндекс.Метрики / GA
    format.js           форматирование и валидация
  hooks/                useToast (уведомления), usePageMeta (title/robots)
  components/
    motion/             анимации (см. ниже)
    layout/             Header, Footer, SiteShell
    sections/           Hero, Trust, Services, Process, VinCheck, Cars, CarCard, Faq, LeadForm, Contacts
    calculator/         Calculator (состояние), CalcForm, CalcResult
    ui/                 Button, Field, Consent, Logo, Section, SocialIcons
  pages/                Home, Privacy, NotFound
```

## Перед публикацией

1. `YOUR-DOMAIN.by` → ваш домен: `index.html`, `public/robots.txt`, `public/sitemap.xml`, `public/send.php`.
2. `[ЗАПОЛНИТЕ ...]` → реквизиты: `src/components/layout/Footer.jsx` и `src/pages/Privacy.jsx`.
3. `public/send.php`: строки `$TO` и `$FROM`.
4. `src/config.js`: `ymId`, `phone`, `phoneView`, `telegram`.
5. `npm run build`, затем загрузите **содержимое папки `dist/`** в `public_html` / `www` (включая `.htaccess`).
6. После включения SSL раскомментируйте редирект на HTTPS в `.htaccess`.

Если на хостинге нет PHP, заявки открывают WhatsApp с готовым текстом (как и раньше).

## Tailwind

Брейкпоинты (`tailwind.config.js`) повторяют адаптив исходного сайта:
`xs` 401, `sm` 560, `md` 851, `lg` 1101, `xl` 1280, `2xl` 1440, `3xl` 1680, `4xl` 2200.
Цвета: `bg`, `panel`, `line`, `muted`, `accent`.

## Анимации (библиотека `motion`)

Все анимации лежат в `src/components/motion/` и подключаются точечно; логика сайта от них не зависит.

| Компонент | Где используется | Что делает |
|---|---|---|
| `CarLineArt` | Hero | контур пикапа (Ram 1500) «вычерчивается» при загрузке; при прокрутке уезжает вправо, колёса крутятся, дорога бежит назад |
| `WordReveal` | заголовок Hero | слова по очереди проявляются из размытия (идея React Bits «BlurText») |
| `Process` + `MiniCar` | «4 шага до ключей» | дорога США → Беларусь: машина едет по мере прокрутки, пройденные шаги загораются |
| `VelocityMarquee` | под плашками преимуществ | бегущая строка Copart · IAAI · порты; ускоряется и разворачивается от скорости прокрутки (идея React Bits «Scroll Velocity») |
| `TiltCard` | услуги, авто | подсветка-«фара» за курсором, у авто ещё и 3D-наклон (идея Aceternity «3D Card / Card Spotlight») |
| `AnimatedNumber` | итог калькулятора | сумма плавно «докручивается» при изменении (идея React Bits «CountUp») |
| `Reveal` | заголовки, формы, FAQ, плашки | мягкое появление при прокрутке, один раз |
| `ScrollScale` | блок контактов | «подъезжает»: растёт с 92% до 100% при прокрутке (приём Apple) |
| `ScrollProgress` | вся главная | неоновая полоса прогресса прокрутки вверху |

Фильтр машин анимирован через `AnimatePresence` (карточки плавно уходят и перестраиваются).

Если у человека в системе включено «уменьшить движение», `MotionConfig reducedMotion="user"` (в `App.jsx`) отключает перемещения и масштаб, остаётся только плавное появление. Бегущая строка в этом режиме стоит на месте.

Убрать любую анимацию можно, заменив её обёртку обычным `<div>` — остальное не затронется.
