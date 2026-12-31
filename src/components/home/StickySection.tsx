import { useEffect, useRef, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'

import Image1 from '../../assets/Home/grain.jpg'
import Image2 from '../../assets/Home/spice-img.webp'
import Image3 from '../../assets/Home/coffee-new.png'
import Image4 from '../../assets/Home/sago.jpg'
import Image5 from '../../assets/Home/cassava-and-corn-flaour.webp'

const STICK_TOP = 100
const STEP = 16

// Product interface
interface DryerCard {
  image: string
  title: string
  link: string
  tint: string
  crops?: string[]
  starch?: string[]
  capacity: string
  form?: string
  fuel?: string
  description: string
}

// Product data
const stickcards: DryerCard[] = [
  {
    image: Image1,
    title: 'Grain Dryers',
    link: '/mobilepaddydryers',
    tint: '#ffffff',
    crops: [
      'Paddy',
      'Maize',
      'Wheat',
      'Soya Beans',
      'Millets',
      'Pulses',
      'Oilseeds'
    ],
    capacity: '1–70 T / Batch',
    form: 'Mobile / Standalone',
    description: `Even, efficient drying for paddy, maize, millets,
    pulses and oilseeds. Prevents mould and storage losses,
    helping to realise better value for the produce.`
  },
  {
    image: Image2,
    title: 'Spice Dryers',
    link: '/spices',
    tint: '#ffffff',
    crops: [
      'Cardamom',
      'Pepper',
      'Cocoa',
      'Ginger',
      'Turmeric',
      'Clove',
      'Chilli'
    ],
    capacity: 'From 50 kg to any capacity',
    description: `Gentle, low-temperature drying that helps
    preserve the natural colour, aroma and essential oils
    of spices.`
  },
  {
    image: Image3,
    title: 'Coffee Dryers',
    link: '/coffee-dryers',
    tint: '#ffffff',
    crops: ['Cherry', 'Parchment'],
    capacity: 'From 500 kg / batch to any capacity',
    description: `Controlled airflow and temperature ensure
    uniform drying of coffee cherry and parchment to the
    required moisture level, helping preserve flavour,
    aroma and body for enhanced cup quality.`
  },
  {
    image: Image4,
    title: 'Sago Dryers',
    link: '/sagopearl',
    tint: '#ffffff',
    crops: ['Sago Starch', 'Sago Pearls'],
    capacity: 'From 500 kg / hr to any capacity',
    description: `Hygienic, continuous drying for sago starch
    and sago pearls. Drying to the optimum moisture level
    helps achieve a better spongy texture and longer
    shelf life.`
  },
  {
    image: Image5,
    title: 'Starch Dryers',
    link: '/sagoflash',
    tint: '#ffffff',
    starch: ['Sago Starch', 'Corn Starch', 'Etc.,'],
    capacity: 'From 500 kg / hr to any capacity',
    description: ``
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

    // Reset card animations
    const resetCards = () => {
      cardRefs.current.forEach(el => {
        if (!el) return

        el.style.removeProperty('transform')
        el.style.removeProperty('--cover')
      })
    }

    // Update desktop sticky card animation
    const update = () => {
      animationFrame = null

      if (!desktop.matches || reducedMotion.matches) {
        resetCards()
        return
      }

      const cards = cardRefs.current

      cards.forEach((el, i) => {
        const next = cards[i + 1]

        if (!el) return

        // Reset the final card
        if (!next) {
          el.style.removeProperty('transform')
          el.style.removeProperty('--cover')
          return
        }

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

      animationFrame = window.requestAnimationFrame(update)
    }

    // Initial animation calculation
    update()

    window.addEventListener('scroll', onScroll, {
      passive: true
    })

    window.addEventListener('resize', onScroll)

    desktop.addEventListener('change', onScroll)

    reducedMotion.addEventListener('change', onScroll)

    // Cleanup
    return () => {
      window.removeEventListener('scroll', onScroll)

      window.removeEventListener('resize', onScroll)

      desktop.removeEventListener('change', onScroll)

      reducedMotion.removeEventListener('change', onScroll)

      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame)
      }

      resetCards()
    }
  }, [])

  return (
    <section className='bg-[#f3f3f3] px-5 py-14 md:px-10 md:py-20'>

      {/* Heading */}
      <div className='mb-8 items-center justify-around md:mb-20 md:flex'>

        <div className='flex w-full items-start justify-start'>
          <div className='text-left'>
            <h2 className='text-4xl font-medium leading-tight text-[#031c14] md:text-5xl'>
              <span className='text-[#52823c]'>
                Our Dryers
              </span>
            </h2>
          </div>
        </div>

        <div className='w-full'>
          <p className='max-w-xl py-3 text-left font-semibold text-black md:text-left md:text-2xl'>
            Energy-efficient dryers for every crop, built to
            give uniform and consistent quality.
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
            className='group relative origin-top overflow-hidden shadow-[0_4px_30px_rgba(3,28,20,0.15)] md:flex lg:sticky lg:top-(--sticky-top) lg:will-change-transform motion-reduce:static motion-reduce:will-change-auto'
            style={
              {
                '--sticky-top': `${STICK_TOP + i * STEP}px`,
                backgroundColor: item.tint,
                zIndex: i + 1
              } as CSSProperties
            }
          >

            {/* Product Image */}
            <div className='h-40 w-full overflow-hidden md:h-auto md:min-h-110 md:w-[33.33%]'>

              <img
                src={item.image}
                alt={item.title}
                loading='lazy'
                decoding='async'
                className='h-full w-full object-cover transition-transform duration-700 lg:group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none'
              />

            </div>

            {/* Product Content */}
            <div className='flex w-full flex-col justify-center p-6 md:w-[66.66%] md:p-12'>

              <h3 className='text-3xl font-semibold text-[#031c14] md:text-5xl'>
                {item.title}
              </h3>

              <p className='mt-6 text-black'>
                {item.description}
              </p>

              {/* Product Details */}
              <dl className='mt-4 grid gap-2 text-[#031c14]'>

                {/* Crops */}
                {item.crops && item.crops.length > 0 && (
                  <div>
                    <dt className='inline font-bold'>
                      Crops:{' '}
                    </dt>

                    <dd className='inline'>
                      {item.crops.join(', ')}
                    </dd>
                  </div>
                )}

                {/* Starch */}
                {item.starch && item.starch.length > 0 && (
                  <div>
                    <dt className='inline font-bold'>
                      Starch:{' '}
                    </dt>

                    <dd className='inline'>
                      {item.starch.join(', ')}
                    </dd>
                  </div>
                )}

                {/* Capacity */}
                <div>
                  <dt className='inline font-bold'>
                    Capacity:{' '}
                  </dt>

                  <dd className='inline'>
                    {item.capacity}
                  </dd>
                </div>

                {/* Form */}
                {item.form && (
                  <div>
                    <dt className='inline font-bold'>
                      Form:{' '}
                    </dt>

                    <dd className='inline'>
                      {item.form}
                    </dd>
                  </div>
                )}

                {/* Fuel */}
                {item.fuel && (
                  <div>
                    <dt className='inline font-bold'>
                      Fuel:{' '}
                    </dt>

                    <dd className='inline'>
                      {item.fuel}
                    </dd>
                  </div>
                )}

              </dl>

              {/* View Product Button */}
              <Link
                to={item.link}
                className='mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#52813b] px-6 py-3 font-semibold text-white transition hover:bg-[#ff5938]'
              >
                View {item.title}

                <ArrowUpRight
                  size={18}
                  aria-hidden='true'
                />
              </Link>

            </div>

            {/* Desktop-only Darkening Layer */}
            <div
              className='pointer-events-none absolute inset-0 hidden bg-[#031c14] lg:block motion-reduce:hidden'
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