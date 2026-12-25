import { motion } from 'framer-motion'
import Footer from '../components/Footer'
import KardiBackgroundGray from '../components/KardiBackgroundGray'
import Navbar from '../components/Navbar'
import BasicImg from '../assets/products/grain-dryers/gemini-img.png'
import { Link } from 'react-router'
import { useEffect } from 'react'




const upcomingModels = [
  {
    name: 'Basic 15',
    image: BasicImg,
    description: 'Explore the Basic 15 grain dryer.',
    link: '/basic15'
  },
  {
    name: 'Basic 25',
    image: BasicImg,
    description: 'Explore the Basic 25 grain dryer.',
    link: '/basic25'
  },
  {
    name: 'Basic 35',
    image: BasicImg,
    description: 'Explore the Basic 35 grain dryer.',
    link: '/basic35'
  }
]

export default function GrainDryers () {
  useEffect(() => {
        // SEO Title
        document.title = 'Mobile Paddy Dryer | Kardi Dryers'
    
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
    <KardiBackgroundGray>
      <Navbar />

      <main className='text-[#252525] mt-20'>
        {/* Page heading */}
        <section className='px-6 pb-10 pt-16 text-center md:px-10 md:pt-24'>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className='mb-4 md:text-6xl font-semibold text-white'
          >
            Grain Dryers
          </motion.p>

         

          <div className='mx-auto mt-6 h-1 w-16 bg-[#ed2529]' />
        </section>

        {/* Product banner */}
        <section className='px-6 pb-16 md:px-10 mx-auto max-w-7xl'>
           <img
              src={BasicImg}
              alt='Kardi Pedrotti Basic Range grain dryer'
              className=''
            />
        </section>

        {/* Range description */}
        <section className='px-6 pb-20 md:px-10 text-white'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className='mx-auto max-w-7xl'
          >
            <SectionHeading>Basic Range</SectionHeading>

            <div className='mt-8 space-y-1 text-base leading-8 text-white md:text-lg'>
              <p>
                The Basic Range is the first step in exploring the wide range of Kardi
                Pedrotti dryer models. It offers a compact solution for farms
                looking to dry their products on-site and maintain direct
                control over the final quality.
              </p>

              <p>
                Each model has reduced dimensions, is easy to move during the
                drying season, and can be stored in a suitable space when not in
                use. 
              </p>

              <p>
                The Basic Range shares the mechanical strength, reliability,
                energy efficiency, and durability found throughout the Pedrotti
                range.
              </p>
            </div>
          </motion.div>
        </section>

        

        <section className='px-6 pb-20 md:px-10'>
          <div className='mx-auto max-w-7xl text-white'>
            <SectionHeading>More Basic Range Models</SectionHeading>

            <div className='mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
              {upcomingModels.map((model, index) => (
                <motion.article
                  key={model.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className='overflow-hidden border border-[#dedede] bg-white'
                >
                  

                  <div className='p-6'>
                    <h3 className='font-serif text-2xl text-[#252525]'>
                      {model.name}
                    </h3>

                    <p className='mt-2 text-sm leading-6 text-[#737373]'>
                      {model.description}
                    </p>

                    <Link
                      to={model.link}
                      className='mt-5 inline-flex bg-[#ed2529] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#c91c20]'
                    >
                      View model
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </KardiBackgroundGray>
  )
}

function SectionHeading ({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <h2 className='text-2xl uppercase font-medium tracking-wide md:text-3xl'>
        {children}
      </h2>
      <div className='mt-4 h-1 w-20 bg-[#ed2529]' />
    </div>
  )
}
