import { BadgeCheck } from 'lucide-react'
import IcrImg from '../../assets/products/icar-cbe.webp'

const Certificates = () => {
  return (
    <section
      id='certificates'
      aria-labelledby='certificates-title'
      className='overflow-hidden  px-5 py-16 sm:px-8 md:py-24 lg:px-12'
    >
      <div className='mx-auto max-w-6xl grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16'>
        {/* Certificate information */}
        <div className='max-w-xl'>
          <div className='mb-5 inline-flex items-center gap-2 rounded-full border border-[#dce8df] bg-white px-4 py-2 text-sm font-semibold text-[#135846] shadow-sm'>
            <BadgeCheck aria-hidden='true' size={17} />
            Tested & approved by ICAR – Coimbatore
          </div>

          <p className='mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#e95435]'>
            Quality you can trust
          </p>

          <h2
            id='certificates-title'
            className='text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl'
          >
            Proven performance for better grain drying.
          </h2>

          <p className='mt-5 leading-7 text-white/80'>
            Kardi Dryers Basic 25 and Basic 35 models have been tested and
            approved by ICAR – Coimbatore, supporting our commitment to
            dependable grain drying solutions.
          </p>

          <p className='mt-8 border-l-2 border-[#ff5938] pl-4 font-medium italic leading-6 text-white'>
            “Bringing 65 years of grain drying legacy to India”
          </p>
        </div>

        {/* Certificate image */}
        <div className='relative mr-auto w-full max-w-50'>
          <div
            aria-hidden='true'
            className='absolute -right-8 -top-8 h-25 w-25 rounded-full bg-[#ff5938]/10 blur-2xl'
          />

          <div className='relative rounded-[1.75rem] border border-white bg-white p-3 shadow-[0_24px_70px_-30px_rgba(19,88,70,0.35)] sm:rounded-[2rem] sm:p-2'>
            <div className='overflow-hidden rounded-2xl bg-[#f7f6f2]'>
              <img
                src={IcrImg}
                alt='Basic 25 and Basic 35 tested and approved by ICAR – Coimbatore'
                className='block h-auto w-full object-contain'
                loading='lazy'
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Certificates
