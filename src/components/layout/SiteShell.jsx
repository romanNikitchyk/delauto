/** Общий фон сайта: градиент + зелёное свечение в углу hero */
export default function SiteShell({ children }) {
  return (
    <div className="relative isolate min-h-dvh overflow-x-clip bg-page">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[clamp(620px,72vw,1300px)] bg-hero-glow" />
      {children}
    </div>
  )
}
