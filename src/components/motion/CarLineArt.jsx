import { motion, useScroll, useTransform } from 'motion/react'
import { BODY, WINDOWS, DETAILS, WHEELS, SPOKE_ANGLES, CAR_VIEWBOX, HEADLIGHT, BEAM } from './carPaths'

const ease = [0.65, 0, 0.35, 1]
const draw = (delay, duration = 1.6) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { pathLength: { duration, delay, ease }, opacity: { duration: 0.2, delay } },
})

/**
 * Контурный рисунок пикапа для hero: «вычерчивается» при загрузке,
 * а при прокрутке уезжает вправо, колёса крутятся, дорога бежит назад.
 */
export default function CarLineArt({ className = '' }) {
  const { scrollY } = useScroll()
  const carX = useTransform(scrollY, [0, 800], [0, 170])
  const wheelRotate = useTransform(scrollY, [0, 1200], [0, 960])
  const roadOffset = useTransform(scrollY, [0, 1200], [0, -420])

  return (
    <div aria-hidden className={className}>
      <svg viewBox={CAR_VIEWBOX} className="h-auto w-full overflow-visible">
        <defs>
          <linearGradient id="hero-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d8ff35" stopOpacity=".14" />
            <stop offset="1" stopColor="#d8ff35" stopOpacity=".02" />
          </linearGradient>
          <linearGradient id="hero-beam" x1="590" x2="760" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#d8ff35" stopOpacity=".42" />
            <stop offset="1" stopColor="#d8ff35" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hero-road" x1="0" x2="760" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#d8ff35" stopOpacity="0" />
            <stop offset=".25" stopColor="#d8ff35" stopOpacity=".6" />
            <stop offset="1" stopColor="#d8ff35" stopOpacity=".1" />
          </linearGradient>
        </defs>

        {/* дорога */}
        <motion.line
          x1="0" x2="760" y1="187" y2="187"
          stroke="url(#hero-road)" strokeWidth="2" strokeDasharray="16 20"
          style={{ strokeDashoffset: roadOffset }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }}
        />

        <motion.g style={{ x: carX }}>
          {/* луч фар */}
          <motion.path
            d={BEAM} fill="url(#hero-beam)"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 1.9 }}
          />

          {/* заливка кузова проявляется после контура */}
          <motion.path
            d={BODY} fill="url(#hero-body)"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.5 }}
          />

          {/* контур */}
          <motion.path d={BODY} fill="none" stroke="#d8ff35" strokeWidth="2.5" strokeLinejoin="round" {...draw(0.1)} />
          {WINDOWS.map((d, i) => (
            <motion.path key={i} d={d} fill="none" stroke="#d8ff35" strokeOpacity=".7" strokeWidth="2" strokeLinejoin="round" {...draw(0.6 + i * 0.15, 1.2)} />
          ))}
          {DETAILS.map((d, i) => (
            <motion.path key={d} d={d} fill="none" stroke="#d8ff35" strokeOpacity=".45" strokeWidth="1.6" strokeLinecap="round" {...draw(1 + i * 0.08, 0.8)} />
          ))}

          {/* фара */}
          <motion.path
            d={HEADLIGHT} fill="#d8ff35"
            initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.75, 1] }} transition={{ duration: 0.9, delay: 1.8 }}
          />

          {/* колёса */}
          {WHEELS.map((w, i) => (
            <motion.g
              key={w.cx}
              transform={`translate(${w.cx} ${w.cy})`}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 1 + i * 0.15 }}
            >
              <circle r={w.r} fill="#07090d" stroke="#d8ff35" strokeWidth="3" />
              <motion.g style={{ rotate: wheelRotate }}>
                <circle r={w.r * 0.74} fill="none" stroke="#d8ff35" strokeOpacity=".35" strokeWidth="1.5" />
                {SPOKE_ANGLES.map((a) => (
                  <line key={a} x1="0" y1={-w.r * 0.27} x2="0" y2={-w.r * 0.68} stroke="#d8ff35" strokeWidth="3.4" strokeLinecap="round" transform={`rotate(${a})`} />
                ))}
                <circle r={w.r * 0.2} fill="#d8ff35" />
              </motion.g>
            </motion.g>
          ))}
        </motion.g>
      </svg>
    </div>
  )
}
