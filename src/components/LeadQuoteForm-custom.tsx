import { useState, useId, type FormEvent } from 'react'
import emailjs from '@emailjs/browser'

type Props = {
  product?: string
  compact?: boolean
  includeFuel?: boolean
  action?: string
  title?: string
  includeLocation?: boolean
}

export default function LeadQuoteForm ({
  product = '',
  compact = false,
  includeFuel = false,
  action = 'Get a Quote',
  title = 'Talk to an Engineer',
  includeLocation = false
}: Props) {
  const id = useId()
  const [status, setStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle')

  async function submit (event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    const data = new FormData(form)

    const service = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const template = import.meta.env.VITE_EMAILJS_TEMPLATE_ID1
    const key = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!service || !template || !key) {
      console.error('EmailJS configuration is missing')
      setStatus('error')
      return
    }

    const name = String(data.get('name') || '').trim()
    const mobile = String(data.get('mobile') || '').trim()
    const crop = String(data.get('crop') || product || '').trim()
    const capacity = String(data.get('capacity') || '').trim()
    const fuel = String(data.get('fuel') || '').trim()

    const templateParams = {
      name: name,
      from_name: name,
      mobile: mobile,
      email: String(data.get('email') || 'Not provided'),
      product: crop,
      capacity: capacity,
      fuel: fuel || 'Not specified',
      state: String(data.get('state') || 'Not provided'),

      time: new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata'
      }),

      message: `The customer has requested a quotation for ${crop}.`
    }

    setStatus('sending')

    try {
      await emailjs.send(service, template, templateParams, {
        publicKey: key
      })

      form.reset()
      setStatus('success')
    } catch (error) {
      console.error('EmailJS submission failed:', error)
      setStatus('error')
    }
  }
  const field =
    'min-w-0 w-full rounded-sm border border-white/25 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/55 outline-none focus:border-[#ff5938] focus:ring-1 focus:ring-[#ff5938]'
  return (
    <section
      className={compact ? 'w-full' : 'mx-auto w-full max-w-5xl'}
      aria-labelledby={id}
    >
      <div
        className={
          compact
            ? ''
            : 'rounded-2xl border border-white/15 bg-[#135846] p-6 sm:p-8 text-left'
        }
      >
        <h2 id={id} className='text-2xl font-medium text-white sm:text-3xl'>
          {title}
        </h2>
        <p className='mt-2 text-sm text-white/70'>
          Share a few details and our team will get in touch.
        </p>
        <form
          onSubmit={submit}
          className='mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4'
        >
          <label className='sr-only' htmlFor={id + '-name'}>
            Name
          </label>
          <input
            id={id + '-name'}
            name='name'
            className={field}
            placeholder='Your name'
            autoComplete='name'
            required
            minLength={2}
          />
          <label className='sr-only' htmlFor={id + '-mobile'}>
            Phone
          </label>
          <input
            id={id + '-mobile'}
            name='mobile'
            className={field}
            placeholder='Phone number'
            type='tel'
            inputMode='tel'
            pattern={'[+0-9\\s]{10,16}'}
            autoComplete='tel'
            required
            minLength={10}
            maxLength={16}
          />
          <label className='sr-only' htmlFor={id + '-crop'}>
            Crop
          </label>
          <input
            id={id + '-crop'}
            name='crop'
            className={field}
            placeholder={product || 'Crop'}
            defaultValue={product}
            required
          />
          <label className='sr-only' htmlFor={id + '-capacity'}>
            Capacity
          </label>
          <input
            id={id + '-capacity'}
            name='capacity'
            className={field}
            placeholder='Required capacity'
            required
          />
          {includeLocation && (
            <input
              aria-label='Location'
              name='state'
              className={field}
              placeholder='Farm / estate location'
              required
            />
          )}
          {includeFuel && (
            <>
              <label className='sr-only' htmlFor={id + '-fuel'}>
                Fuel
              </label>
              <input
                id={id + '-fuel'}
                name='fuel'
                className={field}
                placeholder='Available fuel'
                required
              />
            </>
          )}
          <div className='sm:col-span-2 lg:col-span-4 flex flex-wrap items-center gap-4'>
            <button
              type='submit'
              disabled={status === 'sending'}
              className='rounded-sm bg-[#ff5938] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#e54d2c] disabled:opacity-60'
            >
              {status === 'sending' ? 'Sending…' : action}
            </button>
            {status === 'success' && (
              <p role='status' className='text-sm text-green-300'>
                Thank you. Your enquiry has been sent.
              </p>
            )}
            {status === 'error' && (
              <p role='alert' className='text-sm text-red-300'>
                Unable to send online right now. Please call +91 97916 64050.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
