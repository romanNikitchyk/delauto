import { trackGoal } from '../../lib/analytics'

const base =
  'inline-flex items-center justify-center rounded-xl border-0 px-[22px] py-[15px] text-[15px] font-[850] cursor-pointer text-center font-[inherit] ' +
  '3xl:rounded-[14px] 3xl:px-7 3xl:py-[18px] 3xl:text-[17px] 4xl:px-[34px] 4xl:py-[21px] 4xl:text-[19px]'

const variants = {
  primary: 'bg-accent text-accent-ink hover:brightness-[1.06]',
  secondary: 'bg-btn-dark text-white !border !border-solid !border-[#2a3340] hover:!border-[#47556a]',
}

/**
 * Кнопка или ссылка. Если передан href — рендерится <a>, иначе <button>.
 * goal — имя цели для Яндекс.Метрики / GA.
 */
export default function Button({ variant = 'primary', active = false, goal, href, className = '', onClick, children, ...rest }) {
  const cls = [base, variants[variant], active ? '!border-accent !text-accent' : '', className].join(' ')
  const handle = (e) => {
    if (goal) trackGoal(goal)
    onClick?.(e)
  }
  if (href !== undefined) {
    return (
      <a href={href} className={cls} onClick={handle} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button className={cls} onClick={handle} {...rest}>
      {children}
    </button>
  )
}
