import { motion } from 'framer-motion'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import KardiBackground from '../../components/KardiBackground'
import FlashImg from '../../assets/products/flash-dryers.webp'
import { useEffect } from 'react'
import { Link } from 'react-router'

type Product = {
  slug: string
  category: string
  name: string
  tagline: string
  heroImage: string
  imageCaption: string
  specifications: {
    label: string
    value: string
  }[]
}

// Product details (from the Flash Dryer listing)
const flashDryer: Product = {
  slug: 'flash-dryer',

  category: 'Industrial and Processing',

  name: 'Flash Dryer',

  tagline: '',

  heroImage: FlashImg,

  imageCaption: 'Flash dryer installation at Kardi Dryers',

  specifications: [
    { label: 'Type', value: 'Flash' },
    { label: 'Crops', value: 'Flash dryer for starch and maize flour.' },
    { label: 'Capacity', value: '1,000 to 1,500 kg/hr.' },
    { label: 'Drying time', value: 'Very fast drying.' },
    {
      label: 'Fuel',
      value: 'Runs on thermic fluid, biomass, firewood, fuel oil or gas.'
    }
  ]
}

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
}

export default function FlashDryerPage ({
  product = flashDryer
}: {
  product?: Product
}) {
  // Hide any spec row whose value is empty / whitespace
  const visibleSpecs = product.specifications.filter(
    spec => spec.value.trim() !== ''
  )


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
        {/* Banner */}
        <div>
          <img
            src={product.heroImage}
            alt='Kardi Dryers'
            className='w-full h-56 sm:h-80 md:h-112.5 object-cover object-center'
          />
        </div>
        <Navbar />

        <main className=''>
          {/* Breadcrumb */}
          <div className='mx-auto max-w-6xl px-6 pt-10 lg:px-0'>
            <Link
              to='/products'
              className='text-xs tracking-[0.2em] transition-colors'
            >
              ← All Dryers
            </Link>
          </div>

          {/* Hero */}
          <section className='px-6 pb-16 pt-10 md:pb-20 lg:px-12'>
            <div className='mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-16'>
              <motion.div {...(fadeUp as any)} className='lg:col-span-5'>
                <div className='w-full max-w-md overflow-hidden border border-[#D8D2C2] bg-white/40 p-2 shadow-[0_20px_60px_rgba(43,43,38,0.08)]'>
                  <img
                    src={product.heroImage}
                    alt={product.name}
                    className='h-auto w-full object-cover'
                  />
                </div>
                <p className='mt-3 text-xs tracking-widest'>
                  {product.imageCaption}
                </p>
              </motion.div>

              <motion.div
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.1 } as any}
                className='flex flex-col justify-center lg:col-span-7'
              >
                <p className='mb-4 text-sm font-medium tracking-[0.2em] uppercase'>
                  {product.category}
                </p>
                <h1
                  className='text-4xl leading-none tracking-tight sm:text-5xl md:text-6xl'
                  style={{ fontFamily: 'var(--font-serif, Georgia, serif)' }}
                >
                  {product.name}
                </h1>

                {product.tagline.trim() !== '' && (
                  <p className='mt-6 max-w-xl text-lg leading-relaxed'>
                    {product.tagline}
                  </p>
                )}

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

          {/* Specifications */}
          <section
            id='specifications'
            className='px-6 py-16 md:py-24 lg:px-12'
          >
            <div className='mx-auto max-w-6xl'>
              <motion.p
                {...(fadeUp as any)}
                className='mb-12 text-sm font-medium tracking-[0.2em] uppercase'
              >
                Specifications
              </motion.p>

              <div className='border-t border-[#D8D2C2]'>
                {visibleSpecs.map(spec => (
                  <SpecRow key={spec.label} label={spec.label}>
                    <span className='text-base md:text-lg'>{spec.value}</span>
                  </SpecRow>
                ))}
              </div>
            </div>
          </section>

          {/* CTA band */}
          <section
            id='enquire'
            className='bg-white px-6 py-16 text-black md:py-24 lg:px-12'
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
                Tell us your product, your volume, and your location — we'll
                recommend the right configuration of the{' '}
                {product.name.toLowerCase()}.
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
    <div className='grid gap-2 border-b border-[#D8D2C2] py-6 sm:grid-cols-[160px_1fr] sm:items-center sm:gap-4 sm:py-7'>
      <span className='text-sm uppercase tracking-widest'>{label}</span>
      <div>{children}</div>
    </div>
  )
}