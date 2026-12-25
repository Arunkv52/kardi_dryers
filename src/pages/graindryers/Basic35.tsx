import { motion } from 'framer-motion'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import ProdImage from '../../assets/products/Kardi-Dryers.webp'
import KardiBackgroundgray from '../../components/KardiBackgroundGray'
import Certificates from './Certificates'
import { useEffect } from 'react'
import Brochure from '../../assets/brochure/Kardi Dryers - A4_final.pdf'
import { Link } from 'react-router'

type Product = {
  slug: string
  category: string
  name: string
  tagline: string
  overview: string
  height: string
  heroImage: string | undefined
  type: string
  crops: string[]
  capacityRange: string
  capacityRange1: string
  dryingTimeHrs: string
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
const basic35: Product = {
  slug: 'basic-35',

  category: 'Mobile Paddy Dryer',

  name: 'Basic 35',

  tagline: 'Our largest Basic model, built for commercial grain drying.',

  overview:
    'Basic 35 is designed for large-scale farming operations and commercial grain processing, delivering high drying capacity, fuel efficiency, and consistent grain quality.',

  heroImage: ProdImage,

  type: 'Mobile Paddy Dryer',

  crops: ['Paddy', 'Maize'],

  capacityRange: ' 3 Ton Paddy',
  capacityRange1: '3.5 Ton Maize',

  dryingTimeHrs: '3*',

  sunDriedHrs: 18,

  fuel: 'Diesel',

  locations: ['India'],

  height: '4400 mm',

  highlights: [
    {
      title: 'Compact',
      desc: 'Easy to move between farms and simple to run'
    },
    {
      title: 'Fast Drying',
      desc: 'Fast, Efficient and even drying for better grain quality'
    },
    {
      title: 'Fuel Efficient',
      desc: 'Runs on tractor PTO drive / Electrical power.'
    },

    {
      title: 'Operations',
      desc: 'Maintaince steady stage temperature irrespective of fuel for efficient drying'
    }
  ],

  specifications: [
    { label: 'Height', value: '4400 mm' },
    { label: 'Width', value: '2903 mm' },
    { label: 'Length', value: '6105 mm' },
    { label: 'Weight', value: '2700 Kg' },
    {
      label: 'Power required',
      value: '16.4 kW (35 PTO HP or 3 Phase Power Supply)'
    },
    { label: 'Batch size, maize', value: '3.5 Ton' },
    { label: 'Batch size, paddy', value: '3 Ton' },
    { label: 'Loading time', value: '30 Mins' },
    { label: 'Unloading time', value: '20 Mins' },

    {
      label: 'Daily output, paddy (tonnes/day)',
      value: '18 t/day'
    },
    {
      label: ' Daily output, maize (tonnes/day)',
      value: '21 t/day'
    },
    { label: 'Electric Motors', value: '5' },
    { label: 'Fan Type', value: 'Centrifugal' },
    { label: 'Agitator', value: 'Yes' },
    {
      label: 'Burner',
      value: 'Yes'
    }
  ]
}

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
}

export default function ProductPage ({
  product = basic35
}: {
  product?: Product
}) {
  useEffect(() => {
    // SEO Title
    document.title = 'Basic 35 Mobile Paddy Dryer | Kardi Dryers'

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
      <KardiBackgroundgray>
        <Navbar />
        <main className=' text-white pt-20'>
          {/* Breadcrumb */}
          <div className='mx-auto max-w-6xl px-6 pt-10 md:px-0'>
            <Link
              to='/mobilepaddydryers'
              className='text-xs tracking-[0.2em]  transition-colors hover:text-[#A6824F]'
            >
              ← All Dryers
            </Link>
          </div>

          {/* Hero */}
          <section className='px-6 pb-20 pt-10 lg:px-12'>
            <div className='mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16'>
              <motion.div {...(fadeUp as any)} className='lg:col-span-5'>
                <div className='max-w-md overflow-hidden border border-[#D8D2C2] bg-white/40 p-2 shadow-[0_20px_60px_rgba(43,43,38,0.08)]'>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.heroImage}
                    alt={product.name}
                    className='h-auto w-full object-cover'
                  />
                </div>
              </motion.div>

              <motion.div
                {...(fadeUp as any)}
                transition={{ ...fadeUp.transition, delay: 0.1 }}
                className='flex flex-col justify-center lg:col-span-7'
              >
                <p className='mb-5  font-medium tracking-[0.2em]  text-white'>
                  {product.category}
                </p>
                <h1 className='text-5xl leading-none tracking-tight text-white md:text-6xl'>
                  {product.name}
                </h1>
                <p className='mt-6 max-w-xl  text-white'>
                  {product.tagline}
                </p>

                <div className='mt-10 flex flex-wrap items-center gap-4'>
                  <a
                    href='#enquire'
                    className='bg-[#2B2B26] px-7 py-3.5 text-sm tracking-wider text-white transition-colors duration-300 hover:bg-[#A6824F]'
                  >
                    Get a Quote
                  </a>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Stat strip */}
          <motion.section
            {...fadeUp}
            className='border-y border-[#D8D2C2] bg-white/40'
          >
            <div className='mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#D8D2C2] px-6 sm:grid-cols-3 sm:divide-y-0 sm:divide-x lg:px-12'>
              <StatBlock value={product.capacityRange} label='Capacity' />

              <StatBlock value={product.capacityRange1} label='Capacity' />

              <StatBlock
                value={<>{product.dryingTimeHrs} Hrs</>}
                label='* Drying time depends on input moisture and ambient conditions. *'
              />
            </div>
          </motion.section>

          {/* Highlights */}
          <section className='px-6 py-24 lg:px-12'>
            <div className='mx-auto max-w-6xl'>
              <div className='grid gap-10 md:grid-cols-3 md:gap-12'>
                {product.highlights.map((h, i) => (
                  <motion.div
                    key={h.title}
                    {...(fadeUp as any)}
                    transition={{ ...fadeUp.transition, delay: i * 0.08 }}
                    className='border-t border-[#A6824F] pt-6'
                  >
                    <h3 className='text-2xl text-white'>{h.title}</h3>
                    <p className='mt-3 text-white'>{h.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Specifications */}
          <section id='specifications' className='px-6 py-0 lg:px-12'>
            <div className='mx-auto max-w-6xl'>
              <p className='mt-4  text-white'>
                * Average daily output assumes 24-hour operation, paddy moisture
                from 22% to 11% and maize from 28% to 14%; subject to ambient
                temperature, climate, grain moisture, manpower and external
                resource availability.
              </p>
              <a
                href={Brochure}
                download
                className='mt-5 inline-block rounded bg-white px-5 py-3 text-[#135846] font-semibold'
              >
                Basic Range Brochure
              </a>
            </div>
          </section>

          {/* Certicicates */}
          <section>
            <Certificates />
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
              <h2 className='text-3xl md:text-4xl'>
                Want this dryer on your farm?
              </h2>
              <p className='mx-auto mt-4 max-w-xl text-black/60'>
                Tell us your crop, volume and loca on. We'll recommend the right
                setup.
              </p>
              <Link
                to='/contact'
                className='mt-9 inline-block bg-[#145947] text-white px-8 py-4 text-sm tracking-wider  transition-colors duration-300  hover:text-white hover:bg-black'
              >
                Get a Quote
              </Link>
            </motion.div>
          </section>
        </main>
        <Footer />
      </KardiBackgroundgray>
    </>
  )
}

function StatBlock ({ value, label }: { value: string; label: string }) {
  return (
    <div className='flex flex-col items-center gap-2 px-6 py-10 text-center'>
      <span className='text-4xl md:text-5xl'>{value}</span>
      <span className=' text-white/80'>{label}</span>
    </div>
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
      <span className=''>{label}</span>
      <div>{children}</div>
    </div>
  )
}
