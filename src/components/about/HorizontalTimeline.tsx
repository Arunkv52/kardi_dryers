import Image1 from '../../assets/about/image-screeen.webp'

export default function VerticalTimeline () {
  const principles = [
    {
      title: 'Enhanced Functionality',
      description:
        'Designing versatile drying solutions to meet diverse crop requirements.'
    },
    {
      title: 'Operational Reliability',
      description:
        'Ensuring consistent performance and dependable operation under demanding conditions.'
    },
    {
      title: 'Extended Service Life',
      description:
        'Building durable equipment that delivers long-term value to customers.'
    }
  ]

  const capabilities = [
    'Product Design & Engineering',
    'Precision Manufacturing',
    'Product Testing & Validation',
    'Quality Assurance',
    'Research & Development',
    'After-Sales Service & Technical Support'
  ]

  return (
    <section
      className='relative px-6 py-16 text-white md:px-10 md:py-28'
      aria-labelledby='about-kardi-title'
    >
      <div className='mx-auto max-w-7xl'>

        {/* Section Heading */}
        <div className='mb-12 text-center md:mb-16'>
          <h2
            id='about-kardi-title'
            className='text-2xl font-medium'
          >
            About Kardi Dryers
          </h2>

          <div className='mx-auto mt-4 h-px w-12 bg-white' />
        </div>

        <div className='space-y-5 md:space-y-5'>

          {/* Introduction */}
          <article className='space-y-3'>
            <h3 className='text-2xl font-medium leading-snug'>
              Engineering Excellence. Agricultural
              Understanding. Drying Innovation.
            </h3>

            <p className='text-base'>
              Since 2001, Kardi Dryers has been at the
              forefront of post-harvest drying technology,
              developing innovative drying solutions that
              help preserve the quality, value and potential
              of agricultural produce.
            </p>

            <p className='text-base'>
              Founded by a team of technocrats with strong
              engineering backgrounds and over five decades
              of combined industry experience, Kardi Dryers
              brings together two essential strengths:
              advanced technical expertise and first-hand
              agricultural knowledge.
            </p>

            <p className='text-base'>
              As agriculturists themselves, our founders
              understand the practical challenges of
              cultivation, harvesting, post-harvest handling
              and crop preservation. This unique combination
              of engineering excellence and agricultural
              experience has been the foundation for
              developing next-generation drying solutions
              for a wide range of agricultural crops.
            </p>
          </article>

          {/* Specialised Crop Drying */}
          <article className='space-y-3 border-t border-[#D8D2C2]/40 pt-10 md:pt-12'>
            <h3 className='text-2xl font-medium leading-snug'>
              Pioneers in Specialised Crop Drying
            </h3>

            <p className='text-base'>
              Innovation has always been at the heart of
              Kardi Dryers.
            </p>

            <p className='text-base'>
              Kardi pioneered the development of the
              commercial cardamom dryer, introducing a
              specialised drying solution for one of India's
              most valuable high-value cash crops. This
              breakthrough helped address the need for
              controlled, uniform and efficient drying,
              setting new benchmarks in specialised
              agricultural crop drying.
            </p>

            <p className='text-base'>
              Our pioneering journey also includes the
              development of commercial small-scale dryers
              for high-value agricultural crops, bringing
              modern drying technology within reach of
              farmers and agricultural enterprises.
            </p>

            <p className='text-base'>
              Today, our expertise extends across 35
              different agricultural products, with over
              3,000 dryers supplied worldwide.
            </p>
          </article>

          {/* Market Leadership */}
          <article className='space-y-3 border-t border-[#D8D2C2]/40 pt-10 md:pt-12'>
            <h3 className='text-2xl font-medium leading-snug'>
              Market Leadership Built on Customer Trust
            </h3>

            <p className='text-base'>
              Our journey in the Sago processing industry
              is a testament to the confidence our customers
              place in our technology, product quality and
              service.
            </p>

            <p className='text-base'>
              With over 85% market share in the Sago dryer
              industry, Kardi Dryers has established a strong
              leadership position in this specialised segment.
            </p>

            <p className='text-base'>
              This remarkable market presence is more than
              a business achievement. It reflects years of
              customer relationships, consistent product
              performance, dependable operation and the
              trust earned through our commitment to quality.
            </p>

            <p className='text-base'>
              Our customers' continued preference for Kardi
              Dryers reinforces our belief that quality,
              reliability and customer satisfaction are the
              foundations of lasting market leadership.
            </p>
          </article>

          {/* Research and Development */}
          <article className='space-y-3 border-t border-[#D8D2C2]/40 pt-10 md:pt-12'>
            <h3 className='text-2xl font-medium leading-snug'>
              Driven by Research &amp; Development
            </h3>

            <p className='text-base'>
              At Kardi Dryers, innovation is a continuous
              process.
            </p>

            <p className='text-base'>
              The rapid evolution of technology and the
              growing demand for greater drying efficiency
              have strengthened our commitment to continuous
              Research &amp; Development. Our dedicated
              R&amp;D initiatives focus on introducing
              improved dryer models and advanced solutions
              year after year.
            </p>

            <p className='text-base'>
              Every development is guided by three
              fundamental principles:
            </p>

            {/* Development Principles */}
            <div className='grid grid-cols-1 gap-6 py-3 md:grid-cols-3'>
              {principles.map(item => (
                <div
                  key={item.title}
                  className='border-l-2 border-[#A6824F] pl-5'
                >
                  <h4 className='mb-3 text-base font-semibold'>
                    {item.title}
                  </h4>

                  <p className='text-base'>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <p className='text-base'>
              Through continuous product development and
              technological advancement, we strive to
              redefine standards in agricultural drying.
            </p>
          </article>

          {/* Manufacturing Excellence */}
          <article className='space-y-3 border-t border-[#D8D2C2]/40 pt-10 md:pt-12'>
            <h3 className='text-2xl font-medium leading-snug'>
              Manufacturing Excellence. Quality Without
              Compromise.
            </h3>

            <p className='text-base'>
              Our manufacturing facility is equipped with
              modern machinery and supported by a highly
              skilled team of technical professionals.
            </p>

            <p className='text-base'>
              From initial design and engineering to
              manufacturing, testing and final quality
              assurance, every stage follows a systematic
              approach to ensure product performance and
              reliability.
            </p>

            <p className='text-base'>
              Our integrated capabilities encompass:
            </p>

            {/* Manufacturing Capabilities */}
            <ul className='grid grid-cols-1 gap-x-10 gap-y-4 py-3 sm:grid-cols-2'>
              {capabilities.map(item => (
                <li
                  key={item}
                  className='flex items-start gap-3 text-base leading-relaxed'
                >
                  <span
                    aria-hidden='true'
                    className='mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A6824F]'
                  />

                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className='text-base'>
              This strong manufacturing and technical
              foundation enables us to deliver products
              that combine engineering precision,
              operational efficiency and dependable
              performance.
            </p>
          </article>

          {/* Our Commitment */}
          <article className='space-y-3 border-t border-[#D8D2C2]/40 pt-10 md:pt-12'>
            <h3 className='text-2xl font-medium leading-snug'>
              Our Commitment
            </h3>

            <p className='text-base'>
              At Kardi Dryers, we believe that effective
              post-harvest management is essential to
              protecting agricultural produce and improving
              its value.
            </p>

            <p className='text-base'>
              We remain committed to developing innovative
              drying technologies that address real-world
              agricultural challenges, support farmers and
              agri-businesses, and contribute to a more
              efficient and sustainable agricultural ecosystem.
            </p>

            <img src={Image1} alt="" />
          </article>

          {/* Closing Brand Statement */}
          <div className='border-y border-[#D8D2C2]/40 py-8 text-center md:py-10'>
            <p className='text-2xl font-medium leading-relaxed'>
              Kardi Dryers – Engineering Better Drying
              Solutions Since 2001.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}