import { Link } from 'react-router'
import WorldLogo from '../../assets/Home/maps.webp'

const WorldWide = () => {
  return (
    <>
      <div className='md:flex justify-between items-center gap-10 md:px-10 px-5 md:py-10 py-10'>
        <div className='md:w-[40%] w-full'>
          <h2 className='text-white md:text-7xl text-5xl'>
            Global <span className='text-white/50'>reach</span>
          </h2>
          <p className='text-base mt-10 text-white'>
            Dryers installed worldwide, including India and Sri Lanka, with
            installations across Africa, the Far East and the Middle East.
          </p>
          <div className='md:mt-10 mt-10'>
            <Link
              to='/about'
              className='inline-block rounded-2xl bg-white px-8 py-5 text-black'
            >
              See How We Work
            </Link>
          </div>
        </div>
        <div className='md:w-[60%] w-full md:mt-0 mt-20'>
          <div className='relative'>
            <img
              src={WorldLogo}
              alt='World map showing Chennai, India and Italy'
              loading='lazy'
              className='w-full'
            />
            {[
              { name: 'Chennai, India', left: '68.7%', top: '53%' },
              { name: 'Italy', left: '51.6%', top: '41%' }
            ].map(place => (
              <a
                key={place.name}
                href={
                  'https://www.google.com/maps/search/?api=1&query=' +
                  encodeURIComponent(place.name)
                }
                title={place.name}
                aria-label={'Open map of ' + place.name}
                target='_blank'
                rel='noreferrer'
                style={{ left: place.left, top: place.top }}
                className='absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center'
              >
                <span className='block h-4 w-4 rounded-full border-2 border-white bg-transparent shadow-md' />
              </a>
            ))}
          </div>
          <div className='mt-3 flex flex-wrap gap-3'>
            {['Chennai, India', 'Italy', 'Sri Lanka'].map(place => (
              <a
                key={place}
                className='rounded-full border border-white/40 px-4 py-3 text-sm'
                href={
                  'https://www.google.com/maps/search/?api=1&query=' +
                  encodeURIComponent(place)
                }
                target='_blank'
                rel='noreferrer'
              >
                {place}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default WorldWide
