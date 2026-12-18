import { useEffect, useRef, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'

import Image1 from '../../assets/Home/grain-img.webp'
import Image2 from '../../assets/Home/spice-img.webp'
import Image3 from '../../assets/Home/coffee-img.webp'
import Image4 from '../../assets/Home/sago-img.webp'

const STICK_TOP = 100
const STEP = 16

const stickcards = [
  {
    image: Image1,
    title: 'Grain Dryers',
    link: '/mobilepaddydryers',
    tint: '#ffffff',
    crops: ['Rice', 'Maize', 'Pulses', 'Oilseeds'],
    capacity: '1–70 t',
    fuel: 'Diesel',
    description: `Even, efficient drying for paddy, maize,
    pulses and oilseeds. Prevents mould and storage loss,
    and helps you get a better price.`
  },
  {
    image: Image2,
    title: 'Spice Dryers',
    link: '/spices',
    tint: '#ffffff',
    crops: ['Cardamom', 'Pepper','Cocoa', 'Ginger', 'Turmeric' , 'Clove', 'Coffee' ],
    capacity: '100 kg–1000 kg',
    fuel: 'Biomass, Firewood, Fuel, Oils, Gas',
    description: `Gentle, low-temperature drying that keeps
    the colour, aroma and oils of cardamom, pepper, turmeric,
    ginger and chilli. Export-ready quality.`
  },
  {
    image: Image3,
    title: 'Coffee Dryers',
    link: '/coffee-dryers',
    tint: '#ffffff',
    crops: ['Coffee beans', 'Plantations', 'Processing units'],
    capacity: '500–4,000 kg/batch',
    fuel: 'Diesel or biomass fuel',
    description: `Controlled airflow and temperature dry
    cherry and parchment to the right moisture, with flavour
    intact. For estates of any size.`
  },
  {
    image: Image4,
    title: 'Sago Dryers',
    link: '/sagopearl',
    tint: '#ffffff',
    crops: ['Sago starch', 'Sago pearls', 'Continuous operation'],
    capacity: '500–2,000 kg/hr',
    fuel: 'Firewood, furnace oil, biogas, coal or briquettes',
    description: `Hygienic, continuous drying for sago and
    starch. Uniform moisture, longer shelf life, lower
    fuel cost.`
  }
]

const StickySection = () => {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    let animationFrame: number | null = null

    // Remove desktop animations on mobile and tablet
    const resetCards = () => {
      cardRefs.current.forEach(el => {
        if (!el) return

        el.style.removeProperty('transform')
        el.style.removeProperty('--cover')
      })
    }

    const update = () => {
      animationFrame = null

      // Disable scaling and darkening on smaller screens
      if (!desktop.matches || reducedMotion.matches) {
        resetCards()
        return
      }

      const cards = cardRefs.current

      cards.forEach((el, i) => {
        const next = cards[i + 1]

        if (!el || !next) return

        const top = STICK_TOP + i * STEP
        const height = el.offsetHeight
        const nextTop = next.getBoundingClientRect().top

        const progress = Math.min(
          1,
          Math.max(
            0,
            (top + height - nextTop) /
              Math.max(1, height - STEP)
          )
        )

        el.style.transform = `scale(${1 - progress * 0.04})`
        el.style.setProperty('--cover', String(progress))
      })
    }

    const onScroll = () => {
      if (animationFrame !== null) return

      animationFrame = requestAnimationFrame(update)
    }

    update()

    window.addEventListener('scroll', onScroll, {
      passive: true
    })

    window.addEventListener('resize', onScroll)
    desktop.addEventListener('change', onScroll)
    reducedMotion.addEventListener('change', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)

      desktop.removeEventListener('change', onScroll)
      reducedMotion.removeEventListener('change', onScroll)

      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame)
      }

      resetCards()
    }
  }, [])

  return (
    <section className='bg-[#f3f3f3] px-5 py-14 md:px-10 md:py-20'>
      {/* Heading */}
      <div className='mb-8 items-center justify-around md:mb-20 md:flex'>
        <div className='flex w-full justify-center'>
          <div className='text-left'>
            <h2 className='text-4xl font-medium leading-tight text-[#031c14] md:text-5xl'>
              <span className='text-[#52823c]'>
                Our Dryers
              </span>
            </h2>
          </div>
        </div>

        <div className='w-full'>
          <p className='max-w-xl py-3 text-center text-base leading-relaxed text-black md:text-left md:text-lg'>
            Energy-efficient dryers for every major crop,
            built to give consistent quality and lower losses.
          </p>
        </div>
      </div>

      {/* Product Cards */}
      <div className='flex flex-col gap-10 lg:gap-16'>
        {stickcards.map((item, i) => (
          <div
            key={item.title}
            ref={el => {
              cardRefs.current[i] = el
            }}
            className='group origin-top overflow-hidden shadow-[0_4px_30px_rgba(3,28,20,0.15)] md:flex md:sticky md:top-(--sticky-top) md:will-change-transform'
            style={
              {
                '--sticky-top': `${STICK_TOP + i * STEP}px`,
                backgroundColor: item.tint
              } as CSSProperties
            }
          >
            {/* Image */}
            <div className='h-40 w-full overflow-hidden md:h-auto md:min-h-110 md:w-[33.33%]'>
              <img
                src={item.image}
                alt={item.title}
                loading='lazy'
                className='h-full w-full object-cover transition-transform duration-700 group-hover:scale-105'
              />
            </div>

            {/* Content */}
            <div className='flex w-full flex-col justify-center p-6 md:w-[66.66%] md:p-12'>
              <h3 className='text-3xl font-semibold text-[#031c14] md:text-4xl'>
                {item.title}
              </h3>

              <p className='mt-6 text-base leading-relaxed tracking-tight text-[#031c14]/80'>
                {item.description}
              </p>

              <dl className='mt-4 grid gap-2 text-sm text-[#031c14]'>
                <div>
                  <dt className='inline font-semibold'>
                    Crops:{' '}
                  </dt>
                  <dd className='inline'>
                    {item.crops.join(', ')}
                  </dd>
                </div>

                <div>
                  <dt className='inline font-semibold'>
                    Capacity:{' '}
                  </dt>
                  <dd className='inline'>
                    {item.capacity}
                  </dd>
                </div>

                <div>
                  <dt className='inline font-semibold'>
                    Fuel:{' '}
                  </dt>
                  <dd className='inline'>
                    {item.fuel}
                  </dd>
                </div>
              </dl>

              <Link
                to={item.link}
                className='mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#52813b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff5938]'
              >
                View {item.title}
                <ArrowUpRight size={18} />
              </Link>
            </div>

            {/* Desktop-only darkening layer */}
            <div
              className='pointer-events-none absolute inset-0 hidden bg-[#031c14] lg:block'
              style={{
                opacity: 'calc(var(--cover, 0) * 0.4)'
              }}
              aria-hidden='true'
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default StickySection