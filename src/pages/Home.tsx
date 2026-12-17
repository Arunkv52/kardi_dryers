// Home.tsx
import { useEffect, useRef } from 'react'
import Header from '../components/Header'
import '../App.css'
import Footer from '../components/Footer'
import About from '../components/home/About'
import StickySection from '../components/home/StickySection'
import WorldWide from '../components/home/WorldWide'
import KardiBackground from '../components/KardiBackground'
import LeadQuoteForm from '../components/LeadQuoteForm'
import Service from '../components/home/Service'

const Home = () => {
  useEffect(() => {
    // SEO Title
    document.title = 'Kardi Dryers – Agricultural & Industrial Drying Solutions'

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
  const scrollRef = useRef<HTMLElement>(null)

  return (
    <>
      <KardiBackground>
        <main
          ref={scrollRef}
          className='h-screen overflow-y-auto snap-y snap-proximity scroll-smooth'
        >
          {/* Header — must match Header's own h-[200vh] */}
          <section className='snap-start h-[200vh]'>
            <Header scrollContainer={scrollRef} />
          </section>

          {/* About */}
          <section className='snap-start md:h-screen'>
            <About />
          </section>

          {/* Image */}

          {/* Product */}
          <section className=''>
            <StickySection />
          </section>

          {/* World Wide */}
          <section className='snap-start md:h-screen'>
            <WorldWide />
          </section>

          {/* Service */}
          <section className='snap-start'>
            <Service  />
          </section>

          {/* Quote request */}
    

          {/* Footer */}
          <section className='snap-start md:h-screen'>
            <Footer />
          </section>
        </main>
      </KardiBackground>
    </>
  )
}

export default Home
