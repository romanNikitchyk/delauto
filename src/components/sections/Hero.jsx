import { HERO_STATS } from '../../data/content'
import Button from '../ui/Button'
import Reveal from '../motion/Reveal'
import WordReveal from '../motion/WordReveal'
import CarLineArt from '../motion/CarLineArt'

export default function Hero() {
  return (
    <section className="relative mx-auto max-w-[var(--max)] px-[var(--gx)] pb-20 pt-[45px] sm:pt-[70px] 3xl:pb-28 3xl:pt-[100px] 4xl:pb-[140px] 4xl:pt-[130px]">
      <Reveal y={12} className="inline-flex items-center gap-2 rounded-full border border-[#2d3947] px-3 py-[7px] text-xs uppercase tracking-[.11em] text-[#cbd3dd] 3xl:px-3.5 3xl:py-2 3xl:text-[13px]">
        <span className="h-[7px] w-[7px] rounded-full bg-accent shadow-[0_0_16px_#d8ff35]" /> 🇧🇾 Работаем по всей Беларуси
      </Reveal>

      <WordReveal
        className="mb-[22px] mt-6 max-w-[850px] text-[40px] font-black leading-[.95] tracking-[-.06em] xs:text-[clamp(44px,7vw,88px)] 3xl:max-w-[1100px] 3xl:text-[112px] 4xl:max-w-[1350px] 4xl:text-[140px]"
        lines={[{ text: 'Авто из США' }, { text: 'под ключ в Беларусь.', className: 'text-accent' }]}
        delay={0.15}
      />

      <Reveal as="p" delay={0.7} className="mb-[30px] mt-0 max-w-[650px] text-[19px] text-[#aeb8c6] 2xl:max-w-[720px] 2xl:text-xl 3xl:max-w-[820px] 3xl:text-[23px] 4xl:max-w-[980px] 4xl:text-[27px]">
        Подбор и покупка на Copart, IAAI и Manheim. Проверяем VIN и историю, считаем бюджет до вашего города и
        контролируем доставку от США до Беларуси.
      </Reveal>

      <Reveal delay={0.85} className="flex flex-wrap gap-3 [&>a]:max-xs:w-full">
        <Button href="#delauto-calculator" goal="hero_calc">Рассчитать стоимость →</Button>
        <Button href="#delauto-lead" variant="secondary" goal="hero_lead">Подобрать авто</Button>
      </Reveal>

      <Reveal delay={1} className="mt-12 grid max-w-[690px] grid-cols-1 gap-2.5 border-t border-line pt-[22px] xs:grid-cols-3 sm:gap-3.5 2xl:max-w-[760px] 3xl:mt-16 3xl:max-w-[880px] 4xl:max-w-[1040px]">
        {HERO_STATS.map((s) => (
          <div key={s.title}>
            <strong className="block text-lg sm:text-[25px] 3xl:text-[30px] 4xl:text-[36px]">{s.title}</strong>
            <small className="text-muted 3xl:text-[15px] 4xl:text-[17px]">{s.text}</small>
          </div>
        ))}
      </Reveal>

      <CarLineArt className="mx-auto mt-14 max-w-[980px] md:ml-auto md:mr-0 xl:absolute xl:right-[var(--gx)] xl:top-1/2 xl:mt-0 xl:w-[40%] xl:max-w-none xl:-translate-y-1/2" />
    </section>
  )
}
