import Reveal from '../motion/Reveal'

/** Секция страницы: контейнер + отступы. id используется для якорных ссылок. */
export function Section({ id, className = '', children }) {
  return (
    <section
      id={id}
      className={`mx-auto max-w-[var(--max)] px-[var(--gx)] py-14 sm:py-20 3xl:py-[108px] 4xl:py-[136px] ${className}`}
    >
      {children}
    </section>
  )
}

/** Заголовок секции: kicker + h2 слева, пояснение справа (появляются при прокрутке) */
export function SectionHead({ kicker, title, children }) {
  return (
    <div className="mb-8 md:flex md:items-end md:justify-between md:gap-[25px] 3xl:mb-11">
      <div>
        <Reveal y={16} className="text-xs font-extrabold uppercase tracking-[.12em] text-accent 3xl:text-[13px]">
          {kicker}
        </Reveal>
        <Reveal
          as="h2"
          delay={0.08}
          className="mb-0 mt-2 text-[clamp(30px,5vw,52px)] font-black leading-[1.02] tracking-[-.045em] 3xl:text-[clamp(52px,3.4vw,66px)] 4xl:text-[76px]"
        >
          {title}
        </Reveal>
      </div>
      {children && (
        <Reveal as="p" delay={0.16} className="m-0 mt-[15px] max-w-[470px] text-muted md:mt-0 3xl:max-w-[560px] 3xl:text-lg 4xl:max-w-[680px] 4xl:text-[21px]">
          {children}
        </Reveal>
      )}
    </div>
  )
}
