import { useEffect } from 'react'
import Footer from '../components/Footer'
import KardiBackground from '../components/KardiBackground'
import Navbar from '../components/Navbar'
import AlliedProducts from '../components/products/AlliedProducts'
import FuelFlexibility from '../components/products/FuelFlexibility'
import ProductDetails from '../components/products/ProductDetails'

const Products = () => {
  useEffect(() => {
    // SEO Title
    document.title = 'Industrial & Agricultural Dryers | Kardi Dryers'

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
        <ProductDetails />
        <AlliedProducts />
        <FuelFlexibility />
        <Footer />
      </KardiBackground>
    </>
  )
}

export default Products
