export default function Logo({ href = '/', ...rest }) {
  return (
    <a
      href={href}
      aria-label="DelAuto — на главную"
      className="flex items-center gap-2.5 text-2xl font-black tracking-[-.04em] 3xl:text-[27px] 4xl:text-[31px]"
      {...rest}
    >
      <span className="grid h-[34px] w-[34px] place-items-center rounded-[10px] border-2 border-accent font-black text-accent 3xl:h-[38px] 3xl:w-[38px]">
        D
      </span>
      DELAUTO <em className="text-xs not-italic text-muted">BY</em>
    </a>
  )
}
