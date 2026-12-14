import { AUCTIONS } from '../../data/auctions'
import { PORT_NAME, DEST_NAME, VEHICLE_TYPES } from '../../config'
import Field from '../ui/Field'
import Reveal from '../motion/Reveal'

/** Форма калькулятора. f — состояние формы, set(key, value) — обновление поля */
export default function CalcForm({ f, set, result }) {
  const { route } = result
  const num = (key) => ({ value: f[key], onChange: (e) => set(key, e.target.value) })

  return (
    <Reveal className="rounded-[20px] border border-line bg-panel-grad p-5 sm:p-7 2xl:p-8 3xl:rounded-3xl 3xl:p-[38px] 4xl:p-[46px]">
      <div className="grid gap-3.5 sm:grid-cols-2 3xl:gap-[18px]">
        <Field id="da-car" label="Цена автомобиля / ставка, $" type="number" inputMode="decimal" min="0" {...num('car')} />
        <Field id="da-auction" label="Аукцион" as="select" {...num('auction')}>
          {Object.entries(AUCTIONS).map(([k, a]) => <option key={k} value={k}>{a.n}</option>)}
        </Field>
        <Field id="da-yard" label="Площадка аукциона (штат / город)" as="select" wide {...num('yard')}>
          {Object.entries(AUCTIONS[f.auction].s).map(([state, yards]) => (
            <optgroup key={state} label={state}>
              {yards.map((y, i) => <option key={i} value={`${state}|${i}`}>{y[0]}</option>)}
            </optgroup>
          ))}
        </Field>
        <Field id="da-vtype" label="Тип автомобиля" as="select" {...num('vtype')}>
          {VEHICLE_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </Field>
        <Field id="da-port" label="Порт выгрузки" as="select" {...num('port')}>
          {Object.entries(PORT_NAME).map(([k, n]) => <option key={k} value={k}>{n}</option>)}
        </Field>
        <Field id="da-dest" label="Город в Беларуси" as="select" {...num('dest')}>
          {Object.entries(DEST_NAME).map(([k, n]) => <option key={k} value={k}>{n}</option>)}
        </Field>
        <Field id="da-customs" label="Таможня и платежи, $" type="number" inputMode="decimal" min="0" {...num('customs')} />
        <Field id="da-service" label="Услуги Delauto, BYN" type="number" inputMode="decimal" min="0" {...num('service')} />
        <Field id="da-reserve" label="Резерв на прочие расходы, $" type="number" inputMode="decimal" min="0" {...num('reserve')} />
        <Field id="da-repair" label="Ремонт и запчасти, $" type="number" inputMode="decimal" min="0" {...num('repair')} />
        <Field id="da-rate" label="Курс USD / BYN" type="number" inputMode="decimal" min="0" step="0.01" {...num('rate')} />
      </div>

      <label className="mt-[14px] flex items-center gap-[9px] text-[13px] text-[#b9c2cf] 3xl:text-[15px] 4xl:text-[17px]">
        <input type="checkbox" checked={f.insurance} onChange={(e) => set('insurance', e.target.checked)} className="accent-accent" /> Страхование груза
      </label>

      <div className="mt-[18px] rounded-[14px] border border-accent/[.18] bg-accent/[.035] p-[15px] text-[13px] text-[#cbd3dd] 3xl:p-[18px] 3xl:text-[15px] 4xl:text-[17px]">
        <b className="text-white">Маршрут</b>
        <br />
        {route.auction}{route.yard && `: ${route.yard}`} → {route.usPort} → {route.port} → {route.dest}
      </div>

      <p className="mb-0 mt-[14px] text-xs text-[#8a96a6] 3xl:text-sm 4xl:text-[17px]">
        Расчёт ориентировочный. Таможенные платежи зависят от возраста, объёма и типа двигателя, ремонт — от повреждений.
        Точную смету по вашему лоту подготовит менеджер.
      </p>
    </Reveal>
  )
}
