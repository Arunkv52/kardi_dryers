import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import HeroSection from '../components/services/HeroSection'
import ServicePillars from '../components/services/ServicePillars'
import ProcessTimeline from '../components/services/ProcessTimeline'
import KardiBackground from '../components/KardiBackground'
import { useEffect } from 'react'

const Services = () => {
  useEffect(() => {
    // SEO Title
    document.title = 'Dryer Installation & Support Services | Kardi Dryers'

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
        <Navbar />
        <HeroSection />
        <ServicePillars />
        <ProcessTimeline />

        {/* Quiet closing CTA — the Footer below already carries its own
          banner, so this stays a plain text + links row instead of a
          second heavy panel competing for the same attention. */}
        <section className='bg-white text-black py-20 px-6 md:px-10 text-center'>
          <p className='text-charcoal text-2xl md:text-3xl mb-8 max-w-lg mx-auto'>
            Ready to discuss your crop, capacity or site?
          </p>
          <div className='flex flex-wrap items-center justify-center gap-4'>
            <a
              href='mailto:sales@kardidryers.com'
              className='bg-black text-white px-6 py-3 rounded-lg hover:bg-[#1d5b33] transition-colors'
            >
              sales@kardidryers.com
            </a>
             <a
              href='mailto:info@kardidryers.com'
              className='bg-black text-white px-6 py-3 rounded-lg hover:bg-[#1d5b33] transition-colors'
            >
              info@kardidryers.com
            </a>
             <a
              href='tel:+919444925948'
              className='border border-leaf text-leaf px-6 py-3 rounded-lg hover:bg-leaf hover:bg-[#1d5b33] hover:text-white transition-colors'
            >
              +91 94449 25948
            </a>
            <a
              href='tel:+919791664050'
              className='border border-leaf text-leaf px-6 py-3 rounded-lg hover:bg-leaf hover:bg-[#1d5b33] hover:text-white transition-colors'
            >
              +91 97916 64050
            </a>
             <a
              href='tel:+919094013375'
              className='border border-leaf text-leaf px-6 py-3 rounded-lg hover:bg-leaf hover:bg-[#1d5b33] hover:text-white transition-colors'
            >
               +91 90940 13375
            </a>
          </div>
        </section>

        <Footer />
      </KardiBackground>
    </>
  )
}

export default Services
