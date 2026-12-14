import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

/** Блок «подъезжает» при прокрутке: растёт с 92% до 100% и проявляется (приём с сайтов Apple) */
export default function ScrollScale({ className = '', children }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center 70%'] })
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1])
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1])
  return (
    <motion.div ref={ref} style={{ scale, opacity }} className={className}>
      {children}
    </motion.div>
  )
}
