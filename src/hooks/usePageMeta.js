import { useEffect } from 'react'

/** Меняет <title> и robots для страницы; при уходе возвращает прежние значения */
export default function usePageMeta(title, { noindex = false } = {}) {
  useEffect(() => {
    const prevTitle = document.title
    document.title = title
    let robots = document.querySelector('meta[name="robots"]')
    const created = !robots
    if (noindex) {
      if (!robots) {
        robots = document.createElement('meta')
        robots.name = 'robots'
        document.head.appendChild(robots)
      }
      robots.content = 'noindex,follow'
    }
    return () => {
      document.title = prevTitle
      if (noindex && robots && created) robots.remove()
    }
  }, [title, noindex])
}
