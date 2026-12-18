import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import Navbar from './Navbar'
import HeroVideo from '../assets/kardi-hero-bg.mp4'
import Brochure from '../assets/brochure/Kardi Dryers - A4_final.pdf'
import { motion, useScroll, useTransform } from 'framer-motion'
import HeroPosterImg from '../assets/Home/hero-sections.webp'
export default function Header () {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, -100])
  const [still, setStill] = useState(true)
  useEffect(() => {
    const media = matchMedia(
      '(max-width: 767px), (prefers-reduced-motion: reduce)'
    )
    const update = () => setStill(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return (
    <section>
      <div className='relative md:sticky top-0 min-h-svh md:h-screen overflow-hidden'>
        <div className='absolute inset-0'>
          {still ? (
            <img
              src={HeroPosterImg}
              alt='Rice growing in a paddy field'
              className='w-full h-full object-cover'
            />
          ) : (
            <video
              autoPlay
              loop
              muted
              playsInline
              poster={HeroPosterImg}
              preload='metadata'
              className='w-full h-full object-cover'
              aria-hidden='true'
            >
              <source src={HeroVideo} type='video/mp4' />
            </video>
          )}
          <div className='absolute inset-0 bg-black/45' />
        </div>
        <Navbar />
        <motion.div
          style={still ? undefined : { y }}
          className='relative z-30 min-h-svh flex flex-col justify-center px-6 md:px-10 pt-24 pb-12 text-white'
        >
          <h1 className='text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.05] max-w-3xl'>
            Dryers that grow with your harvest.
          </h1>
          <p className='mt-5 max-w-xl text-lg'>
            Custom-built dryers for grain, spices, coffee and sago, designed in
            Chennai and trusted worldwide.
          </p>
          <p className='mt-2 max-w-xl'>
            Find the right dryer for your crop, climate and capacity.
          </p>
          <div className='mt-7 flex flex-wrap gap-3'>
            <Link
              to='/contact'
              className='rounded-full bg-[#ff5938] px-6 py-3 font-semibold'
            >
              Get a Quote
            </Link>
            <a
              href={Brochure}
              download='Kardi-Dryers-Brochure.pdf'
              className='rounded-full border border-white px-6 py-3 font-semibold'
            >
              Download Brochure
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
