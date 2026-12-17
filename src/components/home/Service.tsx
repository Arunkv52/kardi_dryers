import { Award, Settings, Flame, ShieldCheck } from 'lucide-react'
const benefits = [
  {
    title: 'Proven Experience',
    desc: '25 years and 4,000+ installations.',
    icon: Award
  },
  {
    title: 'Made to Order',
    desc: 'Sized for your crop, capacity, climate and fuel.',
    icon: Settings
  },
  {
    title: 'Lower Fuel Cost',
    desc: 'Designed to use less fuel without compromising quality.',
    icon: Flame
  },
  {
    title: 'Even Drying',
    desc: 'Keeps colour, aroma and moisture balance consistent.',
    icon: ShieldCheck
  }
]
export default function Service () {
  return (
    <section className='text-white px-5 py-16 md:px-10 bg-[#031c14]'>
      <p className='text-sm font-semibold uppercase tracking-widest text-white/80'>
        Why Kardi
      </p>
      <h2 className='mt-3 text-4xl md:text-5xl'>
        Drying solutions built for the farm
      </h2>
      <p className='mt-4 max-w-2xl'>
        We design, build and service dryers for crops grown in many climates, so
        you lose less after harvest and dry reliably every batch.
      </p>
      <div className='mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4'>
        {benefits.map(({ title, desc, icon: Icon }) => (
          <article
            key={title}
            className='rounded-3xl bg-white p-6 text-[#031c14]'
          >
            <Icon aria-hidden='true' className='text-[#52813b]' size={28} />
            <h3 className='mt-4 text-xl font-semibold'>{title}</h3>
            <p className='mt-3'>{desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
