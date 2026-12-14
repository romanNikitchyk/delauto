import { AUCTIONS, SEA, US_PORTS_RU } from '../data/auctions'
import { MARKUP, DEFAULT_RATE, PORT_BY, PORT_NAME, DEST_NAME } from '../config'
import { toNum, money, bynFmt } from './format'

/** Аукционный сбор: до $5000 включительно — $1000; свыше $5000 — $1200; свыше $10000 — 10% */
export function auctionFee(bid) {
  if (bid > 10000) return bid * 0.1
  if (bid > 5000) return 1200
  return bid > 0 ? 1000 : 0
}

/** Площадка по значению селекта "Штат|индекс" */
export function getYard(auctionId, yardValue) {
  const [state, i] = String(yardValue).split('|')
  const list = AUCTIONS[auctionId]?.s[state]
  return (list && list[+i]) || null
}

/** Площадка по умолчанию при выборе аукциона */
export function defaultYard(auctionId) {
  const states = AUCTIONS[auctionId].s
  if (states.Illinois) return 'Illinois|0'
  return Object.keys(states)[0] + '|0'
}

const VEHICLE_INDEX = { car: 0, suv: 1, pickup: 2 }

/** Полный расчёт. f — значения формы (строки из инпутов) */
export function calculate(f) {
  const car = toNum(f.car)
  const customs = toNum(f.customs)
  const serviceByn = toNum(f.service)
  const reserve = toNum(f.reserve)
  const repair = toNum(f.repair)
  const rate = toNum(f.rate, DEFAULT_RATE) || DEFAULT_RATE
  const insurance = f.insurance ? car * 0.015 : 0

  const auction = AUCTIONS[f.auction]
  const yard = getYard(f.auction, f.yard)
  const vi = VEHICLE_INDEX[f.vtype]

  let truck = 0
  let seaBase = 0
  let portIndex = 0
  if (yard) {
    portIndex = yard[1]
    truck = f.vtype === 'car' ? yard[2] : f.vtype === 'suv' ? yard[3] || yard[2] : yard[4] || yard[2]
    seaBase = SEA[f.port][portIndex][vi]
  }

  const inland = truck * MARKUP
  const sea = seaBase * MARKUP
  const land = PORT_BY[f.port]?.[f.dest] || 0
  const auctionFeeUsd = auctionFee(car)
  const service = serviceByn / rate
  const total = car + auctionFeeUsd + inland + sea + land + customs + service + repair + reserve + insurance

  return {
    rate,
    total,
    totalByn: total * rate,
    rows: {
      car,
      auction: auctionFeeUsd,
      inland,
      sea,
      land,
      customs,
      serviceByn,
      repair,
      other: reserve + insurance,
    },
    route: {
      auction: auction?.n || '',
      yard: yard ? yard[0] : '',
      usPort: US_PORTS_RU[portIndex],
      port: PORT_NAME[f.port],
      dest: DEST_NAME[f.dest],
    },
  }
}

/** Текст расчёта для вставки в заявку */
export function calcSummary(f, result) {
  const vt = { car: 'Седан / легковой', suv: 'SUV / кроссовер', pickup: 'Пикап / большой SUV' }[f.vtype]
  const { route } = result
  return (
    `Расчёт с сайта: авто $${Math.round(toNum(f.car))}, ${route.auction}` +
    (route.yard ? ` (${route.yard})` : '') +
    `, ${vt}, → ${route.port} → ${route.dest}, итого ≈ ${money(result.total)} (≈ ${bynFmt(result.totalByn)} BYN)`
  )
}
