import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react'
import { STEPS } from '../../data/content'
import { Section, SectionHead } from '../ui/Section'
import Reveal from '../motion/Reveal'
import MiniCar from '../motion/MiniCar'

const LAST = STEPS.length - 1
// центры колонок на десктопе: 12.5%, 37.5%, 62.5%, 87.5%
const colCenter = (i) => `${((i + 0.5) / STEPS.length) * 100}%`

/**
 * «4 шага до ключей» как дорога: машина едет по мере прокрутки секции,
 * а пройденные шаги загораются. Десктоп — горизонтально, телефон/планшет — вертикально.
 */
export default function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.5 })
  const [reached, setReached] = useState(1)

  useMotionValueEvent(progress, 'change', (v) => {
    const n = STEPS.filter((_, i) => v >= i / LAST - 0.03).length
    setReached((prev) => (prev === n ? prev : n))
  })

  const carLeft = useTransform(progress, [0, 1], [colCenter(0), colCenter(LAST)])
  const carTop = useTransform(progress, [0, 1], ['0%', '100%'])

  return (
    <Section id="delauto-process">
      <SectionHead kicker="Процесс" title="4 шага до ключей" />

      <div ref={ref} className="relative">
        {/* горизонтальная дорога (lg+) */}
        <div aria-hidden className="relative mb-6 hidden h-24 lg:block">
          <span className="absolute left-0 top-0 text-xs text-muted">США</span>
          <span className="absolute right-0 top-0 text-xs text-muted">Беларусь</span>
          <div className="absolute left-[12.5%] right-[12.5%] top-[calc(50%+6px)] h-[2px] bg-[repeating-linear-gradient(90deg,#232b38_0_14px,transparent_14px_24px)]" />
          <motion.div
            style={{ scaleX: progress }}
            className="absolute left-[12.5%] right-[12.5%] top-[calc(50%+6px)] h-[2px] origin-left bg-accent shadow-[0_0_10px_#d8ff35]"
          />
          {STEPS.map((s, i) => (
            <span
              key={s.tag}
              style={{ left: colCenter(i) }}
              className={`absolute top-[calc(50%+6px)] h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-colors duration-500 ${i < reached ? 'border-accent bg-accent shadow-[0_0_14px_#d8ff35]' : 'border-line bg-bg'}`}
            />
          ))}
          <motion.div style={{ left: carLeft }} className="absolute top-[calc(50%+7px)] -translate-x-1/2 -translate-y-full">
            <MiniCar className="w-[96px] 3xl:w-[124px]" />
          </motion.div>
        </div>

        {/* вертикальная дорога (до lg) */}
        <div aria-hidden className="absolute bottom-[12%] left-[19px] top-[12%] w-[2px] lg:hidden">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(180deg,#232b38_0_12px,transparent_12px_20px)]" />
          <motion.div style={{ scaleY: progress }} className="absolute inset-0 origin-top bg-accent shadow-[0_0_10px_#d8ff35]" />
          {/* повёрнутая на 90° машина: колёса «стоят» на линии дороги, нос смотрит вниз */}
          <motion.div style={{ top: carTop }} className="absolute left-1/2 ml-[16px] h-[92px] w-[32px] -translate-x-1/2 -translate-y-1/2">
            <MiniCar className="absolute left-1/2 top-1/2 w-[92px] -translate-x-1/2 -translate-y-1/2 rotate-90" />
          </motion.div>
        </div>

        <div className="grid gap-3.5 lg:grid-cols-4 3xl:gap-[18px]">
          {STEPS.map((s, i) => {
            const lit = i < reached
            return (
              <Reveal key={s.tag} delay={i * 0.08} className="relative pl-14 lg:pl-0">
                <span
                  aria-hidden
                  className={`absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 transition-colors duration-500 lg:hidden ${lit ? 'border-accent bg-accent shadow-[0_0_14px_#d8ff35]' : 'border-line bg-bg'}`}
                />
                <div
                  className={`h-full min-h-[190px] rounded-[18px] border p-[25px] transition-[border-color,background-color,box-shadow] duration-500 2xl:p-7 3xl:min-h-[230px] 3xl:p-8 4xl:min-h-[270px] 4xl:p-[38px] ${lit ? 'border-accent/40 bg-[#0f1510] shadow-[0_0_40px_-12px_rgba(216,255,53,.35)]' : 'border-line bg-panel'}`}
                >
                  <div className={`text-[13px] font-black transition-colors duration-500 3xl:text-sm ${lit ? 'text-accent' : 'text-muted'}`}>
                    {String(i + 1).padStart(2, '0')} / {s.tag}
                  </div>
                  <h3 className="mb-2 mt-[30px] text-lg 3xl:mt-[38px] 3xl:text-[22px] 4xl:text-[26px]">{s.title}</h3>
                  <p className="m-0 text-sm text-muted 2xl:text-[15px] 3xl:text-base 4xl:text-lg">{s.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
