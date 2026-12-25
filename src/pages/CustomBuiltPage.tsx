import Footer from '../components/Footer'
import KardiBackground from '../components/KardiBackground'
import LeadQuoteForm from '../components/LeadQuoteForm-custom'
import Navbar from '../components/Navbar'



export default function CustomBuiltPage () {
  return (
    <>
      <KardiBackground>
        <Navbar />
        <div className='min-h-screen  text-[#201F1A]'>
         

          {/* ---------------- Intro + stat strip ---------------- */}
          <section className='mx-auto max-w-4xl px-6 pt-0 md:px-0 text-center  mt-35'>
            <h1
                className='mt-3 text-4xl leading-tight text-white md:text-5xl'
                
              >
                Custom Built Dryers
              </h1>
            <p className='mt-3 mx-auto max-w-2xl  leading-relaxed text-center  md:text-2xl text-white'>
              Build around your crop tailored made to suite your need.
            </p>
            <p className='text-white/80'>Tell us about your crop, capacity and fuel you prefer based on your input we design and offer your dryers.</p>
            <section id='brief' className='md:px-6 px-0 py-14'>
              <LeadQuoteForm
                includeFuel
                includeLocation
                title='Ready to start? Share your crop, scale and fuel'
                action='Send Brief'
              />
            </section>
          </section>

          <section className='bg-white'>
            <div className='mx-auto mt-14 max-w-5xl border-y border-black/8 px-6 md:px-10 '>
              <div className='grid grid-cols-1 divide-y divide-black/8 sm:grid-cols-3 sm:divide-x sm:divide-y-0'>
                {[
                  { big: '3 inputs', small: 'Crop, scale, fuel' },
                  {
                    big: 'Written specs',
                    small: ' Written spec sheet for your project'
                  },
                  {
                    big: 'Nationwide',
                    small: ' Install and service across India'
                  }
                ].map(s => (
                  <div key={s.small} className='px-6 py-10 text-center'>
                    <p className='text-2xl md:text-3xl' >
                      {s.big}
                    </p>
                    <p className='mt-2 font-medium text-[#8C8874]'>
                      {s.small}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
        <div>
          {/* Footer */}
          <Footer />
        </div>
      </KardiBackground>
    </>
  )
}
