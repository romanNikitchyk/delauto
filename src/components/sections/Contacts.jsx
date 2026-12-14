import { CONFIG } from '../../config'
import Button from '../ui/Button'
import ScrollScale from '../motion/ScrollScale'

export default function Contacts() {
  return (
    <section id="delauto-contacts" className="mx-auto max-w-[var(--max)] px-[var(--gx)] py-[60px]">
      <ScrollScale className="flex flex-col items-start justify-between gap-[30px] rounded-3xl border border-[#3a4720] bg-[#10150d] bg-cta p-7 sm:p-[42px] md:flex-row md:items-center lg:p-[42px] 3xl:rounded-[30px] 3xl:p-14 4xl:p-[72px]">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-[.12em] text-accent 3xl:text-[13px]">DELAUTO · БЕЛАРУСЬ</div>
          <h2 className="mb-2 mt-2 text-[27px] font-black leading-[1.02] tracking-[-.05em] xs:text-[31px] sm:text-[34px] lg:text-[40px] 3xl:text-[52px] 4xl:text-[64px]">
            Наша цель — Ваша мечта.
          </h2>
          <p className="m-0 text-[#aeb89c] 3xl:text-lg 4xl:text-[21px]">
            Подбор · покупка · доставка · таможенное оформление · ремонт. Брест и вся Беларусь.
          </p>
        </div>
        <div className="flex w-full flex-col gap-2.5 md:w-auto md:min-w-[220px] lg:min-w-[250px] 3xl:min-w-[300px] 4xl:min-w-[360px]">
          <Button href={`tel:+${CONFIG.phone}`} goal="click_tel">Позвонить {CONFIG.phoneView}</Button>
          <Button href={`https://wa.me/${CONFIG.phone}`} variant="secondary" target="_blank" rel="noopener" goal="click_whatsapp">
            WhatsApp
          </Button>
          <Button href={`viber://chat?number=%2B${CONFIG.phone}`} variant="secondary" goal="click_viber">Viber</Button>
          {CONFIG.telegram && (
            <Button href={`https://t.me/${CONFIG.telegram}`} variant="secondary" target="_blank" rel="noopener" goal="click_telegram">
              Telegram
            </Button>
          )}
        </div>
      </ScrollScale>
    </section>
  )
}
