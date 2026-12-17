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
  const [fallback, setFallback] = useState('')
  const [status, setStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle')

  async function submit (event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const phone = String(data.get('mobile') || '')
    if (phone.replace(/\D/g, '').length < 10) {
      setStatus('error')
      setFallback('')
      return
    }
    const body = [...data.entries()].map(([k, v]) => k + ': ' + v).join('\n')
    setFallback(
      'mailto:info@kardidryers.com?subject=' +
        encodeURIComponent(action) +
        '&body=' +
        encodeURIComponent(body)
    )
    const service = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const template = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const key = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    if (!service || !template || !key) {
      setStatus('error')
      return
    }
    setStatus('sending')
    try {
      await emailjs.send(
        service,
        template,
        {
          from_name: String(data.get('name') || ''),
          mobile: String(data.get('mobile') || ''),
          product: String(data.get('crop') || product || ''),
          capacity: String(data.get('capacity') || ''),
          state: String(data.get('location') || ''),
          fuel: String(data.get('fuel') || ''),
          message: `Request: ${action}. Location: ${
            data.get('location') || 'Not specified'
          }. Crop: ${data.get('crop') || product}. Capacity: ${
            data.get('capacity') || 'Not specified'
          }. Fuel: ${data.get('fuel') || 'Not specified'}`
        },
        { publicKey: key }
      )
      form.reset()
      setStatus('success')
    } catch {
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
              name='location'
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
                Unable to send online right now. Please call +91 97916 64050
                {fallback ? (
                  <>
                    {' '}
                    or{' '}
                    <a href={fallback} className='underline'>
                      open your enquiry in email
                    </a>
                  </>
                ) : null}
                .
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
