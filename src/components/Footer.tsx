import { Link } from 'react-router'
import Logo from '../assets/logo/logo.png'
import { RiFacebookFill } from 'react-icons/ri'
import { BsInstagram } from 'react-icons/bs'
import { FaXTwitter } from 'react-icons/fa6'
import Brochure from '../assets/brochure/Kardi Dryers - A4_final.pdf'
import { FaWhatsapp } from 'react-icons/fa'
import LeadQuoteForm from './LeadQuoteForm'
import { FaLinkedinIn } from 'react-icons/fa'
import { FaYoutube } from 'react-icons/fa'

const Footer = () => {
  const FooterItem = [
    { name: 'Home', link: '/' },
    { name: 'About', link: '/about' },
    {
      name: 'Products',
      link: '/products'
    },
    { name: 'Services', link: '/services' },
    { name: 'Download Brochure', link: Brochure },
    { name: 'Contact us', link: '/contact' }
  ]

  const ProductItem = [
    { name: 'Cardamom Dryers', link: '/spices' },
    { name: 'Coffee Dryers', link: '/coffee-dryers' },
    {
      name: 'Paddy Dryers',
      link: '/mobilepaddydryers'
    },
    { name: 'Sago and Starch Dryers', link: '/sagopearl' },
    { name: 'Tray Dryers', link: '/traydryers' },
    { name: 'Custom Drying Systems ', link: '/custombuilt' }
  ]

  return (
    <>
      <footer className=' md:px-10 px-5 md:py-2 py-20'>
        <section className='px-0 py-10 '>
          <div className='relative overflow-hidden rounded-[40px] bg-[#135846] px-10 md:px-15 py-10 flex flex-col md:flex-row items-center justify-between'>
            {/* Background Decorative Shapes */}
            <div className='absolute inset-0 overflow-hidden'>
              {/* Top Right Orange Shape */}
              <div className='absolute top-0 right-10 w-16 h-40 bg-[#ff5938] rotate-90 rounded-xl'></div>

              {/* Large Diagonal Line */}
              <div className='absolute bottom-30 right-62.5 w-20 h-150 bg-[#0a4a3a] rotate-45 rounded-xl'></div>

              {/* Horizontal Line */}
              <div className='absolute top-40 right-80 w-125 h-14 bg-[#0a4a3a] rounded-md'></div>

              {/* Vertical Line */}
              <div className='absolute bottom-0 right-40 w-14 h-75 bg-[#0a4a3a] rounded-md'></div>

              {/* Small Top Line */}
              <div className='absolute top-0 right-52 w-14 h-12.5 bg-[#0a4a3a] rounded-md'></div>

              {/* Right Cross Shape */}
              <div className='absolute bottom-24 right-0 w-16 h-56 bg-[#0a4a3a] rotate-45 rounded-xl'></div>
            </div>

            {/* Content */}
            <div className='flex flex-col'>
              <div className='relative z-10 max-w-3xl pb-5'>
                <p className='text-white text-4xl md:text-4xl leading-tight font-light md:mt-0 mt-5'>
                  Dry smarter.
                  <span className='text-[#ff5938]'>
                    <strong> Protect quality. </strong>
                  </span>
                  Grow with confidence.
                </p>
              </div>

              {/* Button */}
              <div className='relative z-10 w-full'>
                <LeadQuoteForm
                  compact
                  title='Talk to an Engineer'
                  action='Talk to an Engineer'
                />
              </div>
            </div>
          </div>
        </section>

        <div className='footer-top md:grid grid md:grid-cols-4 grid-cols-1'>
          <div className='w-full flex flex-col justify-start'>
            <img
              src={Logo}
              alt='Kardi brings 25 years of Indian farm experience'
              className='w-12.5 md:relative md:left-13'
            />
            <h1 className='text-white py-2 font-semibold'>
              Kardi Dryers Pvt. Ltd.
            </h1>
          </div>
          <div className=' w-full md:mt-0 mt-10'>
            <h6 className='text-[#ffffff] font-bold  mb-5 '>Quick Links</h6>

            {FooterItem.map(item => (
              <ul key={item.name} className='text-white text-base'>
                <li className='mb-1'>
                  {item.name === 'Download Brochure' ? (
                    <a
                      href={item.link}
                      download='Kardi-Dryers-Brochure.pdf'
                      className='cursor-pointer  transition-all duration-300 hover:text-[#ff5938]'
                    >
                      {item.name}
                    </a>
                  ) : (
                    <Link
                      to={item.link}
                      className='cursor-pointer  transition-all duration-300 hover:text-[#ff5938]'
                    >
                      {item.name}
                    </Link>
                  )}
                </li>
              </ul>
            ))}
          </div>
          <div className=' w-full md:mt-0 mt-10'>
            <h6 className='text-[#ffffff] font-bold  mb-5 '>Our Products</h6>
            {ProductItem.map(item => (
              <>
                <ul className='text-white text-base'>
                  <li key={item.name} className='mb-1'>
                    <Link
                      to={item.link}
                      className='cursor-pointer  transition-all duration-300 hover:text-[#ff5938]'
                    >
                      {item.name}
                    </Link>
                  </li>
                </ul>
              </>
            ))}
          </div>
          <div className=' w-full md:mt-0 mt-10'>
            <h6 className='text-[#ffffff] font-bold  mb-5 '>Contact</h6>
            <ul className='text-white text-base'>
              <li className='mb-2  text-white/80'>Registered Office</li>
              <li className='mb-2  cursor-pointer  hover:text-[#ff5938] transition-all duration-300'>
                284, Avvai Shanmugam Salai, Gopalapuram, <br /> Chennai –
                600086, INDIA
              </li>
            </ul>
            <ul className='text-white text-base'>
              <li className='mb-2  text-white/80'>Admin Office</li>
              <li className='mb-2  cursor-pointer  hover:text-[#ff5938] transition-all duration-300'>
                SP79, 1<sup>st</sup> Floor, 1<sup>st</sup> Main Road, Ambattur
                Industrial Estate, Ambattur, Chennai – 600058, INDIA
              </li>
            </ul>
            <ul className='text-white text-base'>
              <li className='mb-2  text-white/80'>Factory</li>
              <li className='mb-2  cursor-pointer  hover:text-[#ff5938] transition-all duration-300'>
                No. 16, AUETAA Industrial Estate, Morai, Veerapuram, Chennai –
                600055, INDIA
              </li>
            </ul>

            <ul className='text-white text-base md:mt-5'>
              <li className='mb-2  text-white/80'>Call</li>
              <li className='mb-2  cursor-pointer  hover:text-[#ff5938] transition-all duration-300'>
                <a href='tel:+919444925948' className='hover:underline'>
                  +91 94449 25948
                </a>
              </li>
              <li className='mb-2  cursor-pointer  hover:text-[#ff5938] transition-all duration-300'>
                <a href='tel:+919791664050' className='hover:underline'>
                  +91 97916 64050
                </a>
              </li>

              <li className='mb-2  cursor-pointer  hover:text-[#ff5938] transition-all duration-300'>
                <a href='tel:+919094013375' className='hover:underline'>
                  +91 90940 13375
                </a>
              </li>
            </ul>
            <ul className='text-white text-base md:mt-5'>
              <li className='mb-2  text-white/80'>Email</li>
              <li className='mb-2  cursor-pointer  hover:text-[#ff5938] transition-all duration-300'>
                <a href='mailto:sales@kardidryers.com'>sales@kardidryers.com</a>
              </li>
              <li className='mb-2  cursor-pointer  hover:text-[#ff5938] transition-all duration-300'>
                <a href='mailto:info@kardidryers.com'>info@kardidryers.com</a>
              </li>
            </ul>

            <ul className='text-white text-base md:mt-5'>
              <li className='mb-2  cursor-pointer  hover:text-[#ff5938] transition-all duration-300'>
                <a
                  className='block py-2 hover:underline'
                  href='https://www.kardidryers.com'
                >
                  www.kardidryers.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className='footer-bottom mt-5 border-t border-white/20 pt-6 flex flex-col md:flex-row items-center justify-between'>
          <p className=' text-gray-300'>
            © 2026 Kardi Dryers Pvt. Ltd. All rights reserved. Website by
            <a href='https://prismadverto.com/' className='hover:underline'>
              {' '}
              Prism Adverto
            </a>
          </p>

          <div className='bt-left md:mt-0 mt-5 md:mr-42 mr-0'>
            <ul className='flex items-center md:gap-6 gap-4 text-white  font-medium'>
              <li className='cursor-pointer hover:text-green-400 transition-all duration-300'>
                <RiFacebookFill /> Facebook
              </li>
              <li className='cursor-pointer hover:text-green-400 transition-all duration-300'>
                <a href='https://www.instagram.com/kardipedrottidryers/'>
                  <BsInstagram /> Instagram
                </a>
              </li>
              <li className='cursor-pointer hover:text-green-400 transition-all duration-300'>
                <a href='https://x.com/kdryers'>
                  {' '}
                  <FaXTwitter /> X{' '}
                </a>
              </li>
              <li className='cursor-pointer hover:text-green-400 transition-all duration-300'>
                <a href='https://www.linkedin.com/company/kardi-dryers-pvt-ltd/'>
                  {' '}
                  <FaLinkedinIn />
                  Linkedin
                </a>
              </li>
              <li className='cursor-pointer hover:text-green-400 transition-all duration-300'>
                <a href='https://www.youtube.com/channel/UCohAOeBcT1slBhXNjwr1Yyg'>
                  {' '}
                  <FaYoutube />
                  Youtube
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
      <div className=''>
        <a href='https://wa.me/919791664050'>
          <div className='floating-icon bg-green-500 max-w-fit md:text-3xl text-4xl p-2 rounded-sm fixed bottom-10 left-5'>
            <FaWhatsapp />
          </div>
        </a>
      </div>
    </>
  )
}

export default Footer
