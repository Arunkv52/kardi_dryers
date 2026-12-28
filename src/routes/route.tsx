import { useEffect } from 'react'
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation
} from 'react-router'
import Home from '../pages/Home'
import About from '../pages/About'
import Products from '../pages/Products'
import Basic15 from '../pages/graindryers/Basic15'
import Services from '../pages/Services'
import VideosPage from '../pages/VideoPage'
import ContactPage from '../pages/ContactPage'
import Basic25 from '../pages/graindryers/Basic25'
import Basic35 from '../pages/graindryers/Basic35'
import CustomBuiltPage from '../pages/CustomBuiltPage'
import SagoPearl from '../pages/sagodryers/SagoPearl'
import CofeeDryers from '../pages/coffeedryers/CoffeeDryers'
import GrainDryers from '../pages/GrainDryers'
import Spices from '../pages/spicesdryers/Spices'
import FlashDryerPage from '../pages/sagodryers/FlashDryerPage'
import TrayDryerPage from '../pages/traydryers/TrayDryerPage'
import ScrollToTop from '../components/ScrollToTop'

const SITE_URL = 'https://www.kardidryers.com'

const pageMeta: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Kardi Dryers: Agro Crop Dryers Since 2001',
    description:
      'Custom-built crop dryers for grain, spices, coffee and sago. Explore Kardi Dryers engineering, products and drying solutions.'
  },
  '/about': {
    title: 'About Kardi Dryers | Crop Drying Engineering Since 2001',
    description:
      'Discover Kardi Dryers history, leadership, engineering expertise and its partnership with Fratelli Pedrotti.'
  },
  '/products': {
    title: 'Crop Dryers and Industrial Drying Systems | Kardi Dryers',
    description:
      'Explore Kardi Dryers for paddy, grain, spices, coffee, sago, starch, herbs and other agricultural crops.'
  },
  '/services': {
    title: 'Dryer Engineering, Installation and Support | Kardi Dryers',
    description:
      'From site visits and dryer design to manufacturing, installation, operator training and after-sales support.'
  },
  '/contact': {
    title: 'Contact Kardi Dryers | Request a Dryer Quote',
    description:
      'Tell Kardi Dryers about your crop, capacity and location. Contact our team for a suitable crop drying solution.'
  },
  '/videos': {
    title: 'Kardi Dryers Videos | See Our Dryers at Work',
    description:
      'Watch Kardi Dryers factory, installation and crop drying videos.'
  },
  '/basic15': {
    title: 'Basic 15 Mobile Paddy Dryer | Kardi Dryers',
    description:
      'Explore the Basic 15 mobile paddy dryer specifications and request a quote from Kardi Dryers.'
  },
  '/basic25': {
    title: 'Basic 25 Mobile Paddy Dryer | Kardi Dryers',
    description:
      'Explore the Basic 25 mobile paddy dryer specifications and request a quote from Kardi Dryers.'
  },
  '/basic35': {
    title: 'Basic 35 Mobile Paddy Dryer | Kardi Dryers',
    description:
      'Explore the Basic 35 mobile paddy dryer specifications and request a quote from Kardi Dryers.'
  },
  '/mobilepaddydryers': {
    title: 'Mobile Paddy Dryers | Kardi Dryers',
    description:
      'Mobile grain drying systems for paddy, maize and other grains.'
  },
  '/spices': {
    title: 'Spice Dryers | Cardamom, Pepper and Chilli | Kardi Dryers',
    description:
      'Low-temperature spice drying solutions designed to preserve colour, aroma and essential oils.'
  },
  '/coffee-dryers': {
    title: 'Coffee Dryers | Kardi Dryers',
    description:
      'Flat-bed coffee dryers for coffee cherry, parchment and pepper with controlled airflow and temperature.'
  },
  '/sagopearl': {
    title: 'Sago Pearl Conveyor Dryers | Kardi Dryers',
    description:
      'Continuous conveyor dryers for sago, starch, chilli, bell pepper, herbs and leaves.'
  },
  '/sagoflash': {
    title: 'Starch and Flash Dryers | Kardi Dryers',
    description: 'Industrial flash drying solutions for starch and maize flour.'
  },
  '/traydryers': {
    title: 'Tray Dryers for Herbs, Leaves and Vegetables | Kardi Dryers',
    description:
      'Custom tray drying systems for herbs, leaves, fruits and vegetables.'
  },
  '/custombuilt': {
    title: 'Custom-Built Crop Dryers | Kardi Dryers',
    description:
      'Custom-engineered drying systems designed around your crop, capacity, climate and available fuel.'
  }
}

function PageMetadata () {
  const { pathname } = useLocation()
  useEffect(() => {
    const meta = pageMeta[pathname] || {
      title: 'Kardi Dryers | Crop Drying Solutions',
      description:
        'Crop drying systems engineered by Kardi Dryers in Chennai, India.'
    }
    document.title = meta.title
    const setMeta = (name: string, content: string, property = false) => {
      const selector = property
        ? `meta[property="${name}"]`
        : `meta[name="${name}"]`
      let element = document.head.querySelector<HTMLMetaElement>(selector)
      if (!element) {
        element = document.createElement('meta')
        if (property) element.setAttribute('property', name)
        else element.setAttribute('name', name)
        document.head.appendChild(element)
      }
      element.content = content
    }
    setMeta('description', meta.description)
    setMeta('og:title', meta.title, true)
    setMeta('og:description', meta.description, true)
    setMeta('og:type', 'website', true)
    setMeta('og:url', `${SITE_URL}${pathname}`, true)
    setMeta('og:image', `${SITE_URL}/og-kardi-dryers.jpg`, true)
    setMeta('og:image:width', '1200', true)
    setMeta('og:image:height', '630', true)
    setMeta('og:image:type', 'image/jpeg', true)
    setMeta('twitter:card', 'summary_large_image')
    setMeta('twitter:title', meta.title)
    setMeta('twitter:description', meta.description)
    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    )
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = `${SITE_URL}${
      pathname === '/' ? '/' : pathname.replace(/\/$/, '')
    }`
  }, [pathname])
  return null
}

export default function AppRoutes () {
  return (
    <BrowserRouter>
      <PageMetadata />
      <ScrollToTop />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/products' element={<Products />} />
        <Route path='/services' element={<Services />} />
        <Route path='/basic15' element={<Basic15 />} />
        <Route path='/videos' element={<VideosPage />} />
        <Route path='/contact' element={<ContactPage />} />
        <Route path='/basic25' element={<Basic25 />} />
        <Route path='/basic35' element={<Basic35 />} />
        <Route path='/custombuilt' element={<CustomBuiltPage />} />
        <Route path='/sagopearl' element={<SagoPearl />} />
        <Route path='/sagoflash' element={<FlashDryerPage />} />
        <Route path='/coffee-dryers' element={<CofeeDryers />} />
        <Route
          path='/coffee-dryers'
          element={<Navigate to='/coffee-dryers' replace />}
        />
        <Route path='/mobilepaddydryers' element={<GrainDryers />} />
        <Route path='/spices' element={<Spices />} />
        <Route path='/traydryers' element={<TrayDryerPage />} />
        <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>
    </BrowserRouter>
  )
}
