import { useEffect } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'

/** Число плавно «докручивается» до нового значения (в духе React Bits «CountUp») */
export default function AnimatedNumber({ value, format = String, className = '' }) {
  const reduce = useReducedMotion()
  const mv = useMotionValue(value)
  const text = useTransform(mv, (v) => format(v))

  useEffect(() => {
    if (reduce) { mv.set(value); return }
    const controls = animate(mv, value, { duration: 0.6, ease: [0.22, 1, 0.36, 1] })
    return () => controls.stop()
  }, [value, reduce, mv])

  return <motion.span aria-hidden className={className}>{text}</motion.span>
}
