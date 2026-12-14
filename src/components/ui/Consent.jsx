import { Link } from 'react-router-dom'

/** Чекбокс согласия на обработку персональных данных */
export default function Consent({ id, checked, onChange, error = false, className = '' }) {
  return (
    <label
      htmlFor={id}
      className={`mt-[14px] flex items-start gap-[9px] text-[13px] leading-[1.4] 3xl:text-[15px] 4xl:text-sm ${error ? 'text-[#ff8a8a]' : 'text-[#b9c2cf]'} ${className}`}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-[18px] w-[18px] flex-none accent-accent"
      />
      <span>
        Я согласен(на) на обработку моих персональных данных в соответствии с{' '}
        <Link to="/privacy" target="_blank" rel="noopener" className="text-accent underline">
          политикой обработки персональных данных
        </Link>
      </span>
    </label>
  )
}
