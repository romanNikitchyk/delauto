import { useEffect, useRef, useState } from 'react'
import { Section, SectionHead } from '../ui/Section'
import Field from '../ui/Field'
import Button from '../ui/Button'
import Consent from '../ui/Consent'
import Reveal from '../motion/Reveal'
import { useToast } from '../../hooks/useToast'
import { submitLead } from '../../lib/submitLead'
import { validPhone } from '../../lib/format'
import { CONFIG, LEAD_BODY_TYPES } from '../../config'

/**
 * message / onMessageChange — «Что ищете?» хранится выше (в Home),
 * чтобы калькулятор мог подставить в него свой расчёт.
 * focusSignal — при изменении числа фокус переходит на поле «Имя».
 */
export default function LeadForm({ message, onMessageChange, focusSignal }) {
  const toast = useToast()
  const nameRef = useRef(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [budget, setBudget] = useState('')
  const [body, setBody] = useState(LEAD_BODY_TYPES[0])
  const [honeypot, setHoneypot] = useState('')
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (!focusSignal) return
    const t = setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 500)
    return () => clearTimeout(t)
  }, [focusSignal])

  const onSubmit = async (e) => {
    e.preventDefault()
    if (honeypot) return // антиспам: поле скрыто, человек его не заполнит
    const okName = !!name.trim()
    const okPhone = validPhone(phone.trim())
    setErrors({ name: !okName, phone: !okPhone, consent: !consent })
    if (!okName || !okPhone) return toast('Укажите имя и телефон')
    if (!consent) return toast('Подтвердите согласие на обработку персональных данных')

    const { sent } = await submitLead('lead', {
      Имя: name.trim(),
      Телефон: phone.trim(),
      'Бюджет, $': budget,
      Тип: body,
      Запрос: message.trim(),
    })
    toast(sent ? 'Заявка отправлена. Delauto свяжется с вами.' : `Открываем WhatsApp — отправьте сообщение, и мы ответим. Или позвоните: ${CONFIG.phoneView}`)
    setName(''); setPhone(''); setBudget(''); setBody(LEAD_BODY_TYPES[0]); onMessageChange(''); setConsent(false); setErrors({})
  }

  return (
    <Section id="delauto-lead">
      <SectionHead kicker="Заявка" title="Подберём автомобиль под ваш бюджет">
        Оставьте параметры — менеджер Delauto свяжется с вами.
      </SectionHead>
      <Reveal as="form" noValidate onSubmit={onSubmit} className="relative rounded-[20px] border border-line bg-panel-grad p-5 sm:p-7 2xl:p-8 3xl:rounded-3xl 3xl:p-[38px] 4xl:p-[46px]">
        <div className="grid gap-3.5 sm:grid-cols-2 3xl:gap-[18px]">
          <Field id="da-name" label="Ваше имя" type="text" placeholder="Имя" autoComplete="name" inputRef={nameRef} value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
          <Field id="da-phone" label="Телефон / Viber / WhatsApp" type="tel" placeholder="+375" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} error={errors.phone} />
          <Field id="da-budget" label="Бюджет, $" type="number" inputMode="decimal" placeholder="Например, 25000" value={budget} onChange={(e) => setBudget(e.target.value)} />
          <Field id="da-body" label="Тип автомобиля" as="select" value={body} onChange={(e) => setBody(e.target.value)}>
            {LEAD_BODY_TYPES.map((t) => <option key={t}>{t}</option>)}
          </Field>
          <Field id="da-message" label="Что ищете?" type="text" placeholder="Марка, модель, год, комплектация" wide value={message} onChange={(e) => onMessageChange(e.target.value)} />
        </div>
        <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} className="absolute -left-[9999px] opacity-0" />
        <Consent id="da-consent" checked={consent} onChange={setConsent} error={errors.consent} />
        <Button type="submit" className="mt-4 w-full">Отправить заявку →</Button>
      </Reveal>
    </Section>
  )
}
