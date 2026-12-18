// Home.tsx
import { useEffect } from 'react'
import Header from '../components/Header'
import '../App.css'
import Footer from '../components/Footer'
import About from '../components/home/About'
import StickySection from '../components/home/StickySection'
import WorldWide from '../components/home/WorldWide'
import KardiBackground from '../components/KardiBackground'
import Service from '../components/home/Service'

const Home = () => {
  useEffect(() => {
    // SEO Title
    document.title = 'Kardi Dryers: Agro Crop Dryers Since 2001'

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
        <main
        >
          {/* Header — must match Header's own h-[200vh] */}
          <section className=' '>
            <Header/>
          </section>

          {/* About */}
          <section className=''>
            <About />
          </section>

          {/* Image */}

          {/* Product */}
          <section className=''>
            <StickySection />
          </section>

          {/* World Wide */}
          <section className=''>
            <WorldWide />
          </section>

          {/* Service */}
          <section className=''>
            <Service  />
          </section>

          {/* Quote request */}
    

          {/* Footer */}
          <section className=''>
            <Footer />
          </section>
        </main>
      </KardiBackground>
    </>
  )
}

export default Home
