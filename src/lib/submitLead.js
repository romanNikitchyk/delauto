import { CONFIG } from '../config'
import { trackGoal } from './analytics'

/** Запасной вариант без PHP: открываем WhatsApp с готовым текстом */
function openWhatsApp(text) {
  window.open(`https://wa.me/${CONFIG.phone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
}

/**
 * Отправляет заявку на send.php. Если не вышло — открывает WhatsApp.
 * Возвращает { sent: boolean } — sent=false значит сработал запасной вариант.
 */
export async function submitLead(kind, data) {
  const lines = Object.entries(data)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
  const text = `Заявка с сайта DelAuto (${kind})\n${lines.join('\n')}`
  trackGoal('lead_' + kind)

  if (!CONFIG.webhook) {
    openWhatsApp(text)
    return { sent: false }
  }
  try {
    const r = await fetch(CONFIG.webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind, data, text, page: location.href }),
    })
    if (!r.ok) throw new Error('bad response')
    return { sent: true }
  } catch (e) {
    openWhatsApp(text)
    return { sent: false }
  }
}
