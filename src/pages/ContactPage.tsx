import { useEffect } from 'react'
import Contact from '../components/contact/Contact'
import Footer from '../components/Footer'
import KardiBackground from '../components/KardiBackground'
import Navbar from '../components/Navbar'


const About = () => {
  
    useEffect(() => {
      // SEO Title
      document.title = 'Contact Kardi Dryers | Get a Quote'
  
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
          <Contact />
        </section>
        <section>
          <Footer />
        </section>
      </KardiBackground>
    </>
  )
}

export default About
