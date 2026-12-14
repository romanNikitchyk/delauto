import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('Страница не найдена — DelAuto', { noindex: true })
  return (
    <div className="grid min-h-dvh place-items-center bg-bg bg-[radial-gradient(ellipse_60%_70%_at_90%_0%,rgba(216,255,53,.14),transparent_70%)] p-6 text-center">
      <div>
        <h1 className="m-0 text-[clamp(72px,18vw,160px)] font-black leading-none tracking-[-.06em] text-accent">404</h1>
        <p className="mb-7 mt-3 text-lg text-muted">Такой страницы нет. Возможно, ссылка устарела.</p>
        <Link to="/" className="inline-block rounded-xl bg-accent px-6 py-[15px] font-[850] text-accent-ink">
          На главную DelAuto
        </Link>
      </div>
    </div>
  )
}
