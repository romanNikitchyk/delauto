import { useMemo, useState } from 'react'
import { Section, SectionHead } from '../ui/Section'
import CalcForm from './CalcForm'
import CalcResult from './CalcResult'
import { calculate, calcSummary, defaultYard } from '../../lib/calc'
import { DEFAULT_RATE } from '../../config'

const INITIAL = {
  car: '15000',
  auction: 'copart',
  yard: defaultYard('copart'),
  vtype: 'car',
  port: 'Klaipeda',
  dest: 'Brest',
  customs: '1950',
  service: '900',
  reserve: '250',
  repair: '3000',
  rate: String(DEFAULT_RATE),
  insurance: false,
}

/** onRequestQuote(summary) — вызывается по кнопке «Получить точный расчёт» */
export default function Calculator({ onRequestQuote }) {
  const [f, setF] = useState(INITIAL)

  const set = (key, value) =>
    setF((prev) => {
      const next = { ...prev, [key]: value }
      // при смене аукциона площадка сбрасывается на первую подходящую
      if (key === 'auction') next.yard = defaultYard(value)
      return next
    })

  const result = useMemo(() => calculate(f), [f])

  return (
    <Section id="delauto-calculator">
      <SectionHead kicker="Калькулятор Delauto BY" title="Сколько авто будет стоить в Беларуси?">
        Введите параметры — получите ориентировочную сумму в долларах и белорусских рублях.
      </SectionHead>
      <div className="grid items-start gap-[18px] lg:grid-cols-[1.05fr_.95fr] 3xl:gap-6">
        <CalcForm f={f} set={set} result={result} />
        <CalcResult result={result} onCta={() => onRequestQuote(calcSummary(f, result))} />
      </div>
    </Section>
  )
}
