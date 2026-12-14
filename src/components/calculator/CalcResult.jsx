import { money, bynFmt } from '../../lib/format'
import Button from '../ui/Button'
import Reveal from '../motion/Reveal'
import AnimatedNumber from '../motion/AnimatedNumber'

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-[15px] border-b border-white/[.06] py-[11px] text-sm 3xl:py-[13px] 3xl:text-base 4xl:text-lg">
      <span className="text-[#aeb8c6]">{label}</span>
      <span className="whitespace-nowrap font-bold">{value}</span>
    </div>
  )
}

/** Итоговая смета справа от формы */
export default function CalcResult({ result, onCta }) {
  const r = result.rows
  return (
    <Reveal delay={0.12} className="rounded-[20px] border border-line bg-panel-grad p-5 sm:p-7 lg:sticky lg:top-[18px] lg:[@media(max-height:760px)]:static 2xl:p-8 3xl:rounded-3xl 3xl:p-[38px] 4xl:p-[46px]">
      <h3 className="mb-[5px] mt-0">Итог до города в Беларуси</h3>
      <div className="mb-0.5 mt-2 text-[32px] font-black tracking-[-.04em] text-accent xs:text-[36px] sm:text-[42px] 3xl:text-[56px] 4xl:text-[68px]">
        <span className="sr-only" aria-live="polite">{money(result.total)}</span>
        <AnimatedNumber value={result.total} format={money} />
      </div>
      <div className="mb-5 text-base text-[#cbd3dd] 3xl:text-xl">
        ≈ <AnimatedNumber value={result.totalByn} format={bynFmt} /> BYN
      </div>
      <div className="border-t border-line">
        <Row label="Автомобиль" value={money(r.car)} />
        <Row label="Аукционный сбор" value={money(r.auction)} />
        <Row label="Доставка по США" value={money(r.inland)} />
        <Row label="Море до порта" value={money(r.sea)} />
        <Row label="Порт → город РБ" value={money(r.land)} />
        <Row label="Таможня и платежи" value={money(r.customs)} />
        <Row label="Услуги Delauto" value={`${bynFmt(r.serviceByn)} BYN`} />
        <Row label="Ремонт" value={money(r.repair)} />
        <Row label="Прочие / страхование" value={money(r.other)} />
      </div>
      <Button type="button" onClick={onCta} goal="calc_cta" className="mt-[22px] w-full">Получить точный расчёт</Button>
    </Reveal>
  )
}
