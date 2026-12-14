import { SERVICES } from '../../data/content'
import { Section, SectionHead } from '../ui/Section'
import TiltCard from '../motion/TiltCard'

export default function Services() {
  return (
    <Section id="delauto-services">
      <SectionHead kicker="Что делаем" title="Всё под ключ">
        От поиска лота до доставки автомобиля в Беларусь — один процесс и понятная смета.
      </SectionHead>
      <div className="grid gap-3.5 md:grid-cols-3 3xl:gap-[18px]">
        {SERVICES.map((s, i) => (
          <TiltCard key={s.title} maxTilt={0} delay={(i % 3) * 0.08} className="min-h-[190px] rounded-[18px] border border-line bg-card p-[25px] 2xl:p-7 3xl:min-h-[230px] 3xl:rounded-[22px] 3xl:p-[34px] 4xl:min-h-[270px] 4xl:p-10">
            <div className="mb-6 grid h-[42px] w-[42px] place-items-center rounded-xl bg-[#192117] font-black text-accent 3xl:mb-[30px] 3xl:h-[50px] 3xl:w-[50px] 3xl:text-[17px]">
              {String(i + 1).padStart(2, '0')}
            </div>
            <h3 className="mb-[9px] mt-0 text-[19px] 3xl:text-[23px] 4xl:text-[27px]">{s.title}</h3>
            <p className="m-0 text-sm text-muted 2xl:text-[15px] 3xl:text-[17px] 4xl:text-[19px]">{s.text}</p>
          </TiltCard>
        ))}
      </div>
    </Section>
  )
}
