import { Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import { ToastProvider } from './hooks/useToast'
import Home from './pages/Home'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
    <ToastProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ToastProvider>
    </MotionConfig>
  )
}
