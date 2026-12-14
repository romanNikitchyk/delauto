import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CARS, CAR_FILTERS, matchesFilter } from '../../data/cars'
import { Section, SectionHead } from '../ui/Section'
import Button from '../ui/Button'
import CarCard from './CarCard'

export default function Cars() {
  const [filter, setFilter] = useState('all')
  const visible = CARS.filter((c) => matchesFilter(c, filter))

  return (
    <Section id="delauto-cars">
      <SectionHead kicker="Авто из США" title="Примеры наших направлений">
        Ориентиры по бюджету «под ключ». Актуальные лоты подбираем под ваш запрос.
      </SectionHead>
      <div className="mb-[18px] flex flex-wrap gap-2.5">
        {CAR_FILTERS.map((f) => (
          <Button key={f.id} variant="secondary" active={filter === f.id} onClick={() => setFilter(f.id)}>
            {f.label}
          </Button>
        ))}
      </div>
      <div className="grid gap-3.5 md:grid-cols-3 3xl:gap-5">
        <AnimatePresence mode="popLayout">
          {visible.map((car, i) => (
            <motion.div
              key={car.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -60px 0px' }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <CarCard car={car} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Section>
  )
}
