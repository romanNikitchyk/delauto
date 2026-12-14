/* ===== НАСТРОЙКИ САЙТА ===== */
export const CONFIG = {
  phone: '375298999955', // номер для tel / WhatsApp / Viber (без +)
  phoneView: '+375 29 899-99-55',
  telegram: 'delautoby', // username без @ — появится кнопка Telegram; '' — скрыть
  webhook: '/send.php', // скрипт приёма заявок на почту; '' — сразу открывать WhatsApp
  ymId: '', // номер счётчика Яндекс.Метрики, например 12345678
  instagram: 'https://www.instagram.com/delautoby?cnvx=bnZ3cWZ4ZHZrZDQ1',
  tiktok: 'https://www.tiktok.com/@delautoby?_r=1&_t=ZS-9BmM5vH9gIS',
}

/** Наценка 30% на ставки Atlantic Express (доставка по США и море); на сайте не показывается */
export const MARKUP = 1.3
export const DEFAULT_RATE = 3.05

/** Стоимость доставки порт выгрузки → город РБ, $ */
export const PORT_BY = {
  Klaipeda: { Brest: 1080, Minsk: 950 },
  Poti: { Brest: 2800, Minsk: 2600 },
}
export const PORT_NAME = { Klaipeda: 'Клайпеда', Poti: 'Поти' }
export const DEST_NAME = { Brest: 'Брест', Minsk: 'Минск' }

export const VEHICLE_TYPES = [
  { value: 'car', label: 'Седан / легковой' },
  { value: 'suv', label: 'SUV / кроссовер' },
  { value: 'pickup', label: 'Пикап / большой SUV' },
]

export const LEAD_BODY_TYPES = ['SUV / кроссовер', 'Седан', 'Купе', 'Пикап', 'Электромобиль', 'Другое']
