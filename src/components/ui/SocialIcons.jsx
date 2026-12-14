import { CONFIG } from '../../config'
import { trackGoal } from '../../lib/analytics'

const linkCls =
  'grid h-[42px] w-[42px] place-items-center rounded-xl border border-line bg-panel text-[#c3c9d2] transition hover:-translate-y-0.5 hover:border-accent hover:text-accent 3xl:h-12 3xl:w-12 4xl:h-14 4xl:w-14'
const svgCls = 'h-[21px] w-[21px] 3xl:h-6 3xl:w-6 4xl:h-7 4xl:w-7'
const svgProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export default function SocialIcons() {
  return (
    <div className="mt-3 flex gap-2.5 md:justify-end">
      <a href={CONFIG.instagram} target="_blank" rel="noopener" aria-label="DelAuto в Instagram" title="Instagram" className={linkCls} onClick={() => trackGoal('click_instagram')}>
        <svg {...svgProps} className={svgCls}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <a href={CONFIG.tiktok} target="_blank" rel="noopener" aria-label="DelAuto в TikTok" title="TikTok" className={linkCls} onClick={() => trackGoal('click_tiktok')}>
        <svg {...svgProps} className={svgCls}>
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      </a>
    </div>
  )
}
