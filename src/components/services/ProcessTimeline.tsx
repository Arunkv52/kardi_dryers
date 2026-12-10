import { motion } from 'framer-motion'

const steps = [
  {
    title: 'Enquiry and Site Assessment',
    desc: 'Share your crop, volume and location with us. Our engineers will typically visit your site to understand your process and operating conditions before any design work begins.'
  },
  {
    title: 'Design and Proposal',
    desc: 'We engineer the dryer around your crop, throughput and available fuel, then provide a detailed written proposal covering capacity, drying time and investment.'
  },
  {
    title: 'Manufacturing',
    desc: 'Your dryer is fabricated at our Chennai facility to the agreed specification, with quality checks at each stage of production.'
  },
  {
    title: 'Installation and Commissioning',
    desc: 'Our technicians install the dryer at your site and commission it with a supervised trial batch before formal handover.'
  },
  {
    title: 'Operator Training',
    desc: 'Your team is trained on the installed machine using your own crop, so they are confident in operation, safety and routine upkeep from day one.'
  },
  {
    title: 'After-Sales Support',
    desc: 'We provide genuine spares, scheduled maintenance visits and Annual Maintenance Contracts (AMC) to keep your dryer performing reliably for years.'
  }
]

const ProcessTimeline = () => {
  return (
    <section className='px-6 py-24 md:px-10'>
      <div className=''>
        <p className='mb-4 text-xs font-medium uppercase tracking-[0.18em] text-white/70'>
          How It Works
        </p>

        <h2 className='mb-16  font-serif text-4xl leading-tight text-white md:text-5xl'>
          
          From enquiry to your first dried batch
        </h2>

        {/* Scroll horizontally on smaller screens */}
        <div className='overflow-x-auto pb-5'>
          <div className='relative lg:min-w-0'>
            {/* Connecting line through the center of the markers */}
            <div className='absolute left-0 right-0 top-5.5 h-px bg-white/15' />

            <div className='grid grid-cols-6 gap-4'>
              {steps.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className='relative z-10'
                >
                  <div className='mb-6 flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-forest'>
                    <span className='font-serif text-sm text-white'>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className='mb-2 pr-3 font-serif text-lg text-white'>
                    {step.title}
                  </h3>

                  <p className='pr-4 text-sm leading-6 text-white'>
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProcessTimeline
