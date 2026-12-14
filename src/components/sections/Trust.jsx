import { TRUST } from '../../data/content'
import Reveal from '../motion/Reveal'

export default function Trust() {
  return (
    <section aria-label="Преимущества" className="mx-auto grid max-w-[var(--max)] grid-cols-2 gap-2.5 px-[var(--gx)] pb-5 md:grid-cols-4 3xl:gap-3.5">
      {TRUST.map((t, i) => (
        <Reveal key={t} delay={i * 0.07} y={18} className="rounded-[14px] border border-line bg-panel p-4 3xl:p-5 3xl:text-[17px] 4xl:p-6 4xl:text-[19px]">
          <b className="text-accent">✓</b> {t}
        </Reveal>
      ))}
    </section>
  )
}
