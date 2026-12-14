import TiltCard from '../motion/TiltCard'

export default function CarCard({ car }) {
  return (
    <TiltCard maxTilt={6} className="overflow-hidden rounded-[18px] border border-line bg-panel">
      <div className="flex h-[170px] items-end bg-car-img p-[18px] text-[38px] font-black tracking-[-.07em] text-[#dce4ee] transition-transform duration-500 group-hover:scale-[1.04] 3xl:h-[230px] 3xl:text-[46px] 4xl:h-[290px] 4xl:text-[56px]">
        {car.badge}
      </div>
      <div className="p-[18px] 3xl:p-6">
        <div className="text-lg font-[850] 3xl:text-[21px] 4xl:text-[25px]">{car.title}</div>
        <div className="mb-4 mt-[5px] text-[13px] text-muted 3xl:text-[15px] 4xl:text-[17px]">{car.meta}</div>
        <div className="flex items-center justify-between">
          <strong className="text-xl text-accent 3xl:text-2xl 4xl:text-[28px]">от ${car.price.toLocaleString('ru-RU').replace(/\u00a0/g, ' ')}</strong>
          <span className="rounded-full border border-[#394350] px-2 py-[5px] text-[11px] text-[#bdc7d3] 3xl:text-xs">{car.tag}</span>
        </div>
      </div>
    </TiltCard>
  )
}
