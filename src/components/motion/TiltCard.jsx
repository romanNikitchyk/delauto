import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react'

/**
 * Карточка с 3D-наклоном за курсором и подсветкой-«фарой» (в духе Aceternity «3D Card / Card Spotlight»).
 * maxTilt = 0 — только подсветка, без наклона. delay — задержка появления при прокрутке.
 */
export default function TiltCard({ className = '', maxTilt = 7, delay = 0, children }) {
  const ref = useRef(null)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const spring = { stiffness: 220, damping: 22, mass: 0.5 }
  const rotateX = useSpring(useTransform(my, [0, 1], [maxTilt, -maxTilt]), spring)
  const rotateY = useSpring(useTransform(mx, [0, 1], [-maxTilt, maxTilt]), spring)
  const gx = useTransform(mx, (v) => v * 100)
  const gy = useTransform(my, (v) => v * 100)
  const glow = useMotionTemplate`radial-gradient(360px circle at ${gx}% ${gy}%, rgba(216,255,53,.13), transparent 65%)`

  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  const leave = () => { mx.set(0.5); my.set(0.5) }

  return (
    <motion.div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={`group relative ${className}`}
    >
      {children}
      <motion.div
        aria-hidden
        style={{ background: glow }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
    </motion.div>
  )
}
