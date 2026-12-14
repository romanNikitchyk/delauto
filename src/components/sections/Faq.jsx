import { FAQ } from '../../data/content'
import { Section, SectionHead } from '../ui/Section'
import Reveal from '../motion/Reveal'

export default function Faq() {
  return (
    <Section id="delauto-faq">
      <SectionHead kicker="Вопросы" title="Частые вопросы" />
      <div className="grid gap-2.5">
        {FAQ.map((item, i) => (
          <Reveal key={item.q} delay={i * 0.06} y={20}>
          <details className="group rounded-[14px] border border-line bg-panel px-5 3xl:px-[26px] [&_summary]:list-none">
            <summary className="flex cursor-pointer justify-between gap-4 py-[18px] font-extrabold 3xl:py-[22px] 3xl:text-[19px] 4xl:text-[22px]">
              {item.q}
              <span className="text-[22px] leading-none text-accent group-open:hidden">+</span>
              <span className="hidden text-[22px] leading-none text-accent group-open:inline">–</span>
            </summary>
            <p className="m-0 mb-[18px] text-[15px] text-muted 3xl:text-[17px] 4xl:text-[19px]">{item.a}</p>
          </details>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
