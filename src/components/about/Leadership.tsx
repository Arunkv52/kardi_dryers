import FounderImg from '../../assets/about/Owners/manikandan.jpg'
import BalanImg from '../../assets/about/Owners/balan.jpg'
import DilipImg from '../../assets/about/Owners/dhilipan.jpg'

const Leadership = () => {
  const Foundercard = [
    {
      Image: FounderImg,
      OwnerName: 'K M Manikandan',
      Role: 'Founder and Managing Director',
      desc: "An agriculturist and technocrat possessing expertise in Heat & Mass Transfer, Mr. Manikandan started his journey by developing the world's first small-scale dryer for high-value crops like cardamom and pepper. An alumnus of PSG College of Technology, Coimbatore, he holds a degree in Mechanical Engineering with over 4 decades of experience in technology development, global marketing & sales."
    },
    {
      Image: BalanImg,
      OwnerName: 'M S Balan',
      Role: 'Director',
      desc: 'A Mechanical Engineer and Fellow of the Institution of Engineers of India (FIE) with 5 decades of experience in marketing, sales, business strategies & development. He has held senior management roles for marketing, planning & strategizing in various MNCs across cement, power, steel, chemicals & fertiliser industries, and has been mentoring youngsters & entrepreneurs throughout his long career.'
    },
    {
      Image: DilipImg,
      OwnerName: 'P Dilipan',
      Role: 'General Manager, Marketing, Sales and Business Development',
      desc: 'A Mechanical Engineer from Government College of Technology, Coimbatore, with 28 years of experience in marketing & sales, program & product life cycle management, business development & strategies, and CRM across GE Consumer & Industrial (USA), Boston Scientific (USA), KLA-Tencor (USA), HCL Technologies & Americas.'
    }
  ]

  return (
    <section className='py-10 md:py-20'>
      <div className='mx-auto max-w-7xl px-5 md:px-10'>
        {/* Section header */}
        <div className='py-6 md:py-10 mb-4 md:text-center text-left'>
          <h4 className='text-3xl sm:text-4xl font-semibold'>
            Leadership · Meet the team
          </h4>
         
        </div>

        {/* Cards */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-8 lg:gap-12'>
          {Foundercard.map((item, index) => (
            <div
              key={index}
              className='flex flex-col items-center text-center'
            >
              {/* Circular photo */}
              <div
                style={{ borderColor: '#A6824F' }}
                className='w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 shrink-0 rounded-full overflow-hidden border-2 p-1'
              >
                <img
                  src={item.Image}
                  alt={item.OwnerName}
                  className='w-full h-full rounded-full object-cover object-top'
                />
              </div>

              {/* Name + role */}
              <h3
                style={{ fontFamily: 'var(--font-serif, Georgia, serif)' }}
                className='mt-5 text-xl sm:text-2xl font-normal'
              >
                {item.OwnerName}
              </h3>
              <p className='mt-1 text-white/80 text-[11px] uppercase tracking-[0.12em] max-w-xs'>
                {item.Role}
              </p>

              <div
                style={{ backgroundColor: '#A6824F' }}
                className='w-8 h-px my-4'
              />

              {/* Description */}
              <p className='text-sm leading-relaxed text-white max-w-md'>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Leadership