import { useState } from 'react'
import { NAV_LINKS } from '../../data/content'
import Logo from '../ui/Logo'
import Button from '../ui/Button'

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="relative z-[3] mx-auto flex h-[66px] max-w-[var(--max)] items-center justify-between border-b border-white/[.07] px-[var(--gx)] sm:h-[76px] 3xl:h-[86px] 4xl:h-24">
      <Logo href="#delauto-top" onClick={close} />

      <nav
        aria-label="Основное меню"
        className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-[66px] flex-col rounded-[14px] border border-line bg-panel py-2 text-sm text-[#c3c9d2] sm:top-[76px] md:static md:flex md:flex-row md:gap-4 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:text-[13px] lg:gap-[25px] lg:text-sm 3xl:gap-8 3xl:text-base 4xl:gap-10 4xl:text-lg`}
      >
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={close} className="px-5 py-3.5 hover:text-accent md:p-0">
            {l.label}
          </a>
        ))}
      </nav>

      <a
        href="#delauto-calculator"
        data-goal="nav_calc"
        className="hidden rounded-[10px] bg-accent px-[14px] py-[11px] text-[13px] font-extrabold text-accent-ink sm:hidden md:block lg:px-[18px] lg:py-3 lg:text-sm 3xl:px-[22px] 3xl:py-3.5 3xl:text-[15px] 4xl:px-[26px] 4xl:py-4 4xl:text-[17px]"
      >
        Рассчитать в BYN
      </a>

      <button
        type="button"
        aria-label="Открыть меню"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="cursor-pointer border-0 bg-transparent px-2.5 py-1.5 text-2xl text-white md:hidden"
      >
        ☰
      </button>
    </header>
  )
}
