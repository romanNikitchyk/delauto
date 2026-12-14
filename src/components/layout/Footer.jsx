import { Link } from 'react-router-dom'
import SocialIcons from '../ui/SocialIcons'

export default function Footer() {
  return (
    <footer className="mx-auto max-w-[var(--max)] border-t border-line px-[var(--gx)] pb-[45px] pt-7 text-[13px] text-[#8994a3] 3xl:text-[15px] 4xl:text-[17px]">
      <div className="flex flex-col gap-5 md:flex-row md:justify-between">
        <div>
          <strong className="text-white">DELAUTO — Авто из США</strong>
          <br />
          Подбор · Покупка · Доставка · Таможенное оформление
        </div>
        <div className="md:text-right">
          🇧🇾 Беларусь · Брест
          <SocialIcons />
        </div>
      </div>
      <div className="mt-[18px] border-t border-line pt-4 text-xs leading-[1.7] text-[#7c8797]">
        [ЗАПОЛНИТЕ: ИП Фамилия Имя Отчество / ООО «Название»], УНП [ЗАПОЛНИТЕ 000000000]. Зарегистрирован(а): [ЗАПОЛНИТЕ:
        орган и дата регистрации]. Адрес: [ЗАПОЛНИТЕ: г. Брест, улица, дом]. E-mail: [ЗАПОЛНИТЕ].
        <br />
        <Link to="/privacy" className="text-[#aab4c2] underline hover:text-accent">
          Политика обработки персональных данных
        </Link>
      </div>
    </footer>
  )
}
