import { useState } from 'react'
import { Section, SectionHead } from '../ui/Section'
import Field from '../ui/Field'
import Button from '../ui/Button'
import Consent from '../ui/Consent'
import Reveal from '../motion/Reveal'
import { useToast } from '../../hooks/useToast'
import { submitLead } from '../../lib/submitLead'
import { validPhone, validVinOrLot } from '../../lib/format'
import { CONFIG } from '../../config'

export default function VinCheck() {
  const toast = useToast()
  const [vin, setVin] = useState('')
  const [phone, setPhone] = useState('')
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState({})

  const onSubmit = async (e) => {
    e.preventDefault()
    const v = vin.trim().toUpperCase()
    const okVin = validVinOrLot(v)
    const okPhone = validPhone(phone.trim())
    setErrors({ vin: !okVin, phone: !okPhone, consent: !consent })
    if (!okVin) return toast('Введите VIN (17 символов) или номер лота (цифры)')
    if (!okPhone) return toast('Укажите телефон для ответа')
    if (!consent) return toast('Подтвердите согласие на обработку персональных данных')

    const { sent } = await submitLead('vin', { 'VIN / лот': v, Телефон: phone.trim() })
    toast(sent ? 'Заявка отправлена. Delauto свяжется с вами.' : `Открываем WhatsApp — отправьте сообщение, и мы ответим. Или позвоните: ${CONFIG.phoneView}`)
    setVin('')
    setPhone('')
    setConsent(false)
    setErrors({})
  }

  return (
    <Section id="delauto-vin">
      <SectionHead kicker="VIN / LOT" title="Проверим конкретный автомобиль">
        Пришлите VIN или номер лота — проверим историю и оценим, стоит ли участвовать в торгах.
      </SectionHead>
      <Reveal
        as="form"
        noValidate
        onSubmit={onSubmit}
        className="grid items-end gap-3 rounded-[20px] border border-line bg-panel-grad p-5 sm:p-7 md:grid-cols-[1.2fr_1fr_auto] 2xl:p-8 3xl:rounded-3xl 3xl:p-[38px] 4xl:p-[46px]"
      >
        <Field id="da-vin" label="VIN (17 символов) или номер лота" type="text" placeholder="1HGCM82633A004352 или 45678912" autoComplete="off" maxLength={17} value={vin} onChange={(e) => setVin(e.target.value)} error={errors.vin} />
        <Field id="da-vinphone" label="Телефон / Viber / WhatsApp" type="tel" placeholder="+375" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} error={errors.phone} />
        <Button type="submit">Проверить →</Button>
        <Consent id="da-vin-consent" checked={consent} onChange={setConsent} error={errors.consent} className="!mt-0 md:col-span-3" />
      </Reveal>
    </Section>
  )
}
