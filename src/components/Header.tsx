import { useEffect, useState } from 'react'
import Navbar from './Navbar'
import HeroVideo from '../assets/kardi-hero-bg.mp4'
import { motion, useScroll, useTransform } from 'framer-motion'
import HeroPosterImg from '../assets/Home/hero-sections.webp'

export default function Header () {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, -100])

  const [still, setStill] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const media = matchMedia(
      '(max-width: 767px), (prefers-reduced-motion: reduce)'
    )

    const motionMedia = matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    const update = () => {
      setStill(media.matches)
      setReducedMotion(motionMedia.matches)
    }

    update()

    media.addEventListener('change', update)
    motionMedia.addEventListener('change', update)

    return () => {
      media.removeEventListener('change', update)
      motionMedia.removeEventListener('change', update)
    }
  }, [])

  // Smooth scroll to the next section
  const handleScrollDown = () => {
    document.getElementById('next-section')?.scrollIntoView({
      behavior: reducedMotion ? 'instant' : 'smooth',
      block: 'start'
    })
  }

  return (
    <section>
      <div className='relative md:sticky top-0 h-137.5 overflow-hidden'>

        {/* Background Video & Image */}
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

        {/* Navigation */}
        <Navbar />

        {/* Hero Content */}
        <motion.div
          style={still ? undefined : { y }}
          className='relative z-30 flex flex-col justify-center px-6 md:px-10 pt-50 pb-12 text-white max-w-2xl'
        >
          <h1 className='text-4xl md:text-6xl leading-[1.05]'>
            Dryers for Every <br /> Crop & Capacity.
          </h1>

          <p className='mt-5 max-w-2xl'>
            Custom-built dryers for grains, millets, oilseeds,
            spices, vegetables, leaves & herbs, coffee,
            coconut, sago, etc.
          </p>

          <p className='mt-2 max-w-xl'>
            Manufactured in Chennai, India.
          </p>

          <p className='mt-2 max-w-xl'>
            Find the right dryer for your crop, climate and capacity.
          </p>
        </motion.div>

        {/* Scroll Down Button */}
        <button
          type='button'
          onClick={handleScrollDown}
          aria-label='Scroll to the next section'
          className='absolute bottom-5 right-6 md:bottom-3 md:right-1/2 z-40 flex items-center gap-3 text-white cursor-pointer group'
        >
          <span className='hidden md:block text-xs uppercase tracking-[0.2em]'>
            Scroll Down
          </span>

          <div className='w-11 h-11 md:w-13 md:h-13 rounded-full border border-white/50 bg-white/10 backdrop-blur-sm flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:text-black'>

            <motion.svg
              xmlns='http://www.w3.org/2000/svg'
              width='22'
              height='22'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.5'
              strokeLinecap='round'
              strokeLinejoin='round'
              animate={
                reducedMotion
                  ? { y: 0 }
                  : { y: [0, 4, 0] }
              }
              transition={{
                duration: 1.5,
                repeat: reducedMotion ? 0 : Infinity,
                ease: 'easeInOut'
              }}
              aria-hidden='true'
            >
              <path d='M12 5v14' />
              <path d='m5 12 7 7 7-7' />
            </motion.svg>

          </div>
        </button>

      </div>
    </section>
  )
}