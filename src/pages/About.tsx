
import { useEffect } from 'react'

import Certificates from '../components/about/Certificates'
import HorizontalTimeline from '../components/about/HorizontalTimeline'
import Leadership from '../components/about/Leadership'
import Ourstory from '../components/about/Ourstory'
import Vision from '../components/about/Vision'
import Footer from '../components/Footer'
import KardiBackground from '../components/KardiBackground'
import Navbar from '../components/Navbar'

const About = () => {

  useEffect(() => {
    // SEO Title
    document.title = 'About Kardi Dryers | Our Story & Leadership'

    // Meta Description
    const description =
      'Discover the story of Kardi Dryers, our leadership, vision and journey in agricultural and industrial drying solutions since 2001.'

    let metaDescription = document.querySelector(
      'meta[name="description"]'
    )

    if (!metaDescription) {
      metaDescription = document.createElement('meta')
      metaDescription.setAttribute('name', 'description')
      document.head.appendChild(metaDescription)
    }

    metaDescription.setAttribute('content', description)

    // Canonical URL
    let canonical = document.querySelector(
      'link[rel="canonical"]'
    )

    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }

    canonical.setAttribute(
      'href',
      'https://kardi-dryers.vercel.app/about'
    )

  }, [])

  return (
    <>
      <KardiBackground>
        <section>
          <Navbar />
        </section>

        <section>
          <Ourstory />
        </section>

        <section>
          <Vision />
        </section>

        <section>
          <Leadership />
        </section>

        <section>
          <HorizontalTimeline />
        </section>

        <section>
          <Certificates />
        </section>

        <Footer />
      </KardiBackground>
    </>
  )
}

export default About
