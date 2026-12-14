export const CAR_FILTERS = [
  { id: 'all', label: 'Все' },
  { id: 'BMW', label: 'BMW' },
  { id: 'GMC', label: 'GMC' },
  { id: 'Mercedes', label: 'Mercedes' },
  { id: 'under25', label: 'до $25k' },
  { id: 'under35', label: 'до $35k' },
]

export const CARS = [
  { id: 1, brand: 'BMW', price: 38900, badge: 'BMW X5', title: 'BMW X5 2023', meta: 'xDrive · бензин · M-пакет', tag: 'под ключ' },
  { id: 2, brand: 'GMC', price: 24500, badge: 'GMC', title: 'GMC Terrain 2024', meta: 'AWD · автомат', tag: 'США' },
  { id: 3, brand: 'Mercedes', price: 31900, badge: 'C43', title: 'Mercedes-AMG C43', meta: '2022 · 2.0 Turbo · 4MATIC', tag: 'AMG' },
]

export function matchesFilter(car, filter) {
  if (filter === 'all') return true
  if (filter === 'under25') return car.price <= 25000
  if (filter === 'under35') return car.price <= 35000
  return car.brand === filter
}
