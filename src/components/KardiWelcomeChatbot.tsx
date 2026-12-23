import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import emailjs from '@emailjs/browser'
import {
  Bot,
  X,
  Send,
  RotateCcw,
  ArrowUpRight,
  ArrowLeft,
  Phone,
  Download,
  MessageCircle,
  LoaderCircle
} from 'lucide-react'

type ProductKey =
  | 'grain'
  | 'coffee'
  | 'spices'
  | 'sago'
  | 'flash'
  | 'tray'
  | 'custom'
  | 'maizeSeed'
  | 'groundnut'
  | 'basic15'
  | 'basic25'
  | 'basic35'
type Product = {
  name: string
  crop: string
  route: string
  detail: string
  match: RegExp
}

const PRODUCTS: Record<ProductKey, Product> = {
  basic15: {
    name: 'Basic 15',
    crop: 'Paddy / maize',
    route: '/basic15',
    detail:
      'Basic 15 is a compact mobile dryer. The published batch sizes are 1 tonne of paddy and 1.25 tonnes of maize, with diesel fuel.',
    match: /\bbasic[\s-]*15\b/i
  },
  basic25: {
    name: 'Basic 25',
    crop: 'Paddy / maize',
    route: '/basic25',
    detail:
      'Basic 25 is a mobile dryer for higher batch capacity. The published batch sizes are 2 tonnes of paddy and 2.5 tonnes of maize, with diesel fuel.',
    match: /\bbasic[\s-]*25\b/i
  },
  basic35: {
    name: 'Basic 35',
    crop: 'Paddy / maize',
    route: '/basic35',
    detail:
      'Basic 35 is a mobile dryer for larger operations. The published batch sizes are 3 tonnes of paddy and 3.5 tonnes of maize, with diesel fuel.',
    match: /\bbasic[\s-]*35\b/i
  },
  maizeSeed: {
    name: 'Maize Seed Dryer',
    crop: 'Maize seed',
    route: '/products',
    detail:
      'Our flat-bed maize seed dryer is designed to protect seed germination. The catalogue lists a 3-tonne batch with wood or biomass fuel.',
    match: /\b(maize|corn)\s+seed\b/i
  },
  groundnut: {
    name: 'Groundnut Dryer',
    crop: 'Groundnut',
    route: '/products',
    detail:
      'Our product catalogue includes a recirculating groundnut dryer rated at 7.5 t/hr, with a firewood gasifier. Confirm the configuration with our engineers.',
    match: /\b(groundnuts?|peanuts?)\b/i
  },
  grain: {
    name: 'Mobile Paddy & Grain Dryers',
    crop: 'Paddy / grain',
    route: '/mobilepaddydryers',
    detail:
      'The Kardi-Pedrotti Basic Range includes mobile dryers for paddy and maize. Explore the Basic 15, Basic 25 and Basic 35 models to compare their published batch capacities.',
    match:
      /\b(paddy|rice|grains?|maize|corn|wheat|soybeans?|millets?|pulses?|oilseeds?|sunflower|mobile)\b/i
  },
  coffee: {
    name: 'Coffee Dryers',
    crop: 'Coffee',
    route: '/coffee-dryers',
    detail:
      'Kardi offers flat-bed coffee dryers for coffee cherry and parchment. The product catalogue lists 2–4 tonnes of parchment capacity and wood chips or biomass pellets as fuel options.',
    match: /\b(coffee|parchment)\b/i
  },
  spices: {
    name: 'Spice Dryers',
    crop: 'Spices',
    route: '/spices',
    detail:
      'Our range includes flat-bed dryers for cardamom, pepper, chilli and other spices. Capacity, drying time and fuel depend on the crop and configuration.',
    match:
      /\b(spices?|cardamom|cardomom|pepper|chill?i(?:es)?|ginger|turmeric)\b/i
  },
  flash: {
    name: 'Starch & Flash Dryers',
    crop: 'Starch / maize flour',
    route: '/sagoflash',
    detail:
      'Flash dryers are designed for starch and maize flour. The product catalogue lists 1,000–1,500 kg/hr and multiple heat-source options; our engineers can confirm the right configuration.',
    match: /\b(starch|flash|maize flour|corn flour)\b/i
  },
  sago: {
    name: 'Sago Pearl Dryers',
    crop: 'Sago',
    route: '/sagopearl',
    detail:
      'Our conveyor-bed sago dryer range supports continuous processing. The catalogue lists 500 kg to 1.8 tonnes/hr, using wood or biomass fuel; confirm the exact configuration with our team.',
    match: /\b(sago|sabudana|tapioca|pearl)\b/i
  },
  tray: {
    name: 'Tray Dryers',
    crop: 'Herbs / vegetables',
    route: '/traydryers',
    detail:
      'Tray dryers are designed for herbs, leaves, fruits and vegetables, with catalogue capacities of 50–300 kg. Drying conditions are tailored to the product.',
    match: /\b(tray|herbs?|leaves|leaf|fruits?|vegetables?)\b/i
  },
  custom: {
    name: 'Custom-Built Dryers',
    crop: 'Custom drying requirement',
    route: '/custombuilt',
    detail:
      'We design drying systems around the crop, capacity, location, climate and available fuel. Share your requirements with our engineering team for a suitable configuration.',
    match: /\b(custom|bespoke|industrial|other crop)\b/i
  }
}
const PRODUCT_ORDER: ProductKey[] = [
  'basic15',
  'basic25',
  'basic35',
  'maizeSeed',
  'flash',
  'groundnut',
  'coffee',
  'spices',
  'sago',
  'tray',
  'grain',
  'custom'
]

type Action = {
  label: string
  kind:
    | 'menu'
    | 'products'
    | 'product'
    | 'quote'
    | 'brochure'
    | 'services'
    | 'contact'
    | 'link'
    | 'download'
  product?: ProductKey
  to?: string
}
type Message = {
  id: number
  role: 'bot' | 'visitor'
  text: string
  actions?: Action[]
}
type Reply = {
  text: string
  actions?: Action[]
  product?: ProductKey
  quote?: boolean
}
type Lead = {
  name: string
  mobile: string
  email: string
  crop: string
  capacity: string
  state: string
  fuel: string
  consent: boolean
}

const HOME: Action[] = [
  { label: 'Explore dryers', kind: 'products' },
  { label: 'Get a quote', kind: 'quote' },
  { label: 'Download brochure', kind: 'brochure' },
  { label: 'Installation & service', kind: 'services' },
  { label: 'Contact sales', kind: 'contact' }
]
const MENU: Action = { label: 'Main menu', kind: 'menu' }
const PRODUCT_CHOICES: Action[] = (
  [
    'grain',
    'coffee',
    'spices',
    'sago',
    'flash',
    'tray',
    'groundnut',
    'maizeSeed',
    'custom'
  ] as ProductKey[]
).map(product => ({ label: PRODUCTS[product].name, kind: 'product', product }))
const WELCOME =
  'Hi! 👋 Welcome to Kardi Dryers.\n\nI’m your automated product and sales assistant. How can we help you today?'
const PHONE = '+919791664050'
const WHATSAPP = 'https://wa.me/919791664050'

function emptyLead (crop = ''): Lead {
  return {
    name: '',
    mobile: '',
    email: '',
    crop,
    capacity: '',
    state: '',
    fuel: '',
    consent: false
  }
}

const productReply = (key: ProductKey): Reply => ({
  text:
    PRODUCTS[key].detail +
    '\n\nActual output and configuration depend on the crop and operating conditions. Our engineers can confirm the right model.',
  product: key,
  actions: [
    { label: 'View product details', kind: 'link', to: PRODUCTS[key].route },
    ...(key === 'grain'
      ? (['basic15', 'basic25', 'basic35'] as ProductKey[]).map(product => ({
          label: PRODUCTS[product].name,
          kind: 'product' as const,
          product
        }))
      : []),
    { label: 'Request a quote', kind: 'quote', product: key },
    { label: 'Explore other dryers', kind: 'products' }
  ]
})

const QUOTE_REPLY =
  'To prepare a suitable quotation, our team needs a few details about your crop and drying requirements. Please complete the form below.'
const serviceReply: Reply = {
  text: 'Kardi Dryers supports site assessment, custom design, manufacturing, installation, calibration, operator training, maintenance and spares. For an existing dryer, share your model and service requirement with our team.',
  actions: [
    { label: 'Explore services', kind: 'link', to: '/services' },
    { label: 'Contact our team', kind: 'contact' },
    MENU
  ]
}
const contactReply: Reply = {
  text: 'Our sales team can help you with dryer selection, pricing and installation.\n\nPhone: +91 97916 64050\nEmail: sales@kardidryers.com\nLocation: Chennai, India.',
  actions: [
    { label: 'Contact page', kind: 'link', to: '/contact' },
    { label: 'WhatsApp sales', kind: 'link', to: WHATSAPP },
    { label: 'Call sales', kind: 'link', to: 'tel:' + PHONE },
    MENU
  ]
}
const brochureReply: Reply = {
  text: 'Explore our product literature or contact the sales team for a copy of the brochure.',
  actions: [
    { label: 'Download PDF brochure', kind: 'download' },
    { label: 'View all dryers', kind: 'link', to: '/products' },
    MENU
  ]
}
const productMenu: Reply = {
  text: 'What do you need to dry? Choose a crop or dryer type:',
  actions: [...PRODUCT_CHOICES, MENU]
}

function getReply (text: string, current?: ProductKey): Reply {
  const query = text.toLowerCase().trim()
  const matched = PRODUCT_ORDER.find(key => PRODUCTS[key].match.test(query))
  const selected = matched ?? current
  if (
    /\b(quote|quotation|price|pricing|cost|how much|rate|budget|purchase|buy|estimate|enquiry|inquiry)\b/.test(
      query
    )
  ) {
    return { text: QUOTE_REPLY, quote: true, product: selected }
  }
  if (/\b(brochure|catalogue|catalog|pdf|download)\b/.test(query))
    return brochureReply
  if (
    /\b(contact|phone|email|whatsapp|human|representative|sales|address|office|location|call|dealer)\b/.test(
      query
    )
  )
    return contactReply
  if (
    /\b(service|maintenance|repair|installation|install|spare|parts|training|amc|support|warranty)\b/.test(
      query
    )
  )
    return serviceReply
  if (matched) return productReply(matched)
  if (
    /\b(capacity|batch|fuel|diesel|wood|biomass|drying time|how long|specifications?|dimensions)\b/.test(
      query
    )
  ) {
    return selected
      ? productReply(selected)
      : {
          text: 'Capacity, drying time and fuel vary by dryer and crop. Which crop are you planning to dry?',
          actions: PRODUCT_CHOICES
        }
  }
  if (
    /\b(products?|dryers?|crops?|models?|menu|options?|start|help)\b/.test(
      query
    )
  )
    return productMenu
  if (/\b(about|company|manufacturer|experience|history)\b/.test(query))
    return {
      text: 'Kardi Dryers has been engineering agricultural drying solutions since 2001, with installations in India and overseas. Learn about our company and its engineering partnership.',
      actions: [{ label: 'About Kardi', kind: 'link', to: '/about' }, MENU]
    }
  if (/\b(hello|hi|hey|good morning|good evening|vanakkam)\b/.test(query))
    return { text: WELCOME, actions: HOME }
  if (/\b(thank you|thanks)\b/.test(query))
    return {
      text: 'You’re welcome! Let me know if you need more information or a quotation.',
      actions: HOME
    }
  return {
    text: 'I’m a rule-based product assistant, so I may not understand every question. Try a crop name, “price”, “brochure” or “service”, or contact our sales team for a specific question.',
    actions: HOME
  }
}

const fieldClass =
  'min-w-0 w-full rounded-lg border border-[#dce6de] bg-white px-3 py-2.5 text-base sm:text-sm text-[#19352b] outline-none placeholder:text-[#819187] focus:border-[#135846] focus:ring-2 focus:ring-[#135846]/20'
const actionClass =
  'inline-flex min-h-10 items-center justify-between gap-2 rounded-lg border border-[#d9e7dd] bg-white px-3 py-2 text-left text-[12px] font-semibold text-[#135846] transition-colors hover:border-[#135846] hover:bg-[#eef6ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135846]'

type KardiWelcomeChatbotProps = {
  logoUrl?: string
  brochureUrl?: string
  /** Show a small welcome invitation without automatically opening the chat. */
  showGreetingPreview?: boolean
  greetingDelayMs?: number
}

const GREETING_KEY = 'kardi-welcome-chat-v2-shown'

function greetingAlreadyShown () {
  try {
    return sessionStorage.getItem(GREETING_KEY) === '1'
  } catch {
    return false
  }
}
function markGreetingShown () {
  try {
    sessionStorage.setItem(GREETING_KEY, '1')
  } catch {
    /* Storage can be blocked. */
  }
}

export default function KardiWelcomeChatbot ({
  logoUrl,
  brochureUrl,
  showGreetingPreview = true,
  greetingDelayMs = 4000
}: KardiWelcomeChatbotProps = {}) {
  const chatId = useId()
  const [open, setOpen] = useState(false)
  const [greetingPreview, setGreetingPreview] = useState(false)
  const previewHandled = useRef(false)
  const [whatsappDraft, setWhatsappDraft] = useState('')
  const hasEmail = Boolean(
    import.meta.env.VITE_EMAILJS_SERVICE_ID &&
      (import.meta.env.VITE_EMAILJS_TEMPLATE_ID1 ||
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID) &&
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  )
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: 'bot', text: WELCOME, actions: HOME }
  ])
  const [draft, setDraft] = useState('')
  const [activeProduct, setActiveProduct] = useState<ProductKey>()
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [lead, setLead] = useState<Lead>(emptyLead())
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')
  const [error, setError] = useState('')
  const counter = useRef(1)
  const sending = useRef(false)
  const launcher = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLElement>(null)
  const transcript = useRef<HTMLDivElement>(null)
  const composer = useRef<HTMLInputElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (
      !showGreetingPreview ||
      open ||
      previewHandled.current ||
      greetingAlreadyShown()
    )
      return
    const timeout = window.setTimeout(() => {
      previewHandled.current = true
      markGreetingShown()
      setGreetingPreview(true)
    }, Math.max(0, greetingDelayMs))
    return () => window.clearTimeout(timeout)
  }, [showGreetingPreview, greetingDelayMs, open])

  function dismissGreeting () {
    previewHandled.current = true
    markGreetingShown()
    setGreetingPreview(false)
  }

  function openChat () {
    dismissGreeting()
    setOpen(true)
  }

  useEffect(() => {
    if (!open) return
    closeButton.current?.focus({ preventScroll: true })
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        setOpen(false)
        requestAnimationFrame(() =>
          launcher.current?.focus({ preventScroll: true })
        )
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (!open || quoteOpen) return
    const el = transcript.current
    if (el) el.scrollTop = el.scrollHeight
  }, [open, messages, quoteOpen])

  function addBot (reply: Reply, visitor?: string) {
    const items: Message[] = []
    if (visitor)
      items.push({ id: counter.current++, role: 'visitor', text: visitor })
    items.push({
      id: counter.current++,
      role: 'bot',
      text: reply.text,
      actions: reply.actions
    })
    setMessages(previous => [...previous, ...items].slice(-60))
    if (reply.product) setActiveProduct(reply.product)
    if (reply.quote) {
      const product = reply.product ?? activeProduct
      setLead(previous => ({
        ...previous,
        crop: product ? PRODUCTS[product].crop : previous.crop
      }))
      setStatus('idle')
      setError('')
      setWhatsappDraft('')
      setQuoteOpen(true)
      requestAnimationFrame(() =>
        panel.current
          ?.querySelector<HTMLInputElement>('[name="name"]')
          ?.focus({ preventScroll: true })
      )
    }
  }

  function handleAction (action: Action) {
    if (sending.current) return
    switch (action.kind) {
      case 'menu':
        setActiveProduct(undefined)
        setQuoteOpen(false)
        addBot(
          { text: 'How else can I help you?', actions: HOME },
          action.label
        )
        break
      case 'products':
        setActiveProduct(undefined)
        addBot(productMenu, action.label)
        break
      case 'product':
        if (action.product) addBot(productReply(action.product), action.label)
        break
      case 'quote':
        addBot(
          {
            text: QUOTE_REPLY,
            quote: true,
            product: action.product ?? activeProduct
          },
          action.label
        )
        break
      case 'brochure':
        addBot(brochureReply, action.label)
        break
      case 'services':
        addBot(serviceReply, action.label)
        break
      case 'contact':
        addBot(contactReply, action.label)
        break
    }
  }

  function sendMessage (event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = draft.trim()
    if (!text || sending.current || quoteOpen) return
    setDraft('')
    addBot(getReply(text, activeProduct), text)
  }

  function close () {
    setOpen(false)
    requestAnimationFrame(() =>
      launcher.current?.focus({ preventScroll: true })
    )
  }

  function reset () {
    if (sending.current) return
    setMessages([
      { id: counter.current++, role: 'bot', text: WELCOME, actions: HOME }
    ])
    setDraft('')
    setActiveProduct(undefined)
    setQuoteOpen(false)
    setLead(emptyLead())
    setWhatsappDraft('')
    setStatus('idle')
    setError('')
    requestAnimationFrame(() =>
      composer.current?.focus({ preventScroll: true })
    )
  }

  async function submitQuote (event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current) return
    const clean = {
      ...lead,
      name: lead.name.trim(),
      mobile: lead.mobile.trim(),
      email: lead.email.trim(),
      crop: lead.crop.trim(),
      capacity: lead.capacity.trim(),
      state: lead.state.trim(),
      fuel: lead.fuel.trim()
    }
    if (
      clean.name.length < 2 ||
      !clean.crop ||
      !clean.capacity ||
      !clean.state ||
      !/^\+?[\d\s()-]+$/.test(clean.mobile) ||
      !/^\d{10,15}$/.test(clean.mobile.replace(/\D/g, '')) ||
      !clean.consent
    ) {
      setError(
        'Please enter your name, valid contact number, crop, capacity, location and consent.'
      )
      setStatus('error')
      return
    }
    const submitter = (event.nativeEvent as SubmitEvent)
      .submitter as HTMLButtonElement | null
    if (submitter?.value === 'whatsapp' || !hasEmail) {
      const lines = [
        'Hello Kardi Dryers, I would like a quotation.',
        'Name: ' + clean.name,
        'Mobile: ' + clean.mobile,
        'Crop / product: ' + clean.crop,
        'Capacity: ' + clean.capacity,
        'Location: ' + clean.state,
        ...(clean.fuel ? ['Fuel: ' + clean.fuel] : []),
        ...(clean.email ? ['Email: ' + clean.email] : [])
      ]
      setWhatsappDraft(
        WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n'))
      )
      setStatus('idle')
      setError('')
      return
    }
    const service = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const template =
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID1 ||
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const key = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    if (!service || !template || !key) {
      setStatus('error')
      setError(
        'Online submission is not configured yet. Please use the contact page or WhatsApp below.'
      )
      return
    }
    sending.current = true
    setStatus('sending')
    setError('')
    try {
      await emailjs.send(
        service,
        template,
        {
          name: clean.name,
          from_name: clean.name,
          mobile: clean.mobile,
          email: clean.email || 'Not provided',
          product: clean.crop,
          capacity: clean.capacity,
          state: clean.state,
          fuel: clean.fuel || 'Not specified',
          time: new Date().toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata'
          }),
          message:
            'Chatbot quotation request. Crop: ' +
            clean.crop +
            '; capacity: ' +
            clean.capacity +
            '; location: ' +
            clean.state +
            '; fuel: ' +
            (clean.fuel || 'Not specified') +
            '. Customer consented to being contacted about this enquiry.'
        },
        { publicKey: key }
      )
      setQuoteOpen(false)
      setLead(emptyLead())
      setStatus('idle')
      addBot({
        text: 'Thank you! Your quotation enquiry has been submitted. Our sales team will review your requirements.',
        actions: [
          { label: 'Explore dryers', kind: 'products' },
          { label: 'Contact sales', kind: 'contact' },
          MENU
        ]
      })
    } catch {
      setStatus('error')
      setError(
        'We could not send your enquiry. Please try again, or contact our sales team directly.'
      )
    } finally {
      sending.current = false
    }
  }

  const updateLead = <K extends keyof Lead>(field: K, value: Lead[K]) => {
    setWhatsappDraft('')
    setLead(previous => ({ ...previous, [field]: value }))
  }
  const renderAction = (action: Action, index: number) => {
    const id = action.label + index
    if (action.kind === 'download')
      return brochureUrl ? (
        <a
          key={id}
          href={brochureUrl}
          download='Kardi-Dryers-Brochure.pdf'
          className={actionClass}
        >
          {action.label}
          <Download size={14} aria-hidden='true' />
        </a>
      ) : (
        <a key={id} href='/contact' className={actionClass}>
          Request brochure
          <ArrowUpRight size={14} aria-hidden='true' />
        </a>
      )
    if (action.kind === 'link' && action.to) {
      if (action.to.startsWith('/'))
        return (
          <a key={id} href={action.to} onClick={close} className={actionClass}>
            {action.label}
            <ArrowUpRight size={14} aria-hidden='true' />
          </a>
        )
      return (
        <a
          key={id}
          href={action.to}
          target={action.to.startsWith('https:') ? '_blank' : undefined}
          rel={
            action.to.startsWith('https:') ? 'noopener noreferrer' : undefined
          }
          className={actionClass}
        >
          {action.label}
          <ArrowUpRight size={14} aria-hidden='true' />
        </a>
      )
    }
    return (
      <button
        key={id}
        type='button'
        onClick={() => handleAction(action)}
        className={actionClass}
      >
        {action.label}
        <span aria-hidden='true'>→</span>
      </button>
    )
  }

  if (typeof document === 'undefined') return null

  return createPortal(
    <div className='text-[#17342a]'>
      {!open && greetingPreview && (
        <aside
          role='region'
          aria-label='Welcome invitation'
          className='fixed bottom-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.5rem))] right-3 z-[12000] w-[calc(100vw-1.5rem)] max-w-[300px] rounded-2xl border border-[#dce6de] bg-white p-3 shadow-[0_8px_35px_rgba(3,30,20,0.18)] sm:right-6 sm:bottom-24'
        >
          <div className='flex items-start gap-2'>
            <button
              type='button'
              onClick={openChat}
              className='flex min-w-0 flex-1 items-start gap-3 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-[#135846]'
            >
              <span className='flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#e5f1e7] text-[#135846]'>
                {logoUrl ? (
                  <img src={logoUrl} alt='' className='size-7 object-contain' />
                ) : (
                  <Bot size={20} aria-hidden='true' />
                )}
              </span>
              <span className='min-w-0'>
                <span className='block text-xs font-semibold text-[#135846]'>
                  Kardi Assistant
                </span>
                <span className='mt-1 block text-sm leading-snug text-[#19352b]'>
                  Hi! 👋 Welcome to Kardi Dryers. How can we help?
                </span>
                <span className='mt-2 block text-xs font-semibold text-[#135846]'>
                  Start a conversation →
                </span>
              </span>
            </button>
            <button
              type='button'
              aria-label='Dismiss welcome invitation'
              onClick={dismissGreeting}
              className='flex size-8 shrink-0 items-center justify-center rounded-full text-[#5c7165] hover:bg-[#edf4ee]'
            >
              <X size={15} />
            </button>
          </div>
        </aside>
      )}
      {open && (
        <section
          ref={panel}
          id={chatId}
          role='dialog'
          aria-modal='false'
          aria-labelledby={chatId + '-heading'}
          className='fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-3 z-[12000] flex h-[min(660px,calc(100dvh-2rem))] w-[calc(100vw-1.5rem)] max-w-[400px] flex-col overflow-hidden rounded-2xl border border-[#dbe7dd] bg-[#f6f8f5] shadow-[0_18px_70px_rgba(3,30,20,0.28)] sm:bottom-6 sm:right-6'
        >
          <header className='shrink-0 bg-[#135846] px-4 pb-4 pt-4 text-white'>
            <div className='flex items-center gap-3'>
              <div className='flex size-11 shrink-0 items-center justify-center rounded-xl bg-white p-2'>
                {logoUrl ? (
                  <img
                    src={logoUrl}
                    className='size-full object-contain'
                    alt='Kardi Dryers'
                  />
                ) : (
                  <Bot
                    size={25}
                    className='text-[#135846]'
                    aria-hidden='true'
                  />
                )}
              </div>
              <div className='min-w-0 flex-1'>
                <h2
                  id={chatId + '-heading'}
                  className='font-heading text-xl font-bold leading-tight text-white'
                >
                  Kardi Assistant
                </h2>
                <p className='mt-0.5 text-xs text-white/80'>
                  Automated product &amp; sales guide
                </p>
              </div>
              <button
                type='button'
                aria-label='Start new conversation'
                title='Start new conversation'
                onClick={reset}
                disabled={status === 'sending'}
                className='flex size-10 shrink-0 items-center justify-center rounded-full text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white disabled:opacity-50'
              >
                <RotateCcw size={17} />
              </button>
              <button
                ref={closeButton}
                type='button'
                aria-label='Close chatbot'
                onClick={close}
                className='flex size-10 shrink-0 items-center justify-center rounded-full text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white'
              >
                <X size={21} />
              </button>
            </div>
          </header>

          {quoteOpen ? (
            <div className='min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4'>
              <button
                type='button'
                disabled={status === 'sending'}
                onClick={() => {
                  setQuoteOpen(false)
                  setError('')
                  setStatus('idle')
                }}
                className='mb-4 inline-flex items-center gap-2 text-xs font-semibold text-[#135846] disabled:opacity-50'
              >
                <ArrowLeft size={16} /> Back to chat
              </button>
              <div className='rounded-xl border border-[#dce6de] bg-white p-4'>
                <h3 className='font-heading text-2xl font-bold text-[#135846]'>
                  Request a quote
                </h3>
                <p className='mt-1 text-xs leading-relaxed text-[#526a5c]'>
                  Tell us what you need to dry. The sales team will review your
                  requirements.
                </p>
                <form className='mt-4 space-y-3' onSubmit={submitQuote}>
                  <label className='block text-xs font-semibold text-[#19352b]'>
                    Name *
                    <input
                      className={fieldClass + ' mt-1'}
                      name='name'
                      autoComplete='name'
                      maxLength={100}
                      minLength={2}
                      required
                      value={lead.name}
                      onChange={e => updateLead('name', e.target.value)}
                      placeholder='Your name'
                      disabled={status === 'sending'}
                    />
                  </label>
                  <label className='block text-xs font-semibold text-[#19352b]'>
                    Mobile number *
                    <input
                      className={fieldClass + ' mt-1'}
                      type='tel'
                      name='mobile'
                      inputMode='tel'
                      autoComplete='tel'
                      maxLength={20}
                      required
                      value={lead.mobile}
                      onChange={e => updateLead('mobile', e.target.value)}
                      placeholder='+91 98765 43210'
                      disabled={status === 'sending'}
                    />
                  </label>
                  <label className='block text-xs font-semibold text-[#19352b]'>
                    Email (optional)
                    <input
                      className={fieldClass + ' mt-1'}
                      type='email'
                      name='email'
                      autoComplete='email'
                      maxLength={150}
                      value={lead.email}
                      onChange={e => updateLead('email', e.target.value)}
                      placeholder='Your email'
                      disabled={status === 'sending'}
                    />
                  </label>
                  <label className='block text-xs font-semibold text-[#19352b]'>
                    Crop / product *
                    <input
                      className={fieldClass + ' mt-1'}
                      name='crop'
                      maxLength={120}
                      required
                      value={lead.crop}
                      onChange={e => updateLead('crop', e.target.value)}
                      placeholder='e.g. Paddy, coffee, cardamom'
                      disabled={status === 'sending'}
                    />
                  </label>
                  <div className='grid grid-cols-2 gap-2'>
                    <label className='block min-w-0 text-xs font-semibold text-[#19352b]'>
                      Capacity *
                      <input
                        className={fieldClass + ' mt-1'}
                        name='capacity'
                        maxLength={80}
                        required
                        value={lead.capacity}
                        onChange={e => updateLead('capacity', e.target.value)}
                        placeholder='e.g. 2 t/batch'
                        disabled={status === 'sending'}
                      />
                    </label>
                    <label className='block min-w-0 text-xs font-semibold text-[#19352b]'>
                      Fuel (optional)
                      <input
                        className={fieldClass + ' mt-1'}
                        name='fuel'
                        maxLength={80}
                        value={lead.fuel}
                        onChange={e => updateLead('fuel', e.target.value)}
                        placeholder='Wood / diesel'
                        disabled={status === 'sending'}
                      />
                    </label>
                  </div>
                  <label className='block text-xs font-semibold text-[#19352b]'>
                    Farm / site location *
                    <input
                      className={fieldClass + ' mt-1'}
                      name='state'
                      autoComplete='address-level2'
                      maxLength={120}
                      required
                      value={lead.state}
                      onChange={e => updateLead('state', e.target.value)}
                      placeholder='City, state'
                      disabled={status === 'sending'}
                    />
                  </label>
                  <label className='flex items-start gap-2 text-xs leading-relaxed text-[#526a5c]'>
                    <input
                      type='checkbox'
                      name='consent'
                      required
                      checked={lead.consent}
                      disabled={status === 'sending'}
                      onChange={e => updateLead('consent', e.target.checked)}
                      className='mt-0.5 size-4 shrink-0 accent-[#135846]'
                    />{' '}
                    I agree that Kardi Dryers may contact me about this enquiry.
                    My details will be sent to the sales team.
                  </label>
                  {status === 'error' && (
                    <div
                      role='alert'
                      className='rounded-lg bg-red-50 p-3 text-xs leading-relaxed text-red-800'
                    >
                      {error}
                    </div>
                  )}
                  {hasEmail && (
                    <button
                      type='submit'
                      value='email'
                      disabled={status === 'sending'}
                      className='flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#135846] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0b4837] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135846] disabled:opacity-60'
                    >
                      {status === 'sending' ? (
                        <>
                          <LoaderCircle className='animate-spin' size={17} />{' '}
                          Sending…
                        </>
                      ) : (
                        <>
                          <Send size={15} /> Submit enquiry by email
                        </>
                      )}
                    </button>
                  )}
                  <button
                    type='submit'
                    value='whatsapp'
                    disabled={status === 'sending'}
                    className={
                      'flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#135846] px-4 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135846] disabled:opacity-60 ' +
                      (hasEmail
                        ? 'bg-white text-[#135846] hover:bg-[#eef6ef]'
                        : 'bg-[#135846] text-white hover:bg-[#0b4837]')
                    }
                  >
                    <MessageCircle size={16} /> Prepare WhatsApp enquiry
                  </button>
                  {whatsappDraft && (
                    <div
                      role='status'
                      className='space-y-2 rounded-lg border border-[#d7e8d9] bg-[#eef6ef] p-3 text-xs leading-relaxed text-[#135846]'
                    >
                      <p>
                        Your enquiry is ready. Open WhatsApp and press Send to
                        share it with our sales team.
                      </p>
                      <a
                        href={whatsappDraft}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#135846] px-3 font-semibold text-white'
                      >
                        Open WhatsApp
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  )}
                </form>
                <div className='mt-4 grid grid-cols-2 gap-2'>
                  <a onClick={close} href='/contact' className={actionClass}>
                    Contact page
                    <ArrowUpRight size={14} />
                  </a>
                  <a
                    href={WHATSAPP}
                    target='_blank'
                    rel='noopener noreferrer'
                    className={actionClass}
                  >
                    WhatsApp
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div
                ref={transcript}
                role='log'
                aria-live='polite'
                aria-label='Chat messages'
                aria-relevant='additions text'
                className='min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4'
              >
                {messages.map(message => (
                  <div
                    key={message.id}
                    className={
                      message.role === 'visitor'
                        ? 'flex justify-end'
                        : 'flex items-start gap-2'
                    }
                  >
                    {message.role === 'bot' && (
                      <div className='mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#e2eee4] text-[#135846]'>
                        <Bot size={18} aria-hidden='true' />
                      </div>
                    )}
                    <div
                      className={
                        message.role === 'visitor'
                          ? 'max-w-[86%] rounded-xl rounded-br-sm bg-[#135846] px-3 py-2.5 text-sm leading-relaxed text-white'
                          : 'min-w-0 flex-1'
                      }
                    >
                      <span className='sr-only'>
                        {message.role === 'bot' ? 'Kardi Assistant: ' : 'You: '}
                      </span>
                      <p
                        className={
                          message.role === 'bot'
                            ? 'rounded-xl rounded-tl-sm border border-[#e0e8e1] bg-white px-3 py-2.5 text-sm leading-relaxed whitespace-pre-line [overflow-wrap:anywhere]'
                            : 'whitespace-pre-wrap [overflow-wrap:anywhere]'
                        }
                      >
                        {message.text}
                      </p>
                      {message.actions &&
                        message.id === messages[messages.length - 1]?.id && (
                          <div className='mt-2 flex flex-wrap gap-1.5'>
                            {message.actions.map(renderAction)}
                          </div>
                        )}
                    </div>
                  </div>
                ))}
              </div>
              <div className='shrink-0 border-t border-[#dbe6dd] bg-white px-3 pb-3 pt-2.5'>
                <div className='mb-2 flex justify-between px-1 text-[11px] font-medium text-[#587063]'>
                  <button
                    onClick={() => handleAction(MENU)}
                    type='button'
                    className='hover:underline'
                  >
                    Main menu
                  </button>
                  <a
                    href={'tel:' + PHONE}
                    className='inline-flex items-center gap-1 hover:underline'
                  >
                    <Phone size={11} /> Talk to sales
                  </a>
                </div>
                <form
                  onSubmit={sendMessage}
                  className='flex items-center gap-2 rounded-xl border border-[#dce6de] bg-[#f6f8f5] p-1.5 focus-within:border-[#135846]'
                >
                  <input
                    ref={composer}
                    aria-label='Type your question'
                    value={draft}
                    onChange={e => setDraft(e.target.value)}
                    maxLength={400}
                    placeholder='Ask about a dryer…'
                    className='min-w-0 flex-1 bg-transparent pl-2 text-base sm:text-sm text-[#19352b] outline-none placeholder:text-[#70847a]'
                  />
                  <button
                    aria-label='Send message'
                    type='submit'
                    disabled={!draft.trim()}
                    className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#135846] text-white hover:bg-[#0b4837] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#135846] disabled:opacity-40'
                  >
                    <Send size={16} aria-hidden='true' />
                  </button>
                </form>
                <p className='mt-2 text-center text-[10px] text-[#5e7265]'>
                  For exact pricing and specifications, speak to our team.
                </p>
              </div>
            </>
          )}
        </section>
      )}
      <button
        ref={launcher}
        type='button'
        aria-label={open ? 'Chatbot is open' : 'Open Kardi Assistant chat'}
        aria-expanded={open}
        aria-controls={open ? chatId : undefined}
        onClick={openChat}
        tabIndex={open ? -1 : 0}
        className={
          open
            ? 'sr-only'
            : 'fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-3 z-[12000] flex min-h-14 items-center gap-2.5 rounded-full border border-white/25 bg-[#135846] px-4 py-3 text-white shadow-[0_8px_32px_rgba(0,44,31,0.25)] transition hover:bg-[#0b4837] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#135846] sm:right-6 sm:bottom-6'
        }
      >
        <MessageCircle size={23} aria-hidden='true' />
        <span className='text-sm font-semibold'>Chat with us</span>
        <span className='size-2 rounded-full bg-[#b7df75]' aria-hidden='true' />
      </button>
    </div>,
    document.body
  )
}
