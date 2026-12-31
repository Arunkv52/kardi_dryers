import Logo from '../assets/logo/logo.png'
import { BsInstagram } from 'react-icons/bs'
import { FaXTwitter } from 'react-icons/fa6'
import {
  FaWhatsapp,
  FaLinkedinIn,
  FaYoutube
} from 'react-icons/fa'
import LeadQuoteForm from './LeadQuoteForm'

/* ---------- Phone Numbers ---------- */

const phoneNumbers = [
  '+91 94449 25948',
  '+91 97916 64050',
  '+91 90940 13375'
]

/* ---------- Email Addresses ---------- */

const emails = [
  'sales@kardidryers.com',
  'info@kardidryers.com'
]

/* ---------- Office Addresses ---------- */

const addresses = [
  {
    title: 'Registered Office',
    address:
      '284, Avvai Shanmugam Salai, Gopalapuram, Chennai – 600086, INDIA'
  },
  {
    title: 'Admin Office',
    address:
      'SP79, 1st Floor, 1st Main Road, Ambattur Industrial Estate, Ambattur, Chennai – 600058, INDIA'
  },
  {
    title: 'Factory',
    address:
      'No. 16, AUETAA Industrial Estate, Morai, Veerapuram, Chennai – 600055, INDIA'
  }
]

/* ---------- Social Media Links ---------- */

const socialLinks = [
  {
    name: 'Instagram',
    icon: BsInstagram,
    link: 'https://www.instagram.com/kardipedrottidryers/'
  },
  {
    name: 'X',
    icon: FaXTwitter,
    link: 'https://x.com/kdryers'
  },
  {
    name: 'LinkedIn',
    icon: FaLinkedinIn,
    link: 'https://www.linkedin.com/company/kardi-dryers-pvt-ltd/'
  },
  {
    name: 'YouTube',
    icon: FaYoutube,
    link: 'https://www.youtube.com/channel/UCohAOeBcT1slBhXNjwr1Yyg'
  }
]

/* ---------- Shared Classes ---------- */

const headingCls =
  'mb-5 text-lg font-semibold text-white'

const linkCls =
  'text-base text-white transition-colors duration-300 hover:text-[#ff5938]'

/* ---------- Footer Component ---------- */

const Footer = () => {
  return (
    <>
      <footer className='px-5 py-10 text-white md:px-10 md:py-5'>

        {/* Enquiry Section */}

        <section className='py-10'>
          <div className='relative overflow-hidden rounded-[40px] bg-[#135846] px-6 py-10 md:px-15'>

            {/* Background Decorative Shapes */}

            <div
              className='pointer-events-none absolute inset-0 overflow-hidden'
              aria-hidden='true'
            >
              <div className='absolute right-10 top-0 h-40 w-16 rotate-90 rounded-xl bg-[#ff5938]' />

              <div className='absolute bottom-30 right-62.5 h-150 w-20 rotate-45 rounded-xl bg-[#0a4a3a]' />

              <div className='absolute right-80 top-40 h-14 w-125 rounded-md bg-[#0a4a3a]' />

              <div className='absolute bottom-0 right-40 h-75 w-14 rounded-md bg-[#0a4a3a]' />

              <div className='absolute right-52 top-0 h-12.5 w-14 rounded-md bg-[#0a4a3a]' />

              <div className='absolute bottom-24 right-0 h-56 w-16 rotate-45 rounded-xl bg-[#0a4a3a]' />
            </div>

            {/* Enquiry Content */}

            <div className='relative z-10'>
              <p className='mb-6 max-w-3xl text-3xl font-light leading-tight text-white md:text-4xl'>
                Dry smarter.
                <span className='font-bold text-[#ff5938]'>
                  {' '}Protect quality.{' '}
                </span>
                Grow with confidence.
              </p>

              <LeadQuoteForm
                compact
                title='Talk to an Engineer'
                action='Talk to an Engineer'
              />
            </div>

          </div>
        </section>

        {/* Footer Main Content */}

        <div className='footer-top grid grid-cols-1 gap-10 py-8 sm:grid-cols-2 lg:grid-cols-[1fr_1.6fr_1fr_1.2fr]'>

          {/* Column 1 - Company Information */}

          <div className='flex min-w-0 flex-col items-start'>
            <img
              src={Logo}
              alt='Kardi Dryers Pvt. Ltd.'
              className='w-16 object-contain md:relative md:left-10'
              loading='lazy'
            />

            <p className='mt-4 text-base font-semibold'>
              Kardi Dryers Pvt. Ltd.
            </p>

            <a
              href='https://www.kardidryers.com'
              className={`${linkCls} mt-3 wrap-break-word`}
            >
              www.kardidryers.com
            </a>
          </div>

          {/* Column 2 - Office Addresses */}

          <div className='min-w-0'>
            <h3 className={headingCls}>
              Our Locations
            </h3>

            <div className='space-y-5'>
              {addresses.map(item => (
                <div key={item.title}>
                  <h4 className='mb-2 text-base font-medium text-white'>
                    {item.title}
                  </h4>

                  <address className='text-base not-italic leading-relaxed text-white/80'>
                    {item.address}
                  </address>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3 - Phone Numbers */}

          <div className='min-w-0'>
            <h3 className={headingCls}>
              Call Us
            </h3>

            <ul className='space-y-3'>
              {phoneNumbers.map(phone => (
                <li key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s/g, '')}`}
                    className={linkCls}
                  >
                    {phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Email and Social Media */}

          <div className='min-w-0'>

            {/* Email Addresses */}

            <h3 className={headingCls}>
              Email Us
            </h3>

            <ul className='space-y-3'>
              {emails.map(email => (
                <li key={email}>
                  <a
                    href={`mailto:${email}`}
                    className={`${linkCls} wrap-break-word`}
                  >
                    {email}
                  </a>
                </li>
              ))}
            </ul>

            {/* Social Media */}

            <div className='mt-8'>
              <h3 className={headingCls}>
                Follow Us
              </h3>

              <div className='flex flex-wrap items-center gap-3'>
                {socialLinks.map(
                  ({ name, icon: Icon, link }) => (
                    <a
                      key={name}
                      href={link}
                      target='_blank'
                      rel='noopener noreferrer'
                      aria-label={name}
                      title={name}
                      className='flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-lg text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#ff5938] hover:bg-[#ff5938]'
                    >
                      <Icon aria-hidden='true' />
                    </a>
                  )
                )}
              </div>
            </div>

          </div>

        </div>

        {/* Footer Copyright - Center Aligned */}

        <div className='footer-bottom mt-5 border-t border-white/20 py-6 text-center'>

          <p className='text-sm leading-relaxed text-gray-300 md:text-base'>
            © {new Date().getFullYear()} Kardi Dryers Pvt. Ltd.
            All rights reserved.
            {' '}Website by{' '}

            <a
              href='https://prismadverto.com/'
              target='_blank'
              rel='noopener noreferrer'
              className='font-medium transition-colors duration-300 hover:text-[#ff5938] hover:underline'
            >
              Prism Adverto
            </a>
          </p>

        </div>

      </footer>

      {/* Floating WhatsApp Button */}

      <a
        href='https://wa.me/919791664050'
        target='_blank'
        rel='noopener noreferrer'
        aria-label='Chat with Kardi Dryers on WhatsApp'
        className='floating-icon fixed bottom-10 left-5 z-50 flex h-12 w-12 items-center justify-center rounded-md bg-[#25D366] text-3xl text-white shadow-lg transition-transform duration-300 hover:scale-110'
      >
        <FaWhatsapp aria-hidden='true' />
      </a>
    </>
  )
}

export default Footer