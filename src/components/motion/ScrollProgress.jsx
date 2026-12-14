import { motion, useScroll, useSpring } from 'motion/react'

/** Тонкая неоновая полоса прогресса прокрутки вверху страницы */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 })
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[100] h-[3px] origin-left bg-accent shadow-[0_0_12px_#d8ff35]"
    />
  )
}
