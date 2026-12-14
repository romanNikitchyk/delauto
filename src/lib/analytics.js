import { CONFIG } from '../config'

/** Отправка цели в Яндекс.Метрику / Google Analytics (если подключены) */
export function trackGoal(name) {
  try { if (CONFIG.ymId && window.ym) window.ym(CONFIG.ymId, 'reachGoal', name) } catch (e) { /* noop */ }
  try { if (window.gtag) window.gtag('event', name) } catch (e) { /* noop */ }
}
