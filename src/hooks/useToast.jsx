import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

const ToastContext = createContext(() => {})

/** Провайдер тостов: <ToastProvider> оборачивает приложение, useToast() отдаёт функцию show(msg) */
export function ToastProvider({ children }) {
  const [msg, setMsg] = useState('')
  const timer = useRef(null)

  const show = useCallback((text) => {
    setMsg(text)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMsg(''), 4000)
  }, [])

  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div
        role="status"
        className={`fixed bottom-5 right-5 z-[99999] max-w-[calc(100vw-40px)] rounded-xl border border-[#374252] bg-[#171d25] px-[17px] py-[14px] text-white shadow-toast ${msg ? 'block' : 'hidden'}`}
      >
        {msg}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)
