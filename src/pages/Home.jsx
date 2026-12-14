import { useState } from 'react'
import SiteShell from '../components/layout/SiteShell'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Hero from '../components/sections/Hero'
import Trust from '../components/sections/Trust'
import Services from '../components/sections/Services'
import Process from '../components/sections/Process'
import VinCheck from '../components/sections/VinCheck'
import Calculator from '../components/calculator/Calculator'
import Cars from '../components/sections/Cars'
import Faq from '../components/sections/Faq'
import LeadForm from '../components/sections/LeadForm'
import Contacts from '../components/sections/Contacts'
import VelocityMarquee from '../components/motion/VelocityMarquee'
import ScrollProgress from '../components/motion/ScrollProgress'

export default function Home() {
  // Состояние поля «Что ищете?» живёт здесь: калькулятор подставляет в него расчёт
  const [leadMessage, setLeadMessage] = useState('')
  const [focusSignal, setFocusSignal] = useState(0)

  const requestQuote = (summary) => {
    setLeadMessage(summary)
    document.getElementById('delauto-lead')?.scrollIntoView({ behavior: 'smooth' })
    setFocusSignal((n) => n + 1)
  }

  return (
    <SiteShell>
      <ScrollProgress />
      <Header />
      <main id="delauto-top">
        <Hero />
        <Trust />
        <VelocityMarquee />
        <Services />
        <Process />
        <VinCheck />
        <Calculator onRequestQuote={requestQuote} />
        <Cars />
        <Faq />
        <LeadForm message={leadMessage} onMessageChange={setLeadMessage} focusSignal={focusSignal} />
        <Contacts />
      </main>
      <Footer />
    </SiteShell>
  )
}
