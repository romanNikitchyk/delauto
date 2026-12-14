import { useRef } from 'react'
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react'

const wrap = (min, max, v) => {
  const range = max - min
  return ((((v - min) % range) + range) % range) + min
}

const ITEMS = ['Copart', 'IAAI', 'Manheim', 'Adesa', 'Клайпеда', 'Поти', 'Брест', 'Минск']

/**
 * Бегущая строка, скорость и направление которой зависят от скорости прокрутки
 * (в духе React Bits «Scroll Velocity»). Скроллим быстро — «разгоняется».
 */
export default function VelocityMarquee({ baseVelocity = 3 }) {
  const reduce = useReducedMotion()
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 })
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false })
  const dir = useRef(1)

  useAnimationFrame((_, delta) => {
    if (reduce) return
    let move = dir.current * baseVelocity * (delta / 1000)
    const f = factor.get()
    if (f < 0) dir.current = -1
    else if (f > 0) dir.current = 1
    move += dir.current * move * f
    baseX.set(baseX.get() + move)
  })

  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`)

  const group = ITEMS.map((t) => (
    <span key={t} className="flex shrink-0 items-center">
      <span className="whitespace-nowrap text-[clamp(40px,6vw,88px)] font-black leading-none tracking-[-.04em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,.3)] 3xl:text-[96px]">
        {t}
      </span>
      <span className="mx-8 h-3 w-3 shrink-0 rotate-45 bg-accent shadow-[0_0_14px_#d8ff35] sm:mx-12" />
    </span>
  ))

  return (
    <div aria-hidden className="my-10 overflow-hidden border-y border-white/[.06] py-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] 3xl:my-14">
      <motion.div style={{ x }} className="flex w-max">
        {[0, 1, 2, 3].map((n) => (
          <div key={n} className="flex shrink-0">{group}</div>
        ))}
      </motion.div>
    </div>
  )
}
