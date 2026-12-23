import VisionImg from '../../assets/about/landscape-img.webp'

const Vision = () => {
  return (
    <>
      <div className='md:px-10 px-5'>
        <div className='bg-[#f4f1ea] md:flex justify-start items-center gap-3 '>
          <div className='md:w-1/2 w-full'>
            <img src={VisionImg} alt='Kardi brings 25 years of Indian farm experience' className='h-150 w-full object-cover' />
          </div>
          <div className='md:w-1/2 w-full md:px-20 px-5 md:py-0 py-10'>
            <div className='text-black'>
              <p className='text-sm md:py-5 py-0 font-semibold text-black/50 '>
                Our Expertise
              </p>
              <h4 className='md:text-5xl text-3xl py-5 text-[#52813b] '>
                Over Two decades of drying innovation
              </h4>
              <p className='py-5 text-base leading-6 font-inter text-justify'>
                From pioneering cardamom dryers to large grain and sago systems,
                we engineer dryers that improve quality, save energy and reduce
                post-harvest loss.
              </p>
              <p className='text-justify'>
                4,000+ installations, from 50 kg/hr units to 170 tonnes/day
                systems, in India, Sri Lanka, Africa, the Middle East and
                beyond.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Vision
