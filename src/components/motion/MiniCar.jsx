import { BODY, WINDOWS, WHEELS, BEAM } from './carPaths'

/** Маленький силуэт пикапа для «дороги» в блоке процесса */
export default function MiniCar({ className = '' }) {
  return (
    <svg viewBox="70 8 580 184" aria-hidden className={className}>
      <defs>
        <linearGradient id="mini-beam" x1="590" x2="760" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#d8ff35" stopOpacity=".6" />
          <stop offset="1" stopColor="#d8ff35" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={BEAM} fill="url(#mini-beam)" />
      <path d={BODY} fill="#d8ff35" />
      {WINDOWS.map((d) => <path key={d} d={d} fill="#07090d" />)}
      {WHEELS.map((w) => (
        <g key={w.cx}>
          <circle cx={w.cx} cy={w.cy} r={w.r} fill="#07090d" stroke="#d8ff35" strokeWidth="9" />
          <circle cx={w.cx} cy={w.cy} r="13" fill="#d8ff35" />
        </g>
      ))}
    </svg>
  )
}
