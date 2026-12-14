import { motion } from 'motion/react'

/**
 * Заголовок, где слова по очереди проявляются из размытия (в духе React Bits «BlurText»).
 * lines: [{ text, className }] — каждая строка отдельным блоком.
 */
export default function WordReveal({ lines, as: Tag = 'h1', className = '', delay = 0 }) {
  let i = 0
  return (
    <Tag className={className} aria-label={lines.map((l) => l.text).join(' ')}>
      {lines.map((line, li) => (
        <span key={li} aria-hidden className={`block ${line.className || ''}`}>
          {line.text.split(' ').map((word, wi) => (
            <motion.span
              key={wi}
              className="inline-block"
              initial={{ opacity: 0, y: '0.35em', filter: 'blur(14px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, delay: delay + i++ * 0.09, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
              {'\u00a0'}
            </motion.span>
          ))}
        </span>
      ))}
    </Tag>
  )
}
