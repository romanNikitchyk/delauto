const control =
  'w-full rounded-[10px] border border-[#2a3441] bg-[#090d13] p-[13px] text-base text-white outline-none font-[inherit] focus:border-accent ' +
  '3xl:p-[15px] 3xl:text-[17px] 4xl:p-[18px] 4xl:text-[19px]'

/** Поле формы: подпись + input или select (children = <option>/<optgroup>) */
export default function Field({ id, label, as = 'input', error = false, wide = false, inputRef, children, className = '', ...rest }) {
  const Tag = as
  return (
    <div className={`${wide ? 'sm:col-span-2' : ''} ${className}`}>
      <label htmlFor={id} className="mb-[7px] block text-xs text-[#9ea9b8] 3xl:text-sm 4xl:text-base">
        {label}
      </label>
      <Tag id={id} ref={inputRef} className={`${control} ${error ? '!border-[#ff6b6b]' : ''}`} {...rest}>
        {children}
      </Tag>
    </div>
  )
}
