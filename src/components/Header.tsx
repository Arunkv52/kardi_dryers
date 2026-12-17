import type { RefObject } from 'react'
import { useState, useEffect } from 'react'
import Navbar from './Navbar'
import HeroVideo from '../assets/kardi-hero-bg.mp4'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router'
import { ArrowDownToLine, Phone } from 'lucide-react'
import Brochure from '../assets/brochure/Kardi Dryers - A4_final.pdf'

interface HeaderProps {
  scrollContainer: RefObject<HTMLElement | null>
}

const heroTexts = [
  {
    line1: 'Dryers that grow',
    line2: 'with your harvest'
  },
  {
    line1: 'Leading the Post ',
    line2: 'Harvest Value Addition'
  }
]

const Header = ({ scrollContainer }: HeaderProps) => {
  const { scrollY } = useScroll({ container: scrollContainer })

  const scale = useTransform(scrollY, [0, 800], [1, 1])
  const textY = useTransform(scrollY, [0, 500], [0, -100])
  const textOpacity = useTransform(scrollY, [0, 400], [1, 0])

  const [currentText, setCurrentText] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText(prev => (prev + 1) % heroTexts.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className='relative h-[200vh]'>
      <div className='sticky top-0 h-screen overflow-hidden'>
        {/* Background Video */}
        <motion.div style={{ scale }} className='absolute inset-0'>
          <video
            autoPlay
            loop
            muted
            playsInline
            className='w-full h-full object-cover'
            preload='metadata'
          >
            <source src={HeroVideo} type='video/mp4' />
          </video>
        </motion.div>

        {/* Bubble Effect */}

        {/* Navbar */}
        <div className='relative z-50'>
          <Navbar />
        </div>

        {/* Hero Content */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className='relative z-30 h-full flex flex-col justify-center px-6 md:px-10'
        >
          <AnimatePresence mode='wait'>
            <motion.h1
              key={currentText}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -60 }}
              transition={{ duration: 0.8 }}
              className='text-white bg-black/50 text-5xl md:text-6xl font-semibold leading-[1.05] max-w-fit'
            >
              {heroTexts[currentText].line1}
              <br />
              {heroTexts[currentText].line2}
              
            </motion.h1>
          </AnimatePresence>
          <div className='py-5'>
            <Link
              to='/contact'
              className='hidden lg:inline-flex items-center gap-2 rounded-full bg-[#ff5938] px-6 py-3 text-sm font-semibold text-white  shadow-[#ff5938]/30 transition hover:bg-[#e54d2c] hover:-translate-y-0.5 mx-3'
            >
              <Phone size={16} />
              Get a Quote
            </Link>
            <a
              href={Brochure}
              download='Kardi-Dryers-Brochure.pdf'
              className='download hidden lg:inline-flex items-center gap-2 rounded-full border border-white px-6 py-3 text-sm font-semibold bg-white text-black  transition hover:bg-[#e54d2c] hover:-translate-y-0.5'
            >
              <ArrowDownToLine size={16} />
              Download Brochure
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Header
