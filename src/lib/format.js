export const money = (n) => '$' + Math.round(n || 0).toLocaleString('en-US')
export const bynFmt = (n) => Math.round(n || 0).toLocaleString('ru-RU')
export const validPhone = (v) => v.replace(/\D/g, '').length >= 9
export const validVinOrLot = (v) => /^[A-HJ-NPR-Z0-9]{17}$/.test(v) || /^\d{6,10}$/.test(v)
/** Пустое / нечисловое значение → запасное, отрицательное → 0 */
export const toNum = (v, def = 0) => (v === '' || isNaN(+v) ? def : Math.max(0, +v))
