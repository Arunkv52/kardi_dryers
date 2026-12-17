import { motion } from 'framer-motion'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import ProdImage from '../../assets/products/sago-dryer.png'
import KardiBackground from '../../components/KardiBackground'
import SagoImg from '../../assets/products/sago-banner-img.png'
import { useEffect } from 'react'

type Product = {
  slug: string
  category: string
  name: string
  tagline: string
  overview: string
  height: string
  heroImage: string | undefined
  type: string | any
  crops: string[]
  capacityRange: string
  dryingTimeHrs: number
  sunDriedHrs: number
  fuel: string
  locations: string[]
  highlights: { title: string; desc: string }[]
  specifications: {
    label: string
    value: string
  }[]
}

// Product details

const basic15: Product = {
  slug: 'basic-15',

  category: 'Sago Conveyor Dryer',

  name: 'KDF - SG Series',

  tagline: '',

  overview: '',

  heroImage: ProdImage,

  type: ' Continuous conveyor dryer',

  crops: ['Paddy', 'Maize'],

  capacityRange: '1 - 1.25 Ton',

  dryingTimeHrs: 4,

  sunDriedHrs: 24,

  fuel: 'Diesel',

  locations: ['India'],
  height: '3975 mm',

  highlights: [
    {
      title: 'Compact Design',
      desc: 'Easy to transport and operate in different farm locations.'
    },
    {
      title: 'Fast Drying',
      desc: 'Reduces drying time while maintaining grain quality.'
    },
    {
      title: 'Fuel Efficient',
      desc: 'Powered using 10KW (25 PTO HP) with optimized fuel consumption.'
    },
    {
      title: 'Automatic Burner',
      desc: 'Single-stage automatic diesel burner for consistent drying.'
    }
  ],

  specifications: [
    { label: 'Type', value: ' Continuous conveyor' },
    {
      label: 'Rated Capacity',
      value: '500 to 2,000 kg/hr (±10%) '
    },
    { label: 'Input Moisture (Wet)', value: 'up to 40%' },
    { label: 'Output Moisture (Dry)', value: '11%' },
    {
      label: 'Fuel Type',
      value: 'Firewood, furnace oil, biogas, coal or briquettes.'
    },
    {
      label: 'Capacity Options',
      value: '500, 1,000, 1,200, 1,500, 2,000 kg/hr'
    },
    { label: 'Power Required', value: '10, 15, 19, 29 or 37 kW' },
    {
      label: 'Series',
      value: 'KDF - SG 0807 / KDF - SG 1012 / KDF - SG 1516 / KDF - SG 2122'
    }
  ]
}

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
}

export default function SagoPearl ({
  product = basic15
}: {
  product?: Product
}) {
  useEffect(() => {
    // SEO Title
    document.title = 'Sago Pearl Dryers | Kardi Dryers'

    // Meta Description
    const description =
      'Discover the story of Kardi Dryers, our leadership, vision and journey in agricultural and industrial drying solutions since 2001.'

    let metaDescription = document.querySelector('meta[name="description"]')

    if (!metaDescription) {
      metaDescription = document.createElement('meta')
      metaDescription.setAttribute('name', 'description')
      document.head.appendChild(metaDescription)
    }

    metaDescription.setAttribute('content', description)

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]')

    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }

    canonical.setAttribute('href', 'https://kardi-dryers.vercel.app/about')
  }, [])
  return (
    <>
      <KardiBackground>
        <div className=''>
          <img src={SagoImg} alt='' className='w-full h-112.5 object-cover' />
        </div>
        <Navbar />

        <main className='  pt-20'>
          {/* Breadcrumb */}
          <div className='mx-auto max-w-6xl px-6 pt-10 md:px-0'>
            <a
              href='/products'
              className='text-xs uppercase tracking-[0.2em] transition-colors'
            >
              ← All Dryers
            </a>
          </div>

          {/* Hero */}
          <section className='px-6 pb-20 pt-10 lg:px-12'>
            <div className='mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16'>
              <motion.div {...(fadeUp as any)} className='lg:col-span-5'>
                <div className='max-w-md overflow-hidden border border-[#D8D2C2] bg-white/40 p-2 shadow-[0_20px_60px_rgba(43,43,38,0.08)]'>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={ProdImage}
                    alt={product.name}
                    className='h-auto w-full object-cover'
                  />
                </div>
                <p className='mt-3 text-xs tracking-widest'>
                  KDF-SG sago conveyor dryer at Kardi Dryers
                </p>
              </motion.div>

              <motion.div
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.1 } as any}
                className='flex flex-col justify-center lg:col-span-7'
              >
                <p className='mb-5 text-sm font-medium tracking-[0.2em] uppercase '>
                  {product.category}
                </p>
                <h1
                  className='text-5xl leading-none tracking-tight md:text-6xl'
                  style={{ fontFamily: 'var(--font-serif, Georgia, serif)' }}
                >
                  {product.name}
                </h1>
                <p className='mt-6 max-w-xl text-lg leading-relaxed'>
                  {product.tagline}
                </p>

                <div className='mt-10 flex flex-wrap items-center gap-4'>
                  <a
                    href='#enquire'
                    className='bg-[#2B2B26] px-7 py-3.5 text-sm tracking-wider text-white transition-colors duration-300 hover:bg-[#A6824F]'
                  >
                    Get a Quote
                  </a>
                  <a
                    href='#specifications'
                    className='border border-[#C9B98F] px-7 py-3.5 text-sm tracking-wider transition-colors duration-300 hover:border-[#A6824F]'
                  >
                    See Specifications
                  </a>
                </div>
              </motion.div>
            </div>
          </section>

           <section className='px-6 py-14 lg:px-12'>
            <div className='max-w-6xl mx-auto'>
              <h2 className='text-3xl font-medium'>
                Continuous conveyor drying
              </h2>
              <p className='mt-4'>
                Controlled airflow removes moisture evenly. Multiple fuel
                configurations are available.
              </p>
              <div
                className='mt-8 grid grid-cols-1 sm:grid-cols-4 gap-3'
                aria-label='Conceptual conveyor drying process'
              >
                {[
                  'Wet sago input (up to 40% moisture)',
                  'Continuous conveyor bed',
                  'Controlled drying airflow',
                  'Dry sago output (11% moisture)'
                ].map((step, i) => (
                  <div
                    className='rounded border border-white/30 p-6 text-center'
                    key={step}
                  >
                    <span className='text-[#ff9a83] font-bold'>
                      Step {i + 1}
                    </span>
                    <p className='mt-2'>{step}</p>
                  </div>
                ))}
              </div>
              <p className='mt-3 text-white/80 text-sm'>
                Conceptual process diagram; not an engineering drawing.
              </p>
            </div>
          </section>

          {/* Specifications */}
          <section id='specifications' className='px-6 py-24 lg:px-12'>
            <div className='mx-auto max-w-6xl'>
              <motion.p
                {...(fadeUp as any)}
                className='mb-12 text-sm font-medium tracking-[0.2em] uppercase '
              >
                Specifications
              </motion.p>

              <div className='border-t border-[#D8D2C2]'>
                {product.specifications.map(spec => (
                  <SpecRow key={spec.label} label={spec.label}>
                    <span className='text-lg'>{spec.value}</span>
                  </SpecRow>
                ))}
              </div>
            </div>
          </section>

          {/* CTA band */}
          <section
            id='enquire'
            className='bg-white px-6 py-24 text-black lg:px-12'
          >
            <motion.div
              {...(fadeUp as any)}
              className='mx-auto max-w-6xl text-center'
            >
              <h2
                className='text-3xl md:text-4xl'
                style={{ fontFamily: 'var(--font-serif, Georgia, serif)' }}
              >
                Ready to bring this to your facility?
              </h2>
              <p className='mx-auto mt-4 max-w-xl text-black/80'>
                Tell us your crop, your volume, and your location — we'll
                recommend the right configuration of the{' '}
                {product.name.toLowerCase()}.
              </p>
              <a
                href='/contact'
                className='mt-9 inline-block bg-[#125341] px-8 py-4 text-sm tracking-wider text-white transition-colors duration-300 hover:bg-black'
              >
                Get a Quote
              </a>
            </motion.div>
          </section>
        </main>
        <Footer />
      </KardiBackground>
    </>
  )
}

function SpecRow ({
  label,
  children
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className='grid gap-4 border-b border-[#D8D2C2] py-7 sm:grid-cols-[160px_1fr] sm:items-center'>
      <span className='text-sm uppercase tracking-widest'>{label}</span>
      <div>{children}</div>
    </div>
  )
}
