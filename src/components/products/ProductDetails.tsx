
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, ArrowLeftRight, X } from 'lucide-react'

import CofferDryerImg from '../../assets/products/coffee-dryer.png'
import KardiPedrottiMobileDryerImg from '../../assets/products/mobile-dryer.png'
import SagoDryerImg from '../../assets/products/sago-dryer.png'
import NylonSagoDryerImg from '../../assets/products/maize-new.webp'
import TrayDryerImg from '../../assets/products/trap.png'
import CardomomDryerImg from '../../assets/products/cardomam.png'
import BabyDryerImg from '../../assets/products/baby-dryer.png'
import ChilliDryerImg from '../../assets/products/chilli-dryer.png'
import GroundnutDryerImg from '../../assets/products/groundnut.png'
import FlashDryerImg from '../../assets/products/flash-dryers.jpg'

type Category =
  | 'Crop Dryers'
  | 'Mobile Dryers'
  | 'Industrial and Processing'

interface Product {
  Image: string
  title: string
  Type: string
  Category: Category
  Crops: string
  Capacity: string
  Dryingtime: string
  Fuel: string
  Locations : string
  detailsRoute?: string
}

const FILTERS: Array<'All Products' | Category> = [
  'All Products',
  'Crop Dryers',
  'Mobile Dryers',
  'Industrial and Processing'
]

const ProdData: Product[] = [
  {
    Image: SagoDryerImg,
    title: 'Sago Dryer',
    Type: 'Conveyor-bed dryer for sago',
    Category: 'Industrial and Processing',
    Crops: ' chilli, bell pepper, herbs and leaves',
    Capacity: ' 500 kg to 1.8 t/hr',
    Dryingtime: 'Dries in 2.5 hrs against 8 hrs in the sun',
    Fuel: 'Wood or biomass fuel',
    Locations : 'Installed in Tamil Nadu',
    detailsRoute: '/sagopearl'
  },
  {
    Image: CofferDryerImg,
    title: 'Coffee Dryer',
    Type: 'Flat-bed dryer for coffee cherry',
    Category: 'Crop Dryers',
    Crops: 'Parchment and pepper',
    Capacity: ' 2 to 4 t of parchment.',
    Dryingtime: 'Dries in 8 to 14 hrs against 6 to 14 days in the sun',
    Fuel: ' Wood chips or biomass pellets',
    Locations : 'Installed in Karnataka',
    detailsRoute: '/coffee-dryers'
  },
  {
    Image: KardiPedrottiMobileDryerImg,
    title: 'Kardi-Pedrotti Mobile Dryer',
    Type: 'Mobile or sta onary flat-bed batch dryer for paddy, maize and other grains',
    Category: 'Mobile Dryers',
    Crops: 'Paddy, Maize, Wheat, Soybean, Sunflower, Millet, Pulses, Oilseeds',
    Capacity: ' 5 t per batch',
    Dryingtime: 'Dries in 3 to 4 hrs against 24 to 48 hrs in the sun',
    Fuel: 'Diesel or kerosene',
    Locations : 'Installed in Andhra Pradesh',
    detailsRoute: '/mobilepaddydryers'
  },
  {
    Image: NylonSagoDryerImg,
    title: 'Maize Seed Dryer',
    Type: 'Flat-bed dryer for ',
    Category: 'Industrial and Processing',
    Crops: 'maize seed, dried to protect germination',
    Capacity: '3 t per batch',
    Dryingtime: '',
    Fuel: ' Wood or biomass fuel',
    Locations : 'Installed in Tamil Nadu.'
  },
  {
    Image: TrayDryerImg,
    title: 'Tray Dryer',
    Type: 'Tray dryer for herbs, leaves, fruit and vegetables',
    Category: 'Crop Dryers',
    Crops: 'Herbs, Leaves, Fruits & Vegetables',
    Capacity: '50 to 300 kg',
    Dryingtime: 'Drying me set to your product',
    Fuel: 'Wood or biomass fuel',
    Locations : 'Installed in Nagaland and Sri Lanka',
    detailsRoute: '/traydryers'
  },
  {
    Image: CardomomDryerImg,
    title: 'Cardamom Dryer',
    Type: 'Flat-bed dryer, mixer optional, for small and large cardamom and pepper',
    Category: 'Crop Dryers',
    Crops: 'Small & Large Cardamom, Pepper',
    Capacity: '50 kg to 1.5 t',
    Dryingtime: 'Custom',
    Fuel: 'Biomass, diesel or firewood',
    Locations : 'Installed in eight states, from Kerala to Arunachal Pradesh',
    detailsRoute: '/spices'
  },
  {
    Image: BabyDryerImg,
    title: 'Baby Dryer',
    Type: 'Flat-bed dryer',
    Category: 'Crop Dryers',
    Crops: 'Large cardamom, ginger, turmeric',
    Capacity: 'Compact 50 kg',
    Dryingtime: 'Custom',
    Fuel: 'Firewood fuel',
    Locations : ' Installed in the North-East'
  },
  {
    Image: ChilliDryerImg,
    title: 'Chilli Dryer',
    Type: 'Flat-bed dryer',
    Category: 'Crop Dryers',
    Crops: 'Red chilli',
    Capacity: '2 to 4 t',
    Dryingtime: 'Custom',
    Fuel: 'Firewood fuel',
    Locations : '. Installed in Andhra Pradesh'
  },
  {
    Image: GroundnutDryerImg,
    title: 'Groundnut Dryer',
    Type: 'Re-circulating dryer for groundnut',
    Category: 'Industrial and Processing',
    Crops: 'Groundnut',
    Capacity: '7.5 t/hr',
    Dryingtime: 'Custom',
    Fuel: 'Fired by a firewood gasifier',
    Locations : 'Installed in Virudhunagar, Tamil Nadu'
  },
  {
    Image: FlashDryerImg,
    title: 'Flash Dryer',
    Type: 'Flash',
    Category: 'Industrial and Processing',
    Crops: 'Flash dryer for starch and maize flour',
    Capacity: '1,000 to 1,500 kg/hr',
    Dryingtime: 'Very fast drying',
    Fuel: 'Runs on thermic fluid, biomass, firewood, fuel oil or gas',
    Locations : 'Installed in Tamil Nadu',
    detailsRoute: '/sagoflash'
  }
]

const SPECIFICATIONS = [
  { label: 'Type', key: 'Type' },
  { label: 'Category', key: 'Category' },
  { label: 'Crops', key: 'Crops' },
  { label: 'Capacity', key: 'Capacity' },
  { label: 'Drying time', key: 'Dryingtime' },
  { label: 'Fuel', key: 'Fuel' },
   { label: 'Locations', key: 'Locations' }
] as const

const MAX_COMPARE = 3

const ProductDetails = () => {
  const [activeFilter, setActiveFilter] =
    useState<(typeof FILTERS)[number]>('All Products')

  const [selectedProducts, setSelectedProducts] =
    useState<Product[]>([])

  const [showCompare, setShowCompare] = useState(false)

  const [detailProduct, setDetailProduct] =
    useState<Product | null>(null)

  const compareDialog = useRef<HTMLDialogElement>(null)
  const detailDialog = useRef<HTMLDialogElement>(null)

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'All Products') return ProdData

    return ProdData.filter(
      product => product.Category === activeFilter
    )
  }, [activeFilter])

  // Add or remove a product from the comparison
  const toggleCompare = (product: Product) => {
    setSelectedProducts(previous => {
      if (previous.some(item => item.title === product.title)) {
        return previous.filter(
          item => item.title !== product.title
        )
      }

      if (previous.length >= MAX_COMPARE) {
        return previous
      }

      return [...previous, product]
    })
  }

  const clearComparison = () => {
    setSelectedProducts([])
    setShowCompare(false)
  }

  // Open and close comparison modal
  useEffect(() => {
    const dialog = compareDialog.current

    if (showCompare && dialog && !dialog.open) {
      dialog.showModal()
    } else if (!showCompare && dialog?.open) {
      dialog.close()
    }
  }, [showCompare])

  // Open and close product details modal
  useEffect(() => {
    const dialog = detailDialog.current

    if (detailProduct && dialog && !dialog.open) {
      dialog.showModal()
    } else if (!detailProduct && dialog?.open) {
      dialog.close()
    }
  }, [detailProduct])

  return (
    <div className='py-24 md:py-40 px-5 md:px-10'>

      <div className='grid xl:grid-cols-[420px_minmax(0,1fr)] gap-10 xl:gap-16 mx-auto'>

        {/* LEFT — Category filters */}
        <div className='prod-left'>
          <div className='xl:sticky xl:top-24'>

            <p className='text-white text-xs uppercase tracking-[0.18em] font-medium mb-4'>
              Our range
            </p>

            <h5 className='text-4xl font-normal leading-tight mb-2 text-white'>
              A dryer for every crop, scale and fuel
            </h5>

            <div className='w-12 h-px my-6 bg-[#A6824F]' />

            <ul className='flex flex-col gap-1'>
              {FILTERS.map(filter => {
                const isActive = activeFilter === filter

                return (
                  <li key={filter}>
                    <button
                      type='button'
                      onClick={() => setActiveFilter(filter)}
                      aria-pressed={isActive}
                      className={`w-full text-left px-5 py-3 text-lg cursor-pointer tracking-wide transition-colors duration-300 border-l-2 ${
                        isActive
                          ? 'border-[#53823c] bg-white/10 text-white'
                          : 'border-transparent text-white hover:bg-white/5'
                      }`}
                    >
                      {filter}
                    </button>
                  </li>
                )
              })}
            </ul>

          </div>
        </div>

        {/* RIGHT — Product list */}
        <div className='prod-right min-w-0 mt-6 xl:mt-0'>

          {filteredProducts.length === 0 ? (
            <div className='border border-dashed border-[#D8D2C2] rounded-md py-24 text-center'>
              <p className='text-white text-sm'>
                No products in this category yet.
              </p>
            </div>
          ) : (
            <div className='flex flex-col gap-10'>
              {filteredProducts.map((item, index) => {
                const isSelected = selectedProducts.some(
                  product => product.title === item.title
                )

                const limitReached =
                  !isSelected &&
                  selectedProducts.length >= MAX_COMPARE

                return (
                  <article
                    key={item.title}
                    className='grid lg:grid-cols-[260px_minmax(0,1fr)] gap-8 pb-10'
                    style={{
                      borderBottom:
                        index !== filteredProducts.length - 1
                          ? '0.5px solid #D8D2C2'
                          : 'none'
                    }}
                  >

                    {/* Product image */}
                    <div className='bg-[#EDE9DD] overflow-hidden flex items-center justify-center'>
                      <img
                        src={item.Image}
                        alt={item.title}
                        loading='lazy'
                        className='w-full h-full object-cover'
                      />
                    </div>

                    {/* Product specifications */}
                    <div className='min-w-0'>
                      <h3 className='text-3xl md:text-4xl font-normal mb-5 text-white'>
                        {item.title}
                      </h3>

                      <dl className='grid grid-cols-[90px_minmax(0,1fr)] sm:grid-cols-[110px_minmax(0,1fr)] gap-y-3.5 text-base'>

                        <dt className='text-white/80'>Type</dt>
                        <dd className='text-white'>{item.Type}</dd>

                        {item.Crops.trim() !== '' && (
                          <>
                            <dt className='text-white/80'>Crops</dt>
                            <dd className='text-white'>
                              {item.Crops}
                            </dd>
                          </>
                        )}

                        <dt className='text-white/80'>Capacity</dt>
                        <dd className='text-white'>
                          {item.Capacity}
                        </dd>

                        {item.Dryingtime.trim() !== '' && (
                          <>
                            <dt className='text-white/80'>
                              Drying time
                            </dt>
                            <dd className='text-white'>
                              {item.Dryingtime}
                            </dd>
                          </>
                        )}

                        <dt className='text-white/80'>Fuel</dt>
                        <dd className='text-white'>{item.Fuel}</dd>

                        <dt className='text-white/80'>Locations</dt>
                        <dd className='text-white'>{item.Locations}</dd>

                      </dl>

                      {/* VIEW DETAILS & COMPARE */}
                      <div className='flex flex-wrap items-center gap-4 mt-8'>

                        {item.detailsRoute ? (
                          <Link
                            to={item.detailsRoute}
                            className='inline-flex items-center justify-center gap-2 min-h-11 px-6 py-3 bg-[#53823c] text-white text-sm font-medium rounded-md hover:bg-[#426a30] transition-colors'
                          >
                            View Details
                            <ArrowUpRight size={17} />
                          </Link>
                        ) : (
                          <button
                            type='button'
                            onClick={() => setDetailProduct(item)}
                            className='inline-flex items-center justify-center gap-2 min-h-11 px-6 py-3 bg-[#53823c] text-white text-sm font-medium rounded-md hover:bg-[#426a30] transition-colors'
                          >
                            View Details
                            <ArrowUpRight size={17} />
                          </button>
                        )}

                        <label
                          className={`inline-flex items-center gap-2 min-h-11 px-5 py-3 border rounded-md text-sm transition-colors ${
                            isSelected
                              ? 'border-[#8EC267] bg-[#53823c]/20 text-white cursor-pointer'
                              : 'border-white/30 text-white'
                          } ${
                            limitReached
                              ? 'opacity-40 cursor-not-allowed'
                              : 'cursor-pointer'
                          }`}
                        >
                          <input
                            type='checkbox'
                            checked={isSelected}
                            disabled={limitReached}
                            onChange={() => toggleCompare(item)}
                            className='w-4 h-4 accent-[#53823c]'
                          />

                          {isSelected ? 'Added to Compare' : 'Compare'}
                        </label>

                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}

        </div>
      </div>

      {/* FLOATING COMPARISON BAR */}
      {selectedProducts.length > 0 && (
        <div className='fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-3xl rounded-xl border border-white/20 bg-[#142b21] shadow-2xl p-4 md:p-5'>

          <div className='flex flex-col md:flex-row items-center justify-between gap-4'>

            <div className='w-full md:w-auto'>
              <p className='text-white font-medium' aria-live='polite'>
                {selectedProducts.length} of {MAX_COMPARE} products selected
              </p>

              <div className='flex flex-wrap gap-2 mt-2'>
                {selectedProducts.map(product => (
                  <button
                    type='button'
                    key={product.title}
                    onClick={() => toggleCompare(product)}
                    aria-label={`Remove ${product.title}`}
                    className='inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs text-white'
                  >
                    {product.title}
                    <X size={13} />
                  </button>
                ))}
              </div>
            </div>

            <div className='flex items-center gap-3 shrink-0'>

              <button
                type='button'
                onClick={clearComparison}
                className='text-sm text-white/70 hover:text-white px-2 py-3'
              >
                Clear
              </button>

              <button
                type='button'
                onClick={() => setShowCompare(true)}
                disabled={selectedProducts.length < 2}
                className='inline-flex items-center gap-2 rounded-md bg-[#53823c] text-white px-5 py-3 text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed'
              >
                <ArrowLeftRight size={17} />
                Compare Now
              </button>

            </div>
          </div>

          {selectedProducts.length < 2 && (
            <p className='mt-2 text-xs text-white/60'>
              Select at least two products to compare.
            </p>
          )}

        </div>
      )}

      {/* COMPARISON MODAL */}
      <dialog
        ref={compareDialog}
        onClose={() => setShowCompare(false)}
        aria-labelledby='comparison-title'
        className='fixed inset-0 m-auto w-[calc(100%-24px)] max-w-6xl max-h-[90dvh] overflow-y-auto rounded-xl bg-[#142b21] text-white p-5 md:p-8 backdrop:bg-black/75'
      >

        <div className='flex items-start justify-between gap-4 mb-8'>

          <div>
            <h2
              id='comparison-title'
              className='text-2xl md:text-3xl font-medium'
            >
              Compare Dryers
            </h2>

            <p className='text-sm text-white/60 mt-2'>
              Compare product specifications side by side.
            </p>
          </div>

          <button
            type='button'
            onClick={() => setShowCompare(false)}
            aria-label='Close comparison'
            className='p-3 rounded-full bg-white/10 hover:bg-white/20'
          >
            <X size={22} />
          </button>

        </div>

        <div className='overflow-x-auto'>

          <table className='w-full min-w-[650px] border-collapse text-left'>

            <thead>
              <tr>

                <th
                  scope='col'
                  className='p-4 border border-white/15 min-w-[150px]'
                >
                  Product
                </th>

                {selectedProducts.map(product => (
                  <th
                    scope='col'
                    key={product.title}
                    className='p-4 border border-white/15 min-w-[220px]'
                  >

                    <div className='relative'>

                      <button
                        type='button'
                        onClick={() => {
                          toggleCompare(product)

                          if (selectedProducts.length <= 2) {
                            setShowCompare(false)
                          }
                        }}
                        aria-label={`Remove ${product.title}`}
                        className='absolute top-2 right-2 rounded-full bg-[#142b21] p-2 text-white'
                      >
                        <X size={16} />
                      </button>

                      <img
                        src={product.Image}
                        alt={product.title}
                        className='w-full h-36 object-contain bg-[#EDE9DD] rounded-md'
                      />

                    </div>

                    <div className='mt-4 text-base font-medium'>
                      {product.title}
                    </div>

                  </th>
                ))}

              </tr>
            </thead>

            <tbody>

              {SPECIFICATIONS.map(specification => (
                <tr key={specification.key}>

                  <th
                    scope='row'
                    className='p-4 font-medium bg-white/5 border border-white/15 text-sm'
                  >
                    {specification.label}
                  </th>

                  {selectedProducts.map(product => (
                    <td
                      key={product.title}
                      className='p-4 border border-white/15 text-sm leading-relaxed'
                    >
                      {product[specification.key].trim() ||
                        'Not specified'}
                    </td>
                  ))}

                </tr>
              ))}

              <tr>

                <th
                  scope='row'
                  className='p-4 border border-white/15'
                >
                  Enquiry
                </th>

                {selectedProducts.map(product => (
                  <td
                    key={product.title}
                    className='p-4 border border-white/15'
                  >
                    <Link
                      to='/contact'
                      onClick={() => setShowCompare(false)}
                      className='inline-flex px-5 py-3 rounded-md bg-[#53823c] text-sm font-medium text-white'
                    >
                      Get a Quote
                    </Link>
                  </td>
                ))}

              </tr>

            </tbody>

          </table>

        </div>

      </dialog>

      {/* PRODUCT DETAILS MODAL */}
      <dialog
        ref={detailDialog}
        onClose={() => setDetailProduct(null)}
        aria-labelledby='product-details-title'
        className='fixed inset-0 m-auto w-[calc(100%-24px)] max-w-4xl max-h-[90dvh] overflow-y-auto rounded-xl bg-[#142b21] text-white p-5 md:p-8 backdrop:bg-black/75'
      >

        {detailProduct && (
          <>

            <div className='flex items-center justify-between gap-4 mb-6'>

              <h2
                id='product-details-title'
                className='text-2xl md:text-3xl font-medium'
              >
                {detailProduct.title}
              </h2>

              <button
                type='button'
                onClick={() => setDetailProduct(null)}
                aria-label='Close product details'
                className='rounded-full p-3 bg-white/10 hover:bg-white/20'
              >
                <X size={22} />
              </button>

            </div>

            <div className='grid md:grid-cols-2 gap-8'>

              <img
                src={detailProduct.Image}
                alt={detailProduct.title}
                className='w-full h-72 bg-[#EDE9DD] object-contain rounded-lg'
              />

              <div>

                <dl className='space-y-4'>
                  {SPECIFICATIONS.map(specification => (
                    <div
                      key={specification.key}
                      className='pb-3 border-b border-white/10'
                    >
                      <dt className='text-xs text-white/60 uppercase tracking-wide'>
                        {specification.label}
                      </dt>

                      <dd className='mt-1 text-sm'>
                        {detailProduct[specification.key].trim() ||
                          'Not specified'}
                      </dd>
                    </div>
                  ))}
                </dl>

                <Link
                  to='/contact'
                  onClick={() => setDetailProduct(null)}
                  className='inline-flex items-center gap-2 mt-6 bg-[#53823c] px-6 py-3 rounded-md text-sm font-medium'
                >
                  Get a Quote
                  <ArrowUpRight size={17} />
                </Link>

              </div>

            </div>

          </>
        )}

      </dialog>

    </div>
  )
}

export default ProductDetails
